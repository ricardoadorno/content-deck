import { Badge } from "@deckjam/ui/components/badge";
import { Button } from "@deckjam/ui/components/button";
import { Input } from "@deckjam/ui/components/input";
import { useLiveQuery } from "dexie-react-hooks";
import {
  Fragment,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type Ref,
} from "react";
import { tagTone } from "../../packages/editorial";
import type { Tag, TagStore } from "../tags";
import { storageFailure, type TagAssociationResult } from "./studio-storage";

type AssociationResult = TagAssociationResult | { kind: "unsaved" };

const doubleClickDelay = 500;

function TagBadge({
  tag,
  associated,
  disabled,
  buttonRef,
  cancelClick,
  scheduleClick,
  onToggle,
  onRename,
}: {
  tag: Tag;
  associated: boolean;
  disabled: boolean;
  buttonRef: Ref<HTMLButtonElement>;
  cancelClick: () => void;
  scheduleClick: () => void;
  onToggle: () => void;
  onRename: () => void;
}) {
  return (
    <Badge
      className="editorial-tag min-w-0 max-w-full cursor-pointer whitespace-normal break-words"
      data-editorial-tone={tagTone(tag.name)}
      variant={associated ? "default" : "outline"}
      render={
        <button
          ref={buttonRef}
          type="button"
          aria-label={tag.name}
          aria-pressed={associated}
          aria-keyshortcuts="F2"
          aria-description="Pressione F2 para renomear."
          title="Clique duas vezes ou pressione F2 para renomear."
          disabled={disabled}
          onClick={(event) => {
            cancelClick();
            if (event.detail === 0) onToggle();
            if (event.detail === 1) scheduleClick();
          }}
          onDoubleClick={() => {
            cancelClick();
            onRename();
          }}
          onKeyDown={(event) => {
            if (event.key !== "F2") return;
            cancelClick();
            event.preventDefault();
            onRename();
          }}
        />
      }
    >
      {tag.name}
    </Badge>
  );
}

type NameEditor = { kind: "create" } | { kind: "rename"; tag: Tag };

const renameError = {
  invalid: "Informe o nome da tag.",
  collision: "Já existe uma tag com esse nome.",
  missing: "A tag não está disponível.",
} as const;

function associationError(result: AssociationResult) {
  switch (result.kind) {
    case "saved":
      return "";
    case "invalid":
      return "Informe o nome da tag.";
    case "tag-missing":
      return "A tag não está disponível.";
    case "unsaved":
      return "Resolva o salvamento pendente antes de alterar as tags.";
    case "conflict":
      return "O conteúdo mudou. Confira as tags atuais e tente novamente.";
    default:
      console.warn(
        "Studio: associar tag",
        result.kind === "storage" ? result.category : result.kind,
      );
      return "Não foi possível salvar a associação. Tente novamente.";
  }
}

export type StudioTagsHandle = { flushClicks: () => boolean };

export function StudioTags({
  ref,
  tags,
  tagIds,
  busy,
  onToggle,
  onCreate,
}: {
  ref: Ref<StudioTagsHandle>;
  tags: TagStore;
  tagIds: string[];
  busy: boolean;
  onToggle: (id: string) => Promise<AssociationResult>;
  onCreate: (name: string) => Promise<AssociationResult>;
}) {
  const catalog = useLiveQuery(async () => {
    try {
      return await tags.list();
    } catch (error) {
      console.warn("Studio: ler tags", storageFailure(error).category);
      return null;
    }
  }, [tags]);
  const [editor, setEditor] = useState<NameEditor>();
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const createButton = useRef<HTMLButtonElement>(null);
  const tagButtons = useRef(new Map<string, HTMLButtonElement>());
  const restoreFocus = useRef<NameEditor>(undefined);
  const pendingClicks = useRef(
    new Map<string, ReturnType<typeof setTimeout>>(),
  );

  useEffect(() => {
    const clicks = pendingClicks.current;
    return () => {
      for (const timer of clicks.values()) clearTimeout(timer);
      clicks.clear();
    };
  }, []);

  function cancelClick(id: string) {
    clearTimeout(pendingClicks.current.get(id));
    pendingClicks.current.delete(id);
  }

  async function toggle(id: string) {
    setError(associationError(await onToggle(id)));
  }

  useImperativeHandle(ref, () => ({
    flushClicks() {
      const hadPendingClicks = pendingClicks.current.size > 0;
      for (const id of pendingClicks.current.keys()) {
        cancelClick(id);
        void toggle(id);
      }
      return hadPendingClicks;
    },
  }));

  useEffect(() => {
    if (editor) input.current?.focus();
  }, [editor]);

  useEffect(() => {
    if (editor || submitting || busy || !restoreFocus.current) return;
    const target = restoreFocus.current;
    const button =
      target.kind === "create"
        ? createButton.current
        : tagButtons.current.get(target.tag.id);
    if (button) {
      button.focus();
      restoreFocus.current = undefined;
    }
  }, [editor, submitting, busy, catalog]);

  function openEditor(next: NameEditor) {
    if (busy) return;
    setError("");
    setName(next.kind === "rename" ? next.tag.name : "");
    setEditor(next);
  }

  function closeEditor() {
    restoreFocus.current = editor;
    setEditor(undefined);
    setError("");
  }

  async function saveName() {
    if (!editor || submitting || busy) return;
    setSubmitting(true);
    setError("");
    try {
      if (editor.kind === "create") {
        const feedback = associationError(await onCreate(name));
        if (feedback) setError(feedback);
        else closeEditor();
      } else {
        const result = await tags.rename(editor.tag.id, name);
        if (result.kind === "saved") closeEditor();
        else setError(renameError[result.kind]);
      }
    } catch (error) {
      console.warn("Studio: salvar tag", storageFailure(error).category);
      setError("Não foi possível salvar a tag. Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  }

  const disabled = busy || submitting;
  const editorForm = editor && (
    <form
      aria-label={editor.kind === "create" ? "Criar tag" : "Renomear tag"}
      className="flex min-w-0 max-w-full flex-wrap items-center gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        void saveName();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && !disabled) {
          event.preventDefault();
          closeEditor();
        }
      }}
    >
      <Input
        aria-label="Nome da tag"
        className={editor.kind === "rename" ? "w-44 max-w-full" : "max-w-72"}
        ref={input}
        value={name}
        onChange={(event) => setName(event.currentTarget.value)}
        required
        disabled={disabled}
      />
      <Button type="submit" size="sm" disabled={disabled}>
        {editor.kind === "create" ? "Criar e associar" : "Renomear"}
      </Button>
      <Button
        type="button"
        size="sm"
        variant="outline"
        disabled={disabled}
        onClick={closeEditor}
      >
        Cancelar
      </Button>
    </form>
  );

  return (
    <section aria-labelledby="studio-tags-title" className="grid min-w-0 gap-2">
      <h2 id="studio-tags-title" className="text-sm font-medium">
        Tags
      </h2>
      {catalog === null && (
        <p role="alert">Não foi possível carregar as tags.</p>
      )}
      <div className="flex flex-wrap items-center gap-2">
        {catalog?.map((tag) => {
          if (editor?.kind === "rename" && editor.tag.id === tag.id) {
            return <Fragment key={tag.id}>{editorForm}</Fragment>;
          }
          return (
            <TagBadge
              key={tag.id}
              tag={tag}
              associated={tagIds.includes(tag.id)}
              disabled={submitting || Boolean(editor)}
              buttonRef={(button) => {
                if (button) tagButtons.current.set(tag.id, button);
                else tagButtons.current.delete(tag.id);
              }}
              onRename={() => openEditor({ kind: "rename", tag })}
              onToggle={() => void toggle(tag.id)}
              cancelClick={() => cancelClick(tag.id)}
              scheduleClick={() => {
                pendingClicks.current.set(
                  tag.id,
                  setTimeout(() => {
                    pendingClicks.current.delete(tag.id);
                    void toggle(tag.id);
                  }, doubleClickDelay),
                );
              }}
            />
          );
        })}
        <Button
          ref={createButton}
          type="button"
          size="sm"
          variant="outline"
          className="editorial-add-tag"
          aria-label="Criar tag"
          disabled={disabled || Boolean(editor)}
          onClick={() => openEditor({ kind: "create" })}
        >
          +
        </Button>
      </div>
      {editor?.kind === "create" && editorForm}
      {error && (
        <p role="alert" className="text-sm text-error-text">
          {error}
        </p>
      )}
    </section>
  );
}
