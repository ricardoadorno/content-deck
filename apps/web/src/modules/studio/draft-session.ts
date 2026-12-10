import {
  storageFailure,
  writingKeys,
  type StudioContent,
  type StudioStore,
  type TagAssociationResult,
  type WritingFields,
} from "./studio-storage";

const debounceMs = 350;
const retryDelays = [150, 500];

type SaveStatus = "saved" | "pending" | "error" | "conflict";
type ItemChange = (item: StudioContent) => Promise<TagAssociationResult>;
type ItemChangeResult = TagAssociationResult | { kind: "unsaved" };

type DraftSnapshot = {
  item: StudioContent;
  fields: WritingFields;
  status: SaveStatus;
  changingItem: boolean;
};

function writingFields({
  title,
  description,
  body,
}: WritingFields): WritingFields {
  return { title, description, body };
}

function delta(current: WritingFields, confirmed: WritingFields) {
  const changes: Partial<WritingFields> = {};
  for (const key of writingKeys) {
    if (current[key] !== confirmed[key]) changes[key] = current[key];
  }
  return changes;
}

export class DraftSession {
  #snapshot: DraftSnapshot;
  #listeners = new Set<() => void>();
  #timer: ReturnType<typeof setTimeout> | undefined;
  #active: Promise<boolean> | undefined;
  #tagChange: Promise<ItemChangeResult> | undefined;
  #refresh = false;

  constructor(
    private store: Pick<StudioStore, "read" | "saveWriting">,
    item: StudioContent,
  ) {
    this.#snapshot = {
      item,
      fields: writingFields(item),
      status: "saved",
      changingItem: false,
    };
  }

  getSnapshot = () => this.#snapshot;

  subscribe = (listener: () => void) => {
    this.#listeners.add(listener);
    return () => this.#listeners.delete(listener);
  };

  edit(key: keyof WritingFields, value: string) {
    const { item, fields, status, changingItem } = this.#snapshot;
    if (changingItem || item.status === "completed" || fields[key] === value)
      return;

    this.#publish({
      fields: { ...fields, [key]: value },
      status: status === "conflict" ? "conflict" : "pending",
    });
    if (status === "conflict" || this.#active) return;
    this.cancelScheduledSave();
    this.#timer = setTimeout(() => void this.flush(), debounceMs);
  }

  cancelScheduledSave() {
    clearTimeout(this.#timer);
  }

  flush = () => {
    this.cancelScheduledSave();
    if (this.#active) return this.#active;

    this.#active = this.#save().finally(() => {
      this.#active = undefined;
      this.#refreshAfterChange();
    });
    return this.#active;
  };

  async changeItem(change: ItemChange): Promise<ItemChangeResult> {
    const result = await this.afterFlush(async () => {
      const result = await change(this.#snapshot.item);
      if ("item" in result) {
        this.#publish({
          item: result.item,
          fields: writingFields(result.item),
        });
      }
      return result;
    });
    return result ?? { kind: "unsaved" };
  }

  queueTagChange(change: ItemChange): Promise<ItemChangeResult> {
    const next = this.#tagChange
      ? this.#tagChange.then((result) =>
          result.kind === "saved" ? this.changeItem(change) : result,
        )
      : this.changeItem(change);
    const pending = next.finally(() => {
      if (this.#tagChange === pending) this.#tagChange = undefined;
    });
    this.#tagChange = pending;
    return pending;
  }

  async waitForTagChanges() {
    while (this.#tagChange) {
      if ((await this.#tagChange).kind !== "saved") return false;
    }
    return true;
  }

  async afterFlush<T>(action: () => T | Promise<T>): Promise<T | undefined> {
    if (this.#snapshot.changingItem) return;
    this.#publish({ changingItem: true });
    try {
      if (await this.flush()) return await action();
    } finally {
      this.#publish({ changingItem: false });
      this.#refreshAfterChange();
    }
  }

  async sync() {
    if (this.#active || this.#snapshot.changingItem) {
      this.#refresh = true;
      return;
    }

    const { id, revision } = this.#snapshot.item;
    try {
      const current = await this.store.read(id);
      if (this.#active || this.#snapshot.changingItem) {
        this.#refresh = true;
        return;
      }

      const { item, fields } = this.#snapshot;
      if (item.revision !== revision || current?.revision === revision) return;
      if (!current || Object.keys(delta(fields, item)).length) {
        this.cancelScheduledSave();
        this.#reportConflict(current);
        return;
      }
      this.#publish({
        item: current,
        fields: writingFields(current),
        status: "saved",
      });
    } catch (error) {
      console.warn("Studio: leitura local", storageFailure(error).category);
    }
  }

  #refreshAfterChange() {
    if (this.#refresh && !this.#snapshot.changingItem) {
      this.#refresh = false;
      void this.sync();
    }
  }

  #publish(changes: Partial<DraftSnapshot>) {
    this.#snapshot = { ...this.#snapshot, ...changes };
    for (const listener of this.#listeners) listener();
  }

  #reportConflict(current?: StudioContent) {
    this.#publish({ ...(current && { item: current }), status: "conflict" });
    console.warn("Studio: salvar campos", current ? "conflict" : "missing");
  }

  async #save() {
    let retries = 0;
    while (this.#snapshot.status !== "conflict") {
      const { fields, item } = this.#snapshot;
      const changes = delta(fields, item);
      if (!Object.keys(changes).length) {
        if (this.#snapshot.status !== "saved")
          this.#publish({ status: "saved" });
        return true;
      }

      this.#publish({ status: "pending" });
      const result = await this.store.saveWriting(
        item.id,
        item.revision,
        changes,
      );
      if (result.kind === "saved") {
        this.#publish({ item: result.item });
        retries = 0;
        continue;
      }

      if (result.kind === "storage") {
        console.warn("Studio: salvar campos", result.category);
        const delay = retryDelays[retries];
        if (result.retryable && delay !== undefined) {
          retries += 1;
          await new Promise((resolve) => setTimeout(resolve, delay));
          continue;
        }
      } else if (
        result.kind === "conflict" ||
        result.kind === "locked" ||
        result.kind === "missing"
      ) {
        this.#reportConflict("item" in result ? result.item : undefined);
        return false;
      } else {
        console.warn("Studio: salvar campos", result.kind);
      }

      this.#publish({ status: "error" });
      return false;
    }
    return false;
  }
}
