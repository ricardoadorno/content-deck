import { Badge } from "@deckjam/ui/components/badge";
import { Button } from "@deckjam/ui/components/button";
import { Checkbox } from "@deckjam/ui/components/checkbox";
import {
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@deckjam/ui/components/dialog";
import { Input } from "@deckjam/ui/components/input";
import { useLiveQuery } from "dexie-react-hooks";
import { useState } from "react";
import { Link } from "react-router";
import type { StudioContent, StudioStore } from "../studio";
import { importChoice, parseStudioFile, type ImportRow } from "./studio-codec";

type Decision = { kind: "apply" | "keep"; revision: string | null };
type ReadyFile = { key: string; rows: ImportRow[]; ids: string[] };

const localStatus: Record<StudioContent["status"], string> = {
  draft: "Rascunho",
  review: "Revisão",
  completed: "Concluído",
};
const fileStatus = { draft: "Rascunho", review: "Revisão", done: "Concluído" };

export function StudioImport({
  studio,
  contentPath,
  busy,
  onSaved,
  onBusy,
}: {
  studio: StudioStore;
  contentPath: (id: string) => string;
  busy: boolean;
  onSaved: (count: number) => void;
  onBusy: (busy: boolean) => void;
}) {
  const [document, setDocument] = useState<ReadyFile>();
  const [errors, setErrors] = useState<string[]>([]);
  const [reading, setReading] = useState(false);

  async function openFile(file: File) {
    setReading(true);
    setErrors([]);
    setDocument(undefined);
    try {
      const source = new TextDecoder("utf-8", { fatal: true }).decode(
        await file.arrayBuffer(),
      );
      const result = parseStudioFile(source);
      if (result.kind === "invalid-file") {
        setErrors(result.errors);
      } else {
        setDocument({
          key: crypto.randomUUID(),
          rows: result.rows,
          ids: result.rows.flatMap(({ item }) => (item ? [item.id] : [])),
        });
      }
    } catch {
      setErrors(["Não foi possível ler o arquivo como texto UTF-8."]);
    } finally {
      setReading(false);
    }
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>Importar conteúdos</DialogTitle>
        <DialogDescription>
          Abra um arquivo JSON ou JSONC do Studio para escolher os conteúdos.
        </DialogDescription>
      </DialogHeader>
      <label className="grid gap-2 font-medium">
        Arquivo do Studio
        <Input
          type="file"
          accept=".json,.jsonc,application/json"
          disabled={reading || busy}
          onChange={(event) => {
            const file = event.currentTarget.files?.[0];
            event.currentTarget.value = "";
            if (file) void openFile(file);
          }}
        />
      </label>
      {reading && <p role="status">Lendo o arquivo…</p>}
      {errors.length > 0 && (
        <ul
          role="alert"
          className="grid gap-1 text-error-text [overflow-wrap:anywhere]"
        >
          {errors.map((message, index) => (
            <li key={index}>{message}</li>
          ))}
        </ul>
      )}
      {document && (
        <ImportPreview
          key={document.key}
          file={document}
          studio={studio}
          contentPath={contentPath}
          busy={busy}
          onSaved={onSaved}
          onBusy={onBusy}
        />
      )}
    </>
  );
}

function ImportPreview({
  file,
  studio,
  contentPath,
  busy,
  onSaved,
  onBusy,
}: {
  file: ReadyFile;
  studio: StudioStore;
  contentPath: (id: string) => string;
  busy: boolean;
  onSaved: (count: number) => void;
  onBusy: (busy: boolean) => void;
}) {
  const [decisions, setDecisions] = useState(new Map<string, Decision>());
  const [transactionStale, setTransactionStale] = useState<string[]>([]);
  const [failed, setFailed] = useState(false);

  const locals = useLiveQuery(async () => {
    try {
      const records = await studio.readMany(file.ids);
      return new Map(file.ids.map((id, index) => [id, records[index]]));
    } catch {
      return null;
    }
  }, [studio, file]);

  if (locals === null)
    return <p role="alert">Não foi possível consultar os conteúdos locais.</p>;
  if (locals === undefined) return <p role="status">Consultando o acervo…</p>;
  const revisions = locals;
  const stale = new Set(transactionStale);
  const selected = file.rows.flatMap(({ item }) => {
    if (!item) return [];
    const choice = decisions.get(item.id);
    if (choice?.kind !== "apply") return [];
    const local = revisions.get(item.id);
    if (
      choice.revision !== (local?.revision ?? null) ||
      local?.status === "completed"
    )
      stale.add(item.id);
    return [importChoice(item, choice.revision)];
  });

  function choose(id: string, decision?: Decision["kind"]) {
    setFailed(false);
    setTransactionStale((current) => current.filter((entry) => entry !== id));
    setDecisions((current) => {
      const next = new Map(current);
      if (!decision || (!stale.has(id) && next.get(id)?.kind === decision))
        next.delete(id);
      else
        next.set(id, {
          kind: decision,
          revision: revisions.get(id)?.revision ?? null,
        });
      return next;
    });
  }

  async function confirm() {
    if (busy || selected.length === 0 || stale.size) return;
    onBusy(true);
    setFailed(false);
    try {
      const result = await studio.confirmImport(selected);
      if (result.kind === "saved") onSaved(result.count);
      else if (result.kind === "stale") setTransactionStale(result.ids);
      else setFailed(true);
    } finally {
      onBusy(false);
    }
  }

  return (
    <>
      {file.rows.length === 0 && <p>Nenhum conteúdo no arquivo.</p>}
      {file.rows.map((row) => {
        if (!row.item) return <InvalidEntry key={row.position} row={row} />;
        const item = row.item;
        return (
          <PreviewEntry
            key={item.id}
            item={item}
            local={revisions.get(item.id)}
            decision={decisions.get(item.id)?.kind}
            stale={stale.has(item.id)}
            busy={busy}
            contentPath={contentPath}
            onChoose={(decision) => choose(item.id, decision)}
          />
        );
      })}
      <DialogFooter className="items-center">
        {stale.size > 0 && (
          <p role="alert" className="text-error-text">
            Revise as escolhas que mudaram antes de confirmar o lote.
          </p>
        )}
        {failed && (
          <p role="alert" className="text-error-text">
            Não foi possível importar o lote. Tente novamente.
          </p>
        )}
        <Button
          disabled={busy || selected.length === 0 || stale.size > 0}
          onClick={() => void confirm()}
        >
          {busy ? "Importando…" : "Confirmar importação"}
        </Button>
      </DialogFooter>
    </>
  );
}

function InvalidEntry({ row }: { row: ImportRow }) {
  return (
    <article className="grid gap-2 rounded-card border border-border p-3 [overflow-wrap:anywhere]">
      <h3 className="font-semibold">
        Entrada {row.position}
        {row.id ? ` · ${row.id}` : ""}
      </h3>
      <Badge variant="destructive">Entrada inválida</Badge>
      <ul className="grid gap-1 text-error-text">
        {row.errors.map((message) => (
          <li key={message}>{message}</li>
        ))}
      </ul>
    </article>
  );
}

function PreviewEntry({
  item,
  local,
  decision,
  stale,
  busy,
  contentPath,
  onChoose,
}: {
  item: NonNullable<ImportRow["item"]>;
  local?: StudioContent;
  decision?: Decision["kind"];
  stale: boolean;
  busy: boolean;
  contentPath: (id: string) => string;
  onChoose: (decision?: Decision["kind"]) => void;
}) {
  const label = item.title || item.id;
  return (
    <article
      aria-label={label}
      className="grid min-w-0 gap-3 rounded-card border border-border p-3 [overflow-wrap:anywhere]"
    >
      {local ? (
        <>
          <h3 className="font-semibold">Conflito · {item.id}</h3>
          <div className="grid min-w-0 gap-3 sm:grid-cols-2">
            <div className="grid min-w-0 content-start gap-1 rounded-control bg-muted/50 p-3">
              <h4 className="font-medium">Versão local</h4>
              <p className="font-semibold">{local.title || "Sem título"}</p>
              <p className="whitespace-pre-wrap">
                {local.description || "Sem descrição"}
              </p>
              <Badge variant="secondary">{localStatus[local.status]}</Badge>
              <Link
                className="w-fit underline underline-offset-4"
                to={contentPath(item.id)}
                target="_blank"
                rel="noopener"
              >
                Abrir versão local em outra aba
              </Link>
            </div>
            <div className="grid min-w-0 content-start gap-1 rounded-control bg-muted/50 p-3">
              <h4 className="font-medium">Versão do arquivo</h4>
              <p className="font-semibold">{item.title || "Sem título"}</p>
              <p className="whitespace-pre-wrap">
                {item.description || "Sem descrição"}
              </p>
              <Badge variant="secondary">{fileStatus[item.status]}</Badge>
            </div>
          </div>
          {local.status === "completed" && (
            <p>
              Reabra o conteúdo na página do item para permitir a substituição.
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={busy}
              aria-pressed={decision === "keep"}
              onClick={() => onChoose("keep")}
            >
              Manter versão local
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={busy || local.status === "completed"}
              aria-pressed={!stale && decision === "apply"}
              onClick={() => onChoose("apply")}
            >
              Substituir pela do arquivo
            </Button>
          </div>
        </>
      ) : (
        <label className="flex min-w-0 items-start gap-3">
          <Checkbox
            className="mt-1"
            checked={!stale && decision === "apply"}
            disabled={busy}
            onCheckedChange={(checked) =>
              onChoose(checked ? "apply" : undefined)
            }
          />
          <span className="grid min-w-0 gap-1">
            <span className="font-semibold">{label}</span>
            {item.description && (
              <span className="whitespace-pre-wrap">{item.description}</span>
            )}
            <span className="text-muted-foreground">
              Novo conteúdo · {fileStatus[item.status]}
            </span>
          </span>
        </label>
      )}
      {stale && (
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-error-text">
            A versão local mudou depois da sua escolha.
          </p>
          <Button
            size="sm"
            variant="outline"
            disabled={busy}
            onClick={() => onChoose()}
          >
            Retirar da seleção
          </Button>
        </div>
      )}
    </article>
  );
}
