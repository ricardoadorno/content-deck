import { Button } from "@deckjam/ui/components/button";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@deckjam/ui/components/dialog";
import { useLiveQuery } from "dexie-react-hooks";
import { useState } from "react";
import type { TagStore } from "../tags";
import { AddReference } from "./AddReference";
import { ExportReferences } from "./ExportReferences";
import { ImportReferences } from "./ImportReferences";
import { referenceLabel } from "./ReferenceCard";
import { ReferenceTile } from "./ReferenceTile";
import type { LibraryStore } from "./library-store";

export function LibraryPage({
  store,
  tags,
}: {
  store: LibraryStore;
  tags: TagStore;
}) {
  const [open, setOpen] = useState<"add" | "import" | "export">();
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState("");
  const data = useLiveQuery(async () => {
    try {
      const [references, catalog] = await Promise.all([
        store.list(),
        tags.list(),
      ]);
      return { references, catalog };
    } catch {
      return null;
    }
  }, [store, tags]);
  const names = new Map(data?.catalog.map(({ id, name }) => [id, name]));

  const references =
    data &&
    [...data.references].sort((left, right) =>
      referenceLabel(left).localeCompare(referenceLabel(right), "pt-BR"),
    );
  const tagNames = (ids: string[]) =>
    ids.flatMap((id) => {
      const name = names.get(id);
      return name === undefined ? [] : [name];
    });

  function changeOpen(action: typeof open, next: boolean) {
    if (busy) return;
    setOpen(next ? action : undefined);
    if (next) setFeedback("");
  }

  function finish(message: string) {
    setFeedback(message);
    setOpen(undefined);
  }

  return (
    <section className="grid min-w-0 gap-5">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div className="grid gap-1">
          <h1 className="font-heading text-3xl font-bold">Library</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Dialog
            open={open === "add"}
            onOpenChange={(next) => changeOpen("add", next)}
          >
            <DialogTrigger render={<Button disabled={!data} />}>
              Adicionar referência
            </DialogTrigger>
            <DialogContent showCloseButton={!busy}>
              {open === "add" && data && (
                <AddReference
                  store={store}
                  tags={data.catalog}
                  busy={busy}
                  onBusy={setBusy}
                  onSaved={() => finish("Referência guardada.")}
                />
              )}
            </DialogContent>
          </Dialog>
          <Dialog
            open={open === "import"}
            onOpenChange={(next) => changeOpen("import", next)}
          >
            <DialogTrigger
              render={<Button variant="outline" disabled={!data} />}
            >
              Importar referências
            </DialogTrigger>
            <DialogContent className="sm:max-w-3xl" showCloseButton={!busy}>
              {open === "import" && (
                <ImportReferences
                  store={store}
                  tagNames={tagNames}
                  busy={busy}
                  onBusy={setBusy}
                  onSaved={(count) =>
                    finish(
                      count === 1
                        ? "1 referência importada."
                        : `${count} referências importadas.`,
                    )
                  }
                />
              )}
            </DialogContent>
          </Dialog>
          <Dialog
            open={open === "export"}
            onOpenChange={(next) => changeOpen("export", next)}
          >
            <DialogTrigger
              render={
                <Button variant="outline" disabled={!references?.length} />
              }
            >
              Exportar referências
            </DialogTrigger>
            <DialogContent className="sm:max-w-3xl" showCloseButton={!busy}>
              {open === "export" && references && (
                <ExportReferences
                  store={store}
                  references={references}
                  tagNames={tagNames}
                  busy={busy}
                  onBusy={setBusy}
                  onSaved={(count) =>
                    finish(
                      count === 1
                        ? "1 referência exportada."
                        : `${count} referências exportadas.`,
                    )
                  }
                />
              )}
            </DialogContent>
          </Dialog>
        </div>
      </header>
      {data && (
        <div className="editorial-overview">
          <span>
            <strong>{data.references.length}</strong>{" "}
            {data.references.length === 1
              ? "referência guardada"
              : "referências guardadas"}
          </span>
          <span>Texto e imagem</span>
        </div>
      )}
      <p role="status" className="empty:absolute">
        {feedback}
      </p>
      {data === undefined && <p role="status">Consultando o acervo…</p>}
      {data === null && (
        <p role="alert">Não foi possível consultar as referências locais.</p>
      )}
      {data?.references.length === 0 && <p>Nenhuma referência guardada.</p>}
      {references && references.length > 0 && (
        <ul
          aria-label="Mural de referências"
          className="grid auto-rows-[4px] grid-cols-1 gap-x-4 p-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {references.map((reference) => (
            <ReferenceTile
              key={reference.id}
              reference={reference}
              tags={tagNames(reference.tagIds)}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
