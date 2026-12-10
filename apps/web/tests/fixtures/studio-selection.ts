import type { StudioContent } from "../../src/modules/studio";
import type { Tag } from "../../src/modules/tags";

export const selectionTags: Tag[] = [
  { id: "tag-cafe", name: "Café", nameKey: "café" },
  { id: "tag-pauta", name: "Pauta", nameKey: "pauta" },
];

function item(
  id: string,
  title: string,
  fields: Partial<StudioContent>,
): StudioContent {
  return {
    id,
    title,
    description: "",
    body: "",
    status: "draft",
    tagIds: [],
    revision: `revisao-${id}`,
    ...fields,
  };
}

const reviewDates = ["07", "09", "10", "11", "12", "15"];

export const selectionContents: StudioContent[] = [
  ...reviewDates.map((day, index) =>
    item(
      `revisao-${index + 1}`,
      `Revisão ${String(index + 1).padStart(2, "0")}`,
      {
        status: "review",
        reviewDate: `2026-12-${day}`,
        description:
          index === 0 ? "Roteiro priorizado para a próxima edição." : "",
        tagIds: index === 0 ? ["tag-cafe", "tag-pauta"] : [],
      },
    ),
  ),
  item("publicacao-futura", "Publicação futura", {
    status: "completed",
    publicationDate: "2026-12-16",
    description: "Um texto finalizado com publicação planejada.",
  }),
  item("publicacao-no-limite", "Publicação no limite", {
    status: "completed",
    publicationDate: "2026-11-10",
  }),
  item("publicacao-antiga", "Roteiro de edição anterior", {
    status: "completed",
    publicationDate: "2026-11-09",
    tagIds: ["tag-cafe", "tag-pauta"],
  }),
  item("rascunho-recente", "Rascunho desta semana", {
    createdAt: "2026-12-07T14:00:00Z",
    updatedAt: "2026-12-09T07:30:00Z",
  }),
  item("rascunho-no-limite", "Rascunho no limite", {
    createdAt: "2026-12-03T03:00:00Z",
  }),
  item("rascunho-antigo", "Rascunho antes do limite", {
    createdAt: "2026-12-03T02:59:59Z",
  }),
  item("rascunho-dois-filtros", "Roteiro de aula", {
    description: "Organizar o material da oficina.",
    tagIds: ["tag-cafe", "tag-pauta"],
  }),
  item("rascunho-um-filtro", "Roteiro de leitura", {
    tagIds: ["tag-cafe"],
  }),
  item("rascunho-sem-data", "Rascunho sem data", {}),
];
