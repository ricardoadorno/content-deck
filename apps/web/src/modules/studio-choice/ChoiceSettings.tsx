import { Button } from "@deckjam/ui/components/button";
import { Checkbox } from "@deckjam/ui/components/checkbox";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@deckjam/ui/components/collapsible";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@deckjam/ui/components/dialog";
import {
  NativeSelect,
  NativeSelectOption,
} from "@deckjam/ui/components/native-select";
import { useState } from "react";
import type { Tag } from "../tags";
import {
  listLabels,
  pageSizes,
  sortLabels,
  statusLabels,
  statusOptions,
  windowLabels,
  type ChoicePreferences,
  type ListSettings,
  type PriorityId,
} from "./choice-model";

export type ListConfiguration = Pick<
  ChoicePreferences,
  "priority" | "lists"
> & {
  general: Pick<ChoicePreferences["general"], "order" | "pageSize">;
};

export function ChoiceSettings({
  value,
  tags,
  onSave,
}: {
  value: ChoicePreferences;
  tags: Tag[];
  onSave: (configuration: ListConfiguration) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button type="button" variant="outline" />}>
        Configurar listas
      </DialogTrigger>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Configurar listas</DialogTitle>
          <DialogDescription>
            O conteúdo entra na primeira lista compatível. A Busca reúne os
            demais.
          </DialogDescription>
        </DialogHeader>
        {open && (
          <SettingsForm
            value={value}
            tags={tags}
            onSave={(next) => {
              onSave(next);
              setOpen(false);
            }}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

function SettingsForm({
  value,
  tags,
  onSave,
}: {
  value: ChoicePreferences;
  tags: Tag[];
  onSave: (configuration: ListConfiguration) => void;
}) {
  const [draft, setDraft] = useState<ListConfiguration>({
    priority: value.priority,
    lists: value.lists,
    general: { order: value.general.order, pageSize: value.general.pageSize },
  });

  function updateList(id: PriorityId, patch: Partial<ListSettings>) {
    setDraft((current) => ({
      ...current,
      lists: { ...current.lists, [id]: { ...current.lists[id], ...patch } },
    }));
  }

  function move(index: number, step: number) {
    setDraft((current) => {
      const priority = [...current.priority];
      [priority[index], priority[index + step]] = [
        priority[index + step],
        priority[index],
      ];
      return { ...current, priority };
    });
  }

  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSave(draft);
      }}
    >
      <ol className="grid gap-3">
        {draft.priority.map((id, index) => (
          <li
            key={id}
            className="grid gap-3 rounded-card border border-border p-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-semibold">{listLabels[id]}</h3>
              <div className="flex gap-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={index === 0}
                  onClick={() => move(index, -1)}
                  aria-label={`Subir ${listLabels[id]}`}
                >
                  Subir
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={index === draft.priority.length - 1}
                  onClick={() => move(index, 1)}
                  aria-label={`Descer ${listLabels[id]}`}
                >
                  Descer
                </Button>
              </div>
            </div>
            <Collapsible>
              <CollapsibleTrigger render={<Button variant="ghost" size="sm" />}>
                <span
                  aria-hidden="true"
                  className="group-aria-expanded/button:rotate-90"
                >
                  ▸
                </span>
                Critérios de {listLabels[id]}
              </CollapsibleTrigger>
              <CollapsibleContent>
                <ListCriteria
                  label={listLabels[id]}
                  value={draft.lists[id]}
                  tags={tags}
                  onChange={(patch) => updateList(id, patch)}
                />
              </CollapsibleContent>
            </Collapsible>
          </li>
        ))}
      </ol>
      <fieldset className="grid gap-2 rounded-card border border-border p-3">
        <legend className="px-1 font-semibold">Busca</legend>
        <DisplaySettings
          label="Busca"
          value={draft.general}
          onChange={(patch) =>
            setDraft((current) => ({
              ...current,
              general: { ...current.general, ...patch },
            }))
          }
        />
      </fieldset>
      <DialogFooter>
        <DialogClose render={<Button variant="outline" type="button" />}>
          Cancelar
        </DialogClose>
        <Button type="submit">Salvar preferências</Button>
      </DialogFooter>
    </form>
  );
}

function ListCriteria({
  label,
  value,
  tags,
  onChange,
}: {
  label: string;
  value: ListSettings;
  tags: Tag[];
  onChange: (patch: Partial<ListSettings>) => void;
}) {
  return (
    <div className="mt-3 grid min-w-0 gap-3">
      <fieldset>
        <legend className="mb-1 font-medium">Estados em {label}</legend>
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          {statusOptions.map((status) => (
            <label key={status} className="flex items-center gap-2">
              <Checkbox
                checked={value.statuses.includes(status)}
                onCheckedChange={(checked) =>
                  onChange({
                    statuses: checked
                      ? [...value.statuses, status]
                      : value.statuses.filter(
                          (selected) => selected !== status,
                        ),
                  })
                }
              />
              {statusLabels[status]}
            </label>
          ))}
        </div>
      </fieldset>
      {tags.length > 0 && (
        <fieldset>
          <legend className="mb-1 font-medium">Tags exigidas em {label}</legend>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {tags.map((tag) => (
              <label
                key={tag.id}
                className="flex min-w-0 items-center gap-2 break-words"
              >
                <Checkbox
                  checked={value.tagIds.includes(tag.id)}
                  onCheckedChange={(checked) =>
                    onChange({
                      tagIds: checked
                        ? [...value.tagIds, tag.id]
                        : value.tagIds.filter((id) => id !== tag.id),
                    })
                  }
                />
                <span className="min-w-0">{tag.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <label className="grid min-w-0 gap-1">
        Recência em {label}
        <NativeSelect
          className="w-full"
          value={value.window}
          onChange={(event) =>
            onChange({
              window: event.currentTarget.value as ListSettings["window"],
            })
          }
        >
          {Object.entries(windowLabels).map(([key, option]) => (
            <NativeSelectOption key={key} value={key}>
              {option}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </label>
      <DisplaySettings label={label} value={value} onChange={onChange} />
    </div>
  );
}

type DisplayConfiguration = Pick<ListSettings, "order" | "pageSize">;
function DisplaySettings({
  label,
  value,
  onChange,
}: {
  label: string;
  value: DisplayConfiguration;
  onChange: (patch: Partial<DisplayConfiguration>) => void;
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
      <label className="grid min-w-0 gap-1">
        Ordenação em {label}
        <NativeSelect
          className="w-full"
          value={value.order}
          onChange={(event) =>
            onChange({
              order: event.currentTarget.value as ListSettings["order"],
            })
          }
        >
          {Object.entries(sortLabels).map(([key, option]) => (
            <NativeSelectOption key={key} value={key}>
              {option}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </label>
      <label className="grid gap-1">
        Itens por página em {label}
        <NativeSelect
          value={value.pageSize}
          onChange={(event) =>
            onChange({ pageSize: Number(event.currentTarget.value) })
          }
        >
          {pageSizes.map((size) => (
            <NativeSelectOption key={size} value={size}>
              {size}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </label>
    </div>
  );
}
