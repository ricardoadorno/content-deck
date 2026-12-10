import {
  compareInstants,
  instantDate,
  localDay,
  parseInstant,
  type InstantKey,
} from "../../packages/rfc3339";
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

function daysBetween(day: string, today: string) {
  // Signed expanded years can occur when an explicit offset crosses year zero.
  const midnight = (value: string) => {
    const date = new Date(0);
    date.setUTCFullYear(
      Number(value.slice(0, -6)),
      Number(value.slice(-5, -3)) - 1,
      Number(value.slice(-2)),
    );
    return date.getTime();
  };
  return (midnight(day) - midnight(today)) / 86_400_000;
}

export function reviewUrgency(day: string, today: string) {
  const distance = daysBetween(day, today);
  if (distance < 0) return "overdue";
  if (distance <= 3) return "upcoming";
}

export function activity(item: StudioContent) {
  const value = item.updatedAt ?? item.createdAt;
  if (value === undefined) return undefined;
  const result = parseInstant(value);
  return result.kind === "valid" ? result.key : undefined;
}

function inWindow(
  item: StudioContent,
  window: RecencyWindow,
  today: string,
  key: InstantKey | undefined,
) {
  if (window === "all") return true;
  if (window === "recent-publication")
    return (
      item.publicationDate !== undefined &&
      daysBetween(item.publicationDate, today) >= -29
    );
  if (!key) return false;
  const distance = daysBetween(localDay(instantDate(key)), today);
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

function compareOptional<T>(
  left: T | undefined,
  right: T | undefined,
  compare: (left: T, right: T) => number,
) {
  if (left === undefined) return Number(right !== undefined);
  if (right === undefined) return -1;
  return compare(left, right);
}

function compareText(left: string, right: string) {
  return left === right ? 0 : left < right ? -1 : 1;
}

function ordering(
  order: ListOrder,
  keys: ReadonlyMap<string, InstantKey | undefined>,
) {
  return (left: StudioContent, right: StudioContent) => {
    let result;
    switch (order) {
      case "review-asc":
        result = compareOptional(
          left.reviewDate,
          right.reviewDate,
          compareText,
        );
        break;
      case "publication-desc":
        result = compareOptional(
          left.publicationDate,
          right.publicationDate,
          (a, b) => compareText(b, a),
        );
        break;
      case "activity-desc":
        result = compareOptional(
          keys.get(left.id),
          keys.get(right.id),
          (a, b) => compareInstants(b, a),
        );
        break;
      case "title-asc":
        result = titleOrder.compare(left.title, right.title);
        break;
    }
    return result || compareText(left.id, right.id);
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
  const keys = new Map<string, InstantKey | undefined>();
  for (const item of contents) {
    const key = activity(item);
    keys.set(item.id, key);
    const first = preferences.priority.find((id) => {
      const { statuses, tagIds, window } = preferences.lists[id];
      return (
        statuses.includes(item.status) &&
        hasTags(item, tagIds) &&
        inWindow(item, window, today, key)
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
    groups[id].sort(ordering(preferences.lists[id].order, keys));
  groups.general.sort(ordering(preferences.general.order, keys));
  return groups;
}
