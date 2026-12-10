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
import { readLibraryFile, type ImportRow } from "./library-codec";
import type { ImportChoice, LibraryStore } from "./library-store";
import { ReferenceCard, referenceLabel } from "./ReferenceCard";

type ReadyFile = { name: string; rows: ImportRow[]; ids: string[] };
type Decision = { action: "apply" | "keep"; revision: string | null };

export function ImportReferences({
  store,
  tagNames,
  busy,
  onBusy,
  onSaved,
}: {
  store: LibraryStore;
  tagNames: (ids: string[]) => string[];
  busy: boolean;
  onBusy: (busy: boolean) => void;
  onSaved: (count: number) => void;
}) {
  const [file, setFile] = useState<ReadyFile>();
  const [errors, setErrors] = useState<string[]>([]);
  const [reading, setReading] = useState(false);

  async function open(source: File) {
    setFile(undefined);
    setErrors([]);
    setReading(true);
    onBusy(true);
    try {
      const result = await readLibraryFile(source);
      if (result.kind === "ready") {
        setFile({
          name: source.name,
          rows: result.rows,
          ids: result.rows.flatMap(({ item }) => (item ? [item.id] : [])),
        });
      } else {
        setErrors(result.errors);
      }
    } catch {
      setErrors(["Não foi possível interpretar o arquivo."]);
    } finally {
      setReading(false);
      onBusy(false);
    }
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>Importar referências</DialogTitle>
        <DialogDescription>
          Abra um arquivo JSON da Library e escolha quais referências guardar.
        </DialogDescription>
      </DialogHeader>
      <label className="grid min-w-0 gap-2 font-medium">
        Arquivo da Library
        <Input
          type="file"
          accept=".json,application/json"
          disabled={busy}
          onChange={(event) => {
            const selected = event.currentTarget.files?.[0];
            event.currentTarget.value = "";
            if (selected) void open(selected);
          }}
        />
      </label>
      {reading && <p role="status">Lendo arquivo e imagens…</p>}
      {errors.length > 0 && (
        <ul
          role="alert"
          className="grid gap-1 text-error-text [overflow-wrap:anywhere]"
        >
          {errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      )}
      {file && (
        <Preview
          file={file}
          store={store}
          tagNames={tagNames}
          busy={busy}
          onBusy={onBusy}
          onSaved={onSaved}
        />
      )}
    </>
  );
}

function Preview({
  file,
  store,
  tagNames,
  busy,
  onBusy,
  onSaved,
}: {
  file: ReadyFile;
  store: LibraryStore;
  tagNames: (ids: string[]) => string[];
  busy: boolean;
  onBusy: (busy: boolean) => void;
  onSaved: (count: number) => void;
}) {
  const [decisions, setDecisions] = useState(new Map<string, Decision>());
  const [transactionStale, setTransactionStale] = useState<string[]>([]);
  const [problem, setProblem] = useState("");
  const locals = useLiveQuery(async () => {
    try {
      const items = await store.readMany(file.ids);
      return new Map(file.ids.map((id, index) => [id, items[index]]));
    } catch {
      return null;
    }
  }, [file, store]);

  if (locals === undefined) return <p role="status">Consultando o acervo…</p>;
  if (locals === null)
    return <p role="alert">Não foi possível consultar o acervo local.</p>;

  const stale = new Set(transactionStale);
  const selected: ImportChoice[] = file.rows.flatMap(({ item }) => {
    if (!item) return [];
    const decision = decisions.get(item.id);
    if (decision?.action !== "apply") return [];
    const revision = locals.get(item.id)?.revision ?? null;
    if (decision.revision !== revision) stale.add(item.id);
    return [{ ...item, expectedRevision: decision.revision }];
  });

  function choose(id: string, action?: Decision["action"]) {
    const revision = locals?.get(id)?.revision ?? null;
    setProblem("");
    setTransactionStale((previous) => previous.filter((entry) => entry !== id));
    setDecisions((previous) => {
      const next = new Map(previous);
      if (action) next.set(id, { revision, action });
      else next.delete(id);
      return next;
    });
  }

  async function confirm() {
    if (busy || !selected.length || stale.size) return;
    onBusy(true);
    setProblem("");
    try {
      const result = await store.confirmImport(selected);
      if (result.kind === "saved") onSaved(result.count);
      else if (result.kind === "stale") setTransactionStale(result.ids);
      else if (result.kind === "quota")
        setProblem(
          "O armazenamento local está cheio. Nenhuma referência foi importada.",
        );
      else
        setProblem(
          "Não foi possível importar as referências. Tente novamente.",
        );
    } finally {
      onBusy(false);
    }
  }

  return (
    <>
      <p className="text-muted-foreground [overflow-wrap:anywhere]">
        {file.name}
      </p>
      {!file.rows.length && <p>Nenhuma referência no arquivo.</p>}
      <div className="grid min-w-0 gap-3">
        {file.rows.map(({ position, id, errors, item }) => {
          if (!item)
            return (
              <section
                key={position}
                className="grid gap-1 rounded-card border border-border p-3 [overflow-wrap:anywhere]"
              >
                <h3 className="font-medium">
                  Entrada {position}
                  {id ? ` · ${id}` : ""} indisponível
                </h3>
                <ul className="text-error-text">
                  {errors.map((error) => (
                    <li key={error}>{error}</li>
                  ))}
                </ul>
              </section>
            );

          const local = locals.get(item.id);
          const changed = stale.has(item.id);
          const decision = changed ? undefined : decisions.get(item.id)?.action;
          const label = referenceLabel(item.content);
          return (
            <section
              key={position}
              aria-label={`Prévia de ${label}`}
              className="grid min-w-0 gap-3 rounded-card border border-border p-3 [overflow-wrap:anywhere]"
            >
              <h3 className="font-heading text-base font-semibold">{label}</h3>
              <p className="text-xs text-muted-foreground">{item.id}</p>
              {changed && (
                <p role="status">
                  A referência local mudou. Escolha novamente.
                </p>
              )}
              {local ? (
                <>
                  <div className="grid min-w-0 gap-3 sm:grid-cols-2">
                    <div className="grid min-w-0 content-start gap-1">
                      <p className="font-medium">Versão local</p>
                      <ReferenceCard
                        reference={local}
                        tags={tagNames(local.tagIds)}
                        compact
                      />
                    </div>
                    <div className="grid min-w-0 content-start gap-1">
                      <p className="font-medium">Versão do arquivo</p>
                      <ReferenceCard
                        reference={item.content}
                        tags={item.tagNames}
                        compact
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant={decision === "keep" ? "default" : "outline"}
                      disabled={busy}
                      aria-pressed={decision === "keep"}
                      onClick={() =>
                        choose(
                          item.id,
                          decision === "keep" ? undefined : "keep",
                        )
                      }
                    >
                      Manter versão local
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant={decision === "apply" ? "default" : "outline"}
                      disabled={busy}
                      aria-pressed={decision === "apply"}
                      onClick={() =>
                        choose(
                          item.id,
                          decision === "apply" ? undefined : "apply",
                        )
                      }
                    >
                      Substituir pela do arquivo
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <ReferenceCard
                    reference={item.content}
                    tags={item.tagNames}
                    compact
                  />
                  <label className="flex items-center gap-2">
                    <Checkbox
                      disabled={busy}
                      checked={decision === "apply"}
                      onCheckedChange={(checked) =>
                        choose(item.id, checked ? "apply" : undefined)
                      }
                    />
                    <span>Importar {label}</span>
                  </label>
                </>
              )}
            </section>
          );
        })}
      </div>
      <DialogFooter className="items-center">
        {stale.size > 0 && (
          <p role="alert" className="text-error-text">
            Revise as escolhas que mudaram antes de confirmar.
          </p>
        )}
        {problem && (
          <p role="alert" className="text-error-text">
            {problem}
          </p>
        )}
        <Button
          disabled={busy || !selected.length || stale.size > 0}
          onClick={() => void confirm()}
        >
          {busy ? "Importando…" : "Confirmar importação"}
        </Button>
      </DialogFooter>
    </>
  );
}
