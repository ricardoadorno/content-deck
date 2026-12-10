import type { StudioContent } from "../studio";
import type { Tag } from "../tags";

export const listLabels = {
  review: "Revisão",
  completed: "Concluídos",
  draft: "Rascunhos",
  general: "Busca",
} as const;

export const statusLabels = {
  review: "Revisão",
  completed: "Concluído",
  draft: "Rascunho",
} as const;

export const statusOptions = ["review", "completed", "draft"] as const;
export const listIds = ["review", "completed", "draft", "general"] as const;
export const priorityIds = ["review", "completed", "draft"] as const;

export const sortLabels = {
  "review-asc": "Data de revisão mais próxima",
  "publication-desc": "Publicação mais recente",
  "activity-desc": "Edição ou criação mais recente",
  "title-asc": "Título de A a Z",
} as const;

export const windowLabels = {
  all: "Qualquer data",
  "recent-activity": "Últimos 7 dias de edição ou criação",
  "recent-publication": "Últimos 30 dias de publicação e datas futuras",
} as const;

export type Status = StudioContent["status"];
export type ListId = (typeof listIds)[number];
export type PriorityId = (typeof priorityIds)[number];

type ListOrder = keyof typeof sortLabels;
type RecencyWindow = keyof typeof windowLabels;

export type ListSettings = {
  statuses: Status[];
  tagIds: string[];
  order: ListOrder;
  window: RecencyWindow;
  pageSize: number;
};

export type ChoicePreferences = {
  version: 1;
  priority: PriorityId[];
  lists: Record<PriorityId, ListSettings>;
  general: {
    query: string;
    status: Status | null;
    tagIds: string[];
    order: ListOrder;
    pageSize: number;
  };
};

export const pageSizes = [3, 5, 10, 20];

export const defaultPreferences: ChoicePreferences = {
  version: 1,
  priority: ["review", "completed", "draft"],
  lists: {
    review: {
      statuses: ["review"],
      tagIds: [],
      window: "all",
      order: "review-asc",
      pageSize: 5,
    },
    completed: {
      statuses: ["completed"],
      tagIds: [],
      window: "recent-publication",
      order: "publication-desc",
      pageSize: 5,
    },
    draft: {
      statuses: ["draft"],
      tagIds: [],
      window: "recent-activity",
      order: "activity-desc",
      pageSize: 5,
    },
  },
  general: {
    query: "",
    status: null,
    tagIds: [],
    order: "activity-desc",
    pageSize: 5,
  },
};

export function localDay(date: Date) {
  const year = String(date.getFullYear()).padStart(4, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function daysBetween(day: string, today: string) {
  return (Date.parse(day) - Date.parse(today)) / 86_400_000;
}

export function reviewUrgency(day: string, today: string) {
  const distance = daysBetween(day, today);
  if (distance < 0) return "overdue";
  if (distance <= 3) return "upcoming";
}

function activity(item: StudioContent) {
  return item.updatedAt ?? item.createdAt;
}

function inWindow(item: StudioContent, window: RecencyWindow, today: string) {
  if (window === "all") return true;
  if (window === "recent-publication")
    return (
      item.publicationDate !== undefined &&
      daysBetween(item.publicationDate, today) >= -29
    );
  const stamp = activity(item);
  if (stamp === undefined) return false;
  const distance = daysBetween(localDay(new Date(stamp)), today);
  return distance >= -6 && distance <= 0;
}

function hasTags(item: StudioContent, selected: readonly string[]) {
  return selected.every((id) => item.tagIds.includes(id));
}

function normalizeSearch(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
}

function searchableFields(
  item: StudioContent,
  tagNames: ReadonlyMap<string, string>,
) {
  return [
    item.title,
    item.description,
    item.body,
    ...item.tagIds.map((id) => tagNames.get(id) ?? ""),
  ].map(normalizeSearch);
}

const titleOrder = new Intl.Collator("pt-BR", { sensitivity: "base" });

function ordering(order: ListOrder) {
  function byField(item: StudioContent) {
    switch (order) {
      case "review-asc":
        return item.reviewDate === undefined
          ? undefined
          : Date.parse(item.reviewDate);
      case "publication-desc":
        return item.publicationDate === undefined
          ? undefined
          : -Date.parse(item.publicationDate);
      case "activity-desc":
        return activity(item) === undefined
          ? undefined
          : -Date.parse(activity(item)!);
    }
  }
  return (a: StudioContent, b: StudioContent) => {
    const aDate = byField(a);
    const bDate = byField(b);
    const dates =
      aDate === undefined
        ? Number(bDate !== undefined)
        : bDate === undefined
          ? -1
          : aDate - bDate;
    const byId = a.id === b.id ? 0 : a.id < b.id ? -1 : 1;
    return (
      (order === "title-asc" ? titleOrder.compare(a.title, b.title) : dates) ||
      byId
    );
  };
}

export function deriveLists(
  contents: readonly StudioContent[],
  tags: readonly Tag[],
  preferences: ChoicePreferences,
  today: string,
) {
  const groups: Record<ListId, StudioContent[]> = {
    review: [],
    completed: [],
    draft: [],
    general: [],
  };
  const words = normalizeSearch(preferences.general.query)
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const tagNames = new Map(tags.map((tag) => [tag.id, tag.name]));
  for (const item of contents) {
    const first = preferences.priority.find((id) => {
      const { statuses, tagIds, window } = preferences.lists[id];
      return (
        statuses.includes(item.status) &&
        hasTags(item, tagIds) &&
        inWindow(item, window, today)
      );
    });
    if (first) {
      groups[first].push(item);
      continue;
    }
    const { status, tagIds } = preferences.general;
    if ((status && item.status !== status) || !hasTags(item, tagIds)) continue;
    if (words.length) {
      const fields = searchableFields(item, tagNames);
      if (!words.every((word) => fields.some((field) => field.includes(word))))
        continue;
    }
    groups.general.push(item);
  }

  for (const id of priorityIds)
    groups[id].sort(ordering(preferences.lists[id].order));
  groups.general.sort(ordering(preferences.general.order));
  return groups;
}
