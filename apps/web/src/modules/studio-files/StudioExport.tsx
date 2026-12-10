import { Button } from "@deckjam/ui/components/button";
import { Checkbox } from "@deckjam/ui/components/checkbox";
import {
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@deckjam/ui/components/dialog";
import { useLiveQuery } from "dexie-react-hooks";
import { useState } from "react";
import type { StudioStore } from "../studio";
import { serializeStudioFile } from "./studio-codec";

function download(source: string) {
  const blob = new Blob([source], { type: "application/json" });
  const href = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = href;
  anchor.download = "content-deck-studio.json";
  try {
    anchor.click();
  } finally {
    setTimeout(() => URL.revokeObjectURL(href), 0);
  }
}

export function StudioExport({
  studio,
  busy,
  onBusy,
  onSaved,
}: {
  studio: StudioStore;
  busy: boolean;
  onBusy: (busy: boolean) => void;
  onSaved: (count: number) => void;
}) {
  const [selected, setSelected] = useState(new Set<string>());
  const [problem, setProblem] = useState("");
  const contents = useLiveQuery(async () => {
    try {
      return await studio.list();
    } catch {
      return null;
    }
  }, [studio]);

  function select(id: string, checked: boolean) {
    setProblem("");
    setSelected((current) => {
      const next = new Set(current);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  }

  async function confirm() {
    if (busy || !selected.size) return;
    onBusy(true);
    setProblem("");
    try {
      const result = await studio.readForExport([...selected]);
      if (result.kind === "stale") {
        setSelected(
          (current) =>
            new Set([...current].filter((id) => !result.ids.includes(id))),
        );
        setProblem(
          "A seleção mudou no acervo. Confira os conteúdos e confirme novamente.",
        );
      } else if (result.kind === "ready") {
        download(serializeStudioFile(result.records));
        onSaved(result.records.length);
      } else {
        setProblem(
          "Não foi possível ler os conteúdos selecionados. Tente novamente.",
        );
      }
    } catch {
      setProblem("Não foi possível baixar o arquivo. Tente novamente.");
    } finally {
      onBusy(false);
    }
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>Exportar conteúdos</DialogTitle>
        <DialogDescription>
          Selecione conteúdos de todo o acervo para baixar em um arquivo JSON.
        </DialogDescription>
      </DialogHeader>
      {contents === undefined && <p role="status">Consultando o acervo…</p>}
      {contents === null && (
        <p role="alert">Não foi possível consultar os conteúdos locais.</p>
      )}
      {contents?.length === 0 && (
        <p>Nenhum conteúdo disponível para exportar.</p>
      )}
      {contents && contents.length > 0 && (
        <ul
          aria-label="Conteúdos disponíveis para exportação"
          className="grid gap-2"
        >
          {contents.map((item) => (
            <li key={item.id}>
              <label className="flex items-start gap-3 rounded-card border border-border p-3 [overflow-wrap:anywhere]">
                <Checkbox
                  className="mt-1"
                  disabled={busy}
                  checked={selected.has(item.id)}
                  onCheckedChange={(checked) => select(item.id, checked)}
                />
                <span className="grid min-w-0 gap-1">
                  <span className="font-semibold">
                    {item.title || "Sem título"}
                  </span>
                  <span className="text-muted-foreground">{item.id}</span>
                </span>
              </label>
            </li>
          ))}
        </ul>
      )}
      <DialogFooter className="items-center">
        {problem && (
          <p role="alert" className="text-error-text">
            {problem}
          </p>
        )}
        <Button
          disabled={busy || !selected.size}
          onClick={() => void confirm()}
        >
          {busy ? "Preparando arquivo…" : "Baixar JSON"}
        </Button>
      </DialogFooter>
    </>
  );
}
