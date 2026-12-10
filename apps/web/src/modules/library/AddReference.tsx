import { Button } from "@deckjam/ui/components/button";
import { Checkbox } from "@deckjam/ui/components/checkbox";
import {
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@deckjam/ui/components/dialog";
import { Input } from "@deckjam/ui/components/input";
import { RadioGroup, RadioGroupItem } from "@deckjam/ui/components/radio-group";
import { Textarea } from "@deckjam/ui/components/textarea";
import { useState, type FormEvent } from "react";
import type { Tag } from "../tags";
import { InvalidImageError, validateImage } from "./library-media";
import type { LibraryStore, ReferenceContent } from "./library-store";

export function AddReference({
  store,
  tags,
  busy,
  onBusy,
  onSaved,
}: {
  store: LibraryStore;
  tags: Tag[];
  busy: boolean;
  onBusy: (busy: boolean) => void;
  onSaved: () => void;
}) {
  const [kind, setKind] = useState<"text" | "image">("text");
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [image, setImage] = useState<File>();
  const [selected, setSelected] = useState<string[]>([]);
  const [problem, setProblem] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || (kind === "image" && !image)) return;
    onBusy(true);
    setProblem("");
    try {
      const content: ReferenceContent =
        kind === "image" && image
          ? await validateImage(image)
          : { kind: "text", text };
      if (title.trim()) content.title = title;
      const result = await store.create(content, selected);
      if (result.kind === "saved") onSaved();
      else if (result.kind === "quota")
        setProblem(
          "O armazenamento local está cheio. A referência não foi guardada.",
        );
      else if (result.kind === "invalid")
        setProblem("Confira o conteúdo da referência e as tags selecionadas.");
      else
        setProblem("Não foi possível guardar a referência. Tente novamente.");
    } catch (error) {
      setProblem(
        error instanceof InvalidImageError
          ? error.message
          : "Não foi possível ler a imagem selecionada.",
      );
    } finally {
      onBusy(false);
    }
  }

  return (
    <form
      onSubmit={(event) => void submit(event)}
      className="grid min-w-0 gap-4"
    >
      <DialogHeader>
        <DialogTitle>Adicionar referência</DialogTitle>
        <DialogDescription>
          Guarde um texto ou uma imagem do dispositivo.
        </DialogDescription>
      </DialogHeader>
      <fieldset disabled={busy} className="grid min-w-0 gap-4">
        <div className="grid gap-2">
          <p id="library-reference-kind" className="font-medium">
            Tipo de referência
          </p>
          <RadioGroup
            aria-labelledby="library-reference-kind"
            className="flex flex-wrap gap-x-4 gap-y-2"
            disabled={busy}
            value={kind}
            onValueChange={(value) => {
              if (value !== "text" && value !== "image") return;
              setKind(value);
              if (value === "text") setImage(undefined);
              setProblem("");
            }}
          >
            <label className="flex items-center gap-2">
              <RadioGroupItem value="text" />
              Texto
            </label>
            <label className="flex items-center gap-2">
              <RadioGroupItem value="image" />
              Imagem
            </label>
          </RadioGroup>
        </div>
        <label className="grid gap-2 font-medium">
          Título (opcional)
          <Input
            value={title}
            onChange={(event) => setTitle(event.currentTarget.value)}
          />
        </label>
        {kind === "text" ? (
          <label className="grid gap-2 font-medium">
            Texto da referência
            <Textarea
              className="max-h-60"
              value={text}
              onChange={(event) => setText(event.currentTarget.value)}
            />
          </label>
        ) : (
          <label className="grid min-w-0 gap-2 font-medium">
            Imagem do dispositivo
            <Input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(event) => setImage(event.currentTarget.files?.[0])}
            />
          </label>
        )}
        {tags.length > 0 && (
          <fieldset className="flex flex-wrap gap-3">
            <legend className="mb-2 font-medium">Tags</legend>
            {tags.map(({ id, name }) => (
              <label
                key={id}
                className="flex items-center gap-2 [overflow-wrap:anywhere]"
              >
                <Checkbox
                  disabled={busy}
                  checked={selected.includes(id)}
                  onCheckedChange={(checked) =>
                    setSelected((previous) =>
                      checked
                        ? [...previous, id]
                        : previous.filter((tag) => tag !== id),
                    )
                  }
                />
                <span>{name}</span>
              </label>
            ))}
          </fieldset>
        )}
      </fieldset>
      {problem && (
        <p role="alert" className="text-error-text">
          {problem}
        </p>
      )}
      <DialogFooter>
        <Button
          type="submit"
          disabled={busy || (kind === "text" ? !text.trim() : !image)}
        >
          {busy ? "Guardando…" : "Guardar referência"}
        </Button>
      </DialogFooter>
    </form>
  );
}
