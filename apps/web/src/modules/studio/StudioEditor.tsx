import { Badge } from "@deckjam/ui/components/badge";
import { Button } from "@deckjam/ui/components/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@deckjam/ui/components/collapsible";
import { Input } from "@deckjam/ui/components/input";
import { Textarea } from "@deckjam/ui/components/textarea";
import { useLiveQuery } from "dexie-react-hooks";
import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent,
} from "react";
import { Link, useNavigate } from "react-router";
import type { TagStore } from "../tags";
import {
  htmlLocalDay,
  instantDate,
  parseInstant,
} from "../../packages/rfc3339";
import { DraftSession } from "./draft-session";
import { StudioTags, type StudioTagsHandle } from "./StudioTags";
import {
  storageFailure,
  type StudioContent,
  type StudioStore,
  type StudioTransition as Transition,
} from "./studio-storage";

const MarkdownBody = lazy(() => import("./MarkdownBody"));
const StudioTransition = lazy(() => import("./StudioTransition"));

export function NewDraft({
  studio,
  contentPath,
}: {
  studio: StudioStore;
  contentPath: (id: string) => string;
}) {
  const navigate = useNavigate();
  const [creating, setCreating] = useState(false);
  const [failed, setFailed] = useState(false);

  async function createDraft() {
    setCreating(true);
    setFailed(false);
    const result = await studio.create();
    if (result.kind === "created") {
      void navigate(contentPath(result.item.id));
    } else {
      console.warn("Studio: criar rascunho", result.category);
      setFailed(true);
      setCreating(false);
    }
  }

  return (
    <div className="grid justify-items-start gap-2">
      <Button disabled={creating} onClick={() => void createDraft()}>
        {creating ? "Criando rascunho…" : "Novo rascunho"}
      </Button>
      {failed && (
        <p role="alert">Não foi possível criar o rascunho. Tente novamente.</p>
      )}
    </div>
  );
}

type EditorLoad =
  | { kind: "loading" | "missing" | "failed" }
  | { kind: "ready"; item: StudioContent };

export function StudioEditor({
  id,
  studio,
  tags,
  backTo,
}: {
  id: string;
  studio: StudioStore;
  tags: TagStore;
  backTo: string;
}) {
  const [load, setLoad] = useState<EditorLoad>({ kind: "loading" });

  useEffect(() => {
    let alive = true;
    void studio.read(id).then(
      (item) => {
        if (alive)
          setLoad(item ? { kind: "ready", item } : { kind: "missing" });
      },
      (error: unknown) => {
        if (!alive) return;
        console.warn("Studio: abrir conteúdo", storageFailure(error).category);
        setLoad({ kind: "failed" });
      },
    );
    return () => {
      alive = false;
    };
  }, [id, studio]);

  if (load.kind === "ready") {
    return (
      <DraftForm
        initialItem={load.item}
        studio={studio}
        tags={tags}
        backTo={backTo}
      />
    );
  }

  return (
    <section className="grid gap-4">
      <BackLink to={backTo} />
      {load.kind === "loading" ? (
        <p role="status">Abrindo conteúdo…</p>
      ) : (
        <h1 className="font-heading text-3xl font-bold">
          {load.kind === "missing"
            ? "Conteúdo indisponível"
            : "Não foi possível abrir o conteúdo"}
        </h1>
      )}
    </section>
  );
}

const statusBadge = {
  saved: { label: "Salvo localmente", variant: "secondary" },
  pending: { label: "Salvamento pendente", variant: "warning" },
  error: { label: "Erro ao salvar", variant: "destructive" },
  conflict: { label: "Conteúdo alterado em outra aba", variant: "destructive" },
} as const;

const contentStatus = {
  draft: "Rascunho",
  review: "Revisão",
  completed: "Concluído",
} as const;

const fieldStyle = "border-transparent bg-transparent px-0";
const dateFormat = new Intl.DateTimeFormat("pt-BR", { dateStyle: "short" });
const civilDateFormat = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeZone: "UTC",
});

function BackLink({
  to,
  onClick,
}: {
  to: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <Link
      className="w-fit text-sm underline underline-offset-4"
      onClick={onClick}
      to={to}
    >
      <span aria-hidden="true">←</span> Voltar ao Studio
    </Link>
  );
}

function DraftForm({
  initialItem,
  studio,
  tags,
  backTo,
}: {
  initialItem: StudioContent;
  studio: StudioStore;
  tags: TagStore;
  backTo: string;
}) {
  const navigate = useNavigate();
  const [session] = useState(() => new DraftSession(studio, initialItem));
  const mounted = useRef(false);
  const tagControls = useRef<StudioTagsHandle>(null);
  const { item, fields, status, changingItem } = useSyncExternalStore(
    session.subscribe,
    session.getSnapshot,
  );
  const [transitionFeedback, setTransitionFeedback] = useState<
    | { kind: "success"; text: string; status: StudioContent["status"] }
    | { kind: "error"; text: string }
  >();
  const editBody = useCallback(
    (value: string) => session.edit("body", value),
    [session],
  );
  const liveRevision = useLiveQuery(async () => {
    try {
      return (await studio.read(initialItem.id))?.revision ?? null;
    } catch (error) {
      console.warn("Studio: observar conteúdo", storageFailure(error).category);
      return undefined;
    }
  }, [studio, initialItem.id]);

  useEffect(() => {
    if (liveRevision !== undefined) void session.sync();
  }, [liveRevision, session]);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      session.cancelScheduledSave();
    };
  }, [session]);

  function returnToStudio(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    void finishReturn();
  }

  async function finishReturn() {
    tagControls.current?.flushClicks();
    do {
      if (!(await session.waitForTagChanges())) return;
    } while (tagControls.current?.flushClicks());
    if (!mounted.current) return;
    await session.afterFlush(() => {
      if (mounted.current) void navigate(backTo);
    });
  }

  async function selectTransition(action: Transition, date: string) {
    setTransitionFeedback(undefined);
    const result = await session.changeItem((current) =>
      studio.transition(current.id, current.revision, action, date),
    );
    if (result.kind === "unsaved") return;
    if (result.kind === "saved") {
      setTransitionFeedback({
        kind: "success",
        status: result.item.status,
        text:
          action === "complete"
            ? "Conteúdo concluído."
            : "Conteúdo em revisão.",
      });
      return;
    }

    console.warn(
      "Studio: mudar estado",
      result.kind === "storage" ? result.category : result.kind,
    );
    const changed = result.kind === "conflict" || result.kind === "locked";
    setTransitionFeedback({
      kind: "error",
      text: changed
        ? "O conteúdo mudou. Confira o estado atual e tente novamente."
        : "Não foi possível mudar o estado. Tente novamente.",
    });
  }

  const readOnly = item.status === "completed" || changingItem;
  const badge = statusBadge[status];

  return (
    <section aria-labelledby="studio-editor-title" className="grid gap-8">
      <h1 id="studio-editor-title" className="sr-only">
        Editor de conteúdo
      </h1>
      <BackLink to={backTo} onClick={returnToStudio} />
      <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_14rem]">
        <div className="grid min-w-0 gap-5">
          <Input
            aria-label="Título"
            className={`${fieldStyle} h-auto font-heading text-3xl font-semibold`}
            onChange={(event) =>
              session.edit("title", event.currentTarget.value)
            }
            placeholder="Sem título"
            readOnly={readOnly}
            value={fields.title}
          />
          <Collapsible className="min-w-0" defaultOpen>
            <CollapsibleTrigger render={<Button variant="ghost" size="sm" />}>
              <span
                aria-hidden="true"
                className="group-aria-expanded/button:rotate-90"
              >
                ▸
              </span>
              Descrição
            </CollapsibleTrigger>
            <CollapsibleContent>
              <Textarea
                aria-label="Descrição"
                className={fieldStyle}
                onChange={(event) =>
                  session.edit("description", event.currentTarget.value)
                }
                placeholder="Descreva a ideia do conteúdo"
                readOnly={readOnly}
                value={fields.description}
              />
            </CollapsibleContent>
          </Collapsible>
          <Suspense
            fallback={
              <p className="min-h-48 text-muted-foreground">
                Carregando campo de escrita…
              </p>
            }
          >
            <MarkdownBody
              onChange={editBody}
              readOnly={readOnly}
              value={fields.body}
            />
          </Suspense>
          <StudioTags
            ref={tagControls}
            tags={tags}
            tagIds={item.tagIds}
            busy={changingItem}
            onToggle={(id) =>
              session.queueTagChange((current) =>
                studio.setTag(
                  current.id,
                  current.revision,
                  id,
                  !current.tagIds.includes(id),
                ),
              )
            }
            onCreate={(name) =>
              session.changeItem((current) =>
                studio.createAndAssociateTag(
                  current.id,
                  current.revision,
                  name,
                ),
              )
            }
          />
        </div>
        <aside
          aria-labelledby="studio-metadata"
          className="grid min-w-0 gap-3 rounded-card border border-border bg-card p-4"
        >
          <div role="status">
            <Badge variant={badge.variant}>{badge.label}</Badge>
          </div>
          {status === "error" && (
            <Button
              size="sm"
              variant="outline"
              disabled={changingItem}
              onClick={() => void session.flush()}
            >
              Tentar salvar novamente
            </Button>
          )}
          <h2
            id="studio-metadata"
            className="font-heading text-lg font-semibold"
          >
            Metadados
          </h2>
          <dl className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-2 text-sm">
            <dt>Estado</dt>
            <dd>{contentStatus[item.status]}</dd>
            <dt>Caracteres</dt>
            <dd>{Array.from(fields.body).length}</dd>
            <MetadataDate label="Inclusão" value={item.createdAt} />
            <MetadataDate label="Edição" value={item.updatedAt} />
            <MetadataDate label="Revisão" value={item.reviewDate} civil />
            <MetadataDate
              label="Publicação"
              value={item.publicationDate}
              civil
            />
          </dl>
          <div>
            <Suspense fallback={null}>
              <StudioTransition
                status={item.status}
                busy={changingItem}
                onSelect={selectTransition}
              />
            </Suspense>
            <div aria-live="polite">
              {transitionFeedback &&
                (transitionFeedback.kind === "error" ||
                  transitionFeedback.status === item.status) && (
                  <p
                    className={
                      transitionFeedback.kind === "error"
                        ? "mt-2 text-sm text-error-text"
                        : "mt-2 text-sm"
                    }
                  >
                    {transitionFeedback.text}
                  </p>
                )}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function MetadataDate({
  label,
  value,
  civil = false,
}: {
  label: string;
  value?: string;
  civil?: boolean;
}) {
  if (!value) return null;
  const parsed = civil ? undefined : parseInstant(value);
  const date = civil
    ? new Date(`${value}T00:00:00Z`)
    : parsed?.kind === "valid"
      ? instantDate(parsed.key)
      : undefined;
  if (!date) return null;
  const dateTime = civil ? value : htmlLocalDay(date);
  const text = (civil ? civilDateFormat : dateFormat).format(date);
  return (
    <>
      <dt>{label}</dt>
      <dd>{dateTime ? <time dateTime={dateTime}>{text}</time> : text}</dd>
    </>
  );
}
