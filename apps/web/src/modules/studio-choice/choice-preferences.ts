import type Dexie from "dexie";
import {
  defaultPreferences,
  pageSizes,
  priorityIds,
  sortLabels,
  statusOptions,
  windowLabels,
  type ChoicePreferences,
} from "./choice-model";

const preferenceId = "studio-choice";
export const choiceSchema = { studioPreferences: "id" };

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function includes<T>(options: readonly T[], value: unknown): value is T {
  return options.some((option) => option === value);
}

function validTags(value: unknown): boolean {
  return Array.isArray(value) && value.every((id) => typeof id === "string");
}

function validList(value: unknown): boolean {
  return (
    record(value) &&
    Array.isArray(value.statuses) &&
    value.statuses.every((status) => includes(statusOptions, status)) &&
    validTags(value.tagIds) &&
    typeof value.order === "string" &&
    Object.hasOwn(sortLabels, value.order) &&
    typeof value.window === "string" &&
    Object.hasOwn(windowLabels, value.window) &&
    includes(pageSizes, value.pageSize)
  );
}

function validPreferences(value: unknown): value is ChoicePreferences {
  if (!record(value) || value.version !== 1) return false;

  const { priority, lists, general } = value;
  return (
    Array.isArray(priority) &&
    priority.length === priorityIds.length &&
    priorityIds.every((id) => priority.includes(id)) &&
    record(lists) &&
    priorityIds.every((id) => validList(lists[id])) &&
    record(general) &&
    typeof general.query === "string" &&
    (general.status === null || includes(statusOptions, general.status)) &&
    validTags(general.tagIds) &&
    typeof general.order === "string" &&
    Object.hasOwn(sortLabels, general.order) &&
    includes(pageSizes, general.pageSize)
  );
}

export function createChoiceStore(db: Dexie) {
  const preferences = db.table<{ id: string; data: unknown }, string>(
    "studioPreferences",
  );

  return {
    async read(): Promise<ChoicePreferences> {
      const entry = await preferences.get(preferenceId);
      return validPreferences(entry?.data) ? entry.data : defaultPreferences;
    },

    async update(change: (current: ChoicePreferences) => ChoicePreferences) {
      return db.transaction("rw", preferences, async () => {
        const entry = await preferences.get(preferenceId);
        const current = validPreferences(entry?.data)
          ? entry.data
          : defaultPreferences;
        const data = change(current);
        await preferences.put({ id: preferenceId, data });
        return data;
      });
    },
  };
}

export type ChoiceStore = ReturnType<typeof createChoiceStore>;
