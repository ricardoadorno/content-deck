import { Badge } from "@deckjam/ui/components/badge";
import { Button } from "@deckjam/ui/components/button";
import { Input } from "@deckjam/ui/components/input";
import { useLiveQuery } from "dexie-react-hooks";
import { useEffect, useRef, useState } from "react";
import type { Tag, TagStore } from "../tags";
import { storageFailure, type TagAssociationResult } from "./studio-storage";

type AssociationResult = TagAssociationResult | { kind: "unsaved" };

const doubleClickDelay = 500;

function TagBadge({
  tag,
  associated,
  disabled,
  onToggle,
  onRename,
}: {
  tag: Tag;
  associated: boolean;
  disabled: boolean;
  onToggle: () => void;
  onRename: (button: HTMLButtonElement) => void;
}) {
  const clickTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(clickTimer.current), []);
  useEffect(() => {
    if (disabled) clearTimeout(clickTimer.current);
  }, [disabled]);

  return (
    <Badge
      className="min-w-0 max-w-full cursor-pointer whitespace-normal break-all"
      variant={associated ? "default" : "outline"}
      render={
        <button
          type="button"
          aria-pressed={associated}
          aria-keyshortcuts="F2"
          aria-description="Pressione F2 para renomear."
          title="Clique duas vezes ou pressione F2 para renomear."
          disabled={disabled}
          onClick={(event) => {
            clearTimeout(clickTimer.current);
            if (event.detail === 0) onToggle();
            if (event.detail === 1)
              clickTimer.current = setTimeout(onToggle, doubleClickDelay);
          }}
          onDoubleClick={(event) => {
            clearTimeout(clickTimer.current);
            onRename(event.currentTarget);
          }}
          onKeyDown={(event) => {
            if (event.key !== "F2") return;
            clearTimeout(clickTimer.current);
            event.preventDefault();
            onRename(event.currentTarget);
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

export function StudioTags({
  tags,
  tagIds,
  busy,
  onSet,
  onCreate,
}: {
  tags: TagStore;
  tagIds: string[];
  busy: boolean;
  onSet: (id: string, associated: boolean) => Promise<AssociationResult>;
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
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (editor) input.current?.focus();
    else trigger.current?.focus();
  }, [editor]);

  function openEditor(next: NameEditor, button: HTMLButtonElement) {
    trigger.current = button;
    setError("");
    setName(next.kind === "rename" ? next.tag.name : "");
    setEditor(next);
  }

  function closeEditor() {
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
          const associated = tagIds.includes(tag.id);
          return (
            <TagBadge
              key={tag.id}
              tag={tag}
              associated={associated}
              disabled={disabled || Boolean(editor)}
              onRename={(button) => openEditor({ kind: "rename", tag }, button)}
              onToggle={async () => {
                setError(associationError(await onSet(tag.id, !associated)));
              }}
            />
          );
        })}
        <Button
          type="button"
          size="sm"
          variant="outline"
          aria-label="Criar tag"
          disabled={disabled || Boolean(editor)}
          onClick={(event) =>
            openEditor({ kind: "create" }, event.currentTarget)
          }
        >
          +
        </Button>
      </div>
      {editor && (
        <form
          aria-label={editor.kind === "create" ? "Criar tag" : "Renomear tag"}
          className="flex flex-wrap items-center gap-2"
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
            className="max-w-72"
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
      )}
      {error && (
        <p role="alert" className="text-sm text-error-text">
          {error}
        </p>
      )}
    </section>
  );
}
