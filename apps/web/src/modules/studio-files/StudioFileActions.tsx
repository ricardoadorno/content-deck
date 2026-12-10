import { Button } from "@deckjam/ui/components/button";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@deckjam/ui/components/dialog";
import { useState } from "react";
import type { StudioStore } from "../studio";
import { StudioExport } from "./StudioExport";
import { StudioImport } from "./StudioImport";

export function StudioFileActions({
  studio,
  contentPath,
}: {
  studio: StudioStore;
  contentPath: (id: string) => string;
}) {
  const [open, setOpen] = useState<"import" | "export">();
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState("");

  function changeOpen(action: "import" | "export", next: boolean) {
    if (busy) return;
    if (next) setFeedback("");
    setOpen(next ? action : undefined);
  }

  function saved(count: number, operation: "import" | "export") {
    const adjective = operation === "import" ? "importado" : "exportado";
    setFeedback(
      count === 1
        ? `1 conteúdo ${adjective}.`
        : `${count} conteúdos ${adjective}s.`,
    );
    setOpen(undefined);
  }

  return (
    <>
      <Dialog
        open={open === "import"}
        onOpenChange={(next) => changeOpen("import", next)}
      >
        <DialogTrigger render={<Button variant="outline" />}>
          Importar conteúdos
        </DialogTrigger>
        <DialogContent className="sm:max-w-3xl" showCloseButton={!busy}>
          {open === "import" && (
            <StudioImport
              studio={studio}
              contentPath={contentPath}
              busy={busy}
              onBusy={setBusy}
              onSaved={(count) => saved(count, "import")}
            />
          )}
        </DialogContent>
      </Dialog>
      <Dialog
        open={open === "export"}
        onOpenChange={(next) => changeOpen("export", next)}
      >
        <DialogTrigger render={<Button variant="outline" />}>
          Exportar conteúdos
        </DialogTrigger>
        <DialogContent className="sm:max-w-2xl" showCloseButton={!busy}>
          {open === "export" && (
            <StudioExport
              studio={studio}
              busy={busy}
              onBusy={setBusy}
              onSaved={(count) => saved(count, "export")}
            />
          )}
        </DialogContent>
      </Dialog>
      {feedback && (
        <p role="status" className="text-sm">
          {feedback}
        </p>
      )}
    </>
  );
}
