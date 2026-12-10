import Dexie from "dexie";
import { createLibraryStore, librarySchema } from "../modules/library";
import { createStudioStore, studioSchema } from "../modules/studio";
import { choiceSchema, createChoiceStore } from "../modules/studio-choice";
import { createTagStore, tagsSchema } from "../modules/tags";

const db = new Dexie("content-deck");
db.version(1).stores(studioSchema);
db.version(2).stores(tagsSchema);
db.version(3).stores(choiceSchema);
db.version(4).stores(librarySchema);

export const tags = createTagStore(db);
export const studio = createStudioStore(db, () => new Date(), tags);
export const choice = createChoiceStore(db);
export const library = createLibraryStore(db, tags);

export function studioPath(id: string) {
  return `/studio/${id}`;
}
