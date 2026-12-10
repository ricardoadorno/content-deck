import { Button } from "@deckjam/ui/components/button";
import { Checkbox } from "@deckjam/ui/components/checkbox";
import {
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@deckjam/ui/components/dialog";
import { useState } from "react";
import { exportLibraryFile } from "./library-codec";
import type { LibraryReference, LibraryStore } from "./library-store";
import { ReferenceCard, referenceLabel } from "./ReferenceCard";

function download(blob: Blob) {
  const url = URL.createObjectURL(blob);
  const anchor = window.document.createElement("a");
  anchor.href = url;
  anchor.download = "content-deck-library.json";
  try {
    anchor.click();
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }
}

export function ExportReferences({
  references,
  tagNames,
  store,
  busy,
  onBusy,
  onSaved,
}: {
  references: LibraryReference[];
  tagNames: (ids: string[]) => string[];
  store: LibraryStore;
  busy: boolean;
  onBusy: (busy: boolean) => void;
  onSaved: (count: number) => void;
}) {
  const [selected, setSelected] = useState<string[]>([]);
  const [problem, setProblem] = useState("");

  async function confirm() {
    if (busy || !selected.length) return;
    onBusy(true);
    setProblem("");
    try {
      const result = await store.readForExport(selected);
      if (result.kind === "stale") {
        setSelected((previous) =>
          previous.filter((id) => !result.ids.includes(id)),
        );
        setProblem(
          "A seleção mudou no acervo. Confira as referências e confirme novamente.",
        );
      } else if (result.kind === "ready") {
        const file = await exportLibraryFile(result.records);
        if (file.kind === "too-large") {
          setProblem(
            "A seleção ultrapassa 32 MiB. Selecione menos referências.",
          );
        } else {
          download(file.blob);
          onSaved(result.records.length);
        }
      } else {
        setProblem("Não foi possível consultar as referências selecionadas.");
      }
    } catch {
      setProblem("Não foi possível preparar o arquivo. Tente novamente.");
    } finally {
      onBusy(false);
    }
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>Exportar referências</DialogTitle>
        <DialogDescription>
          Selecione as referências que deseja baixar em um arquivo JSON.
        </DialogDescription>
      </DialogHeader>
      {!references.length && <p>Nenhuma referência disponível.</p>}
      <ul
        aria-label="Referências disponíveis para exportação"
        className="grid min-w-0 gap-3 sm:grid-cols-2"
      >
        {references.map((reference) => (
          <li
            key={reference.id}
            className="grid min-w-0 content-start gap-2 rounded-card border border-border p-3"
          >
            <label className="flex items-center gap-2 [overflow-wrap:anywhere]">
              <Checkbox
                disabled={busy}
                checked={selected.includes(reference.id)}
                onCheckedChange={(checked) => {
                  setProblem("");
                  setSelected((previous) =>
                    checked
                      ? [...previous, reference.id]
                      : previous.filter((id) => id !== reference.id),
                  );
                }}
              />
              <span>Exportar {referenceLabel(reference)}</span>
            </label>
            <ReferenceCard
              reference={reference}
              tags={tagNames(reference.tagIds)}
              compact
            />
          </li>
        ))}
      </ul>
      <DialogFooter className="items-center">
        {problem && (
          <p role="alert" className="text-error-text">
            {problem}
          </p>
        )}
        <Button
          disabled={busy || !selected.length}
          onClick={() => void confirm()}
        >
          {busy ? "Preparando arquivo…" : "Baixar JSON"}
        </Button>
      </DialogFooter>
    </>
  );
}
