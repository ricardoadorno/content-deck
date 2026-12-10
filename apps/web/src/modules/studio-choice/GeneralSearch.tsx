import { Badge } from "@deckjam/ui/components/badge";
import { Button } from "@deckjam/ui/components/button";
import { Input } from "@deckjam/ui/components/input";
import { useId, useState } from "react";
import type { Tag } from "../tags";
import {
  statusLabels,
  statusOptions,
  type ChoicePreferences,
} from "./choice-model";

type Filters = ChoicePreferences["general"];

export function GeneralSearch({
  value,
  tags,
  onChange,
}: {
  value: Filters;
  tags: Tag[];
  onChange: (patch: Partial<Filters>) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const controlsId = useId();
  return (
    <>
      <div
        role="search"
        aria-label="Conteúdos da lista Geral"
        className="flex flex-wrap items-center gap-2"
      >
        <Input
          type="search"
          aria-label="Pesquisar conteúdos"
          placeholder="Pesquisar conteúdos"
          className="min-w-40 flex-1"
          value={value.query}
          onChange={(event) => onChange({ query: event.currentTarget.value })}
        />
        <Button
          variant="outline"
          type="button"
          aria-expanded={expanded}
          aria-controls={controlsId}
          onClick={() => setExpanded(!expanded)}
        >
          Filtros
        </Button>
      </div>
      <div id={controlsId} hidden={!expanded}>
        <div className="flex flex-wrap items-end gap-4">
          <fieldset className="min-w-0">
            <legend className="mb-2 text-sm font-medium">Estado</legend>
            <div className="flex flex-wrap gap-2">
              {statusOptions.map((status) => (
                <FilterBadge
                  key={status}
                  selected={value.status === status}
                  onClick={() =>
                    onChange({
                      status: value.status === status ? null : status,
                    })
                  }
                >
                  {statusLabels[status]}
                </FilterBadge>
              ))}
            </div>
          </fieldset>
          {tags.length > 0 && (
            <fieldset className="min-w-0">
              <legend className="mb-2 text-sm font-medium">Tags</legend>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <FilterBadge
                    key={tag.id}
                    selected={value.tagIds.includes(tag.id)}
                    onClick={() => {
                      onChange({
                        tagIds: value.tagIds.includes(tag.id)
                          ? value.tagIds.filter((id) => id !== tag.id)
                          : [...value.tagIds, tag.id],
                      });
                    }}
                  >
                    {tag.name}
                  </FilterBadge>
                ))}
              </div>
            </fieldset>
          )}
          {(value.status !== null || value.tagIds.length > 0) && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onChange({ status: null, tagIds: [] })}
            >
              Limpar filtros
            </Button>
          )}
        </div>
      </div>
    </>
  );
}

function FilterBadge({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: string;
}) {
  return (
    <Badge
      render={<button type="button" />}
      className="max-w-full cursor-pointer overflow-visible break-words whitespace-normal"
      variant={selected ? "default" : "outline"}
      aria-pressed={selected}
      onClick={onClick}
    >
      {children}
    </Badge>
  );
}
