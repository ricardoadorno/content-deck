import { lazy } from "react";

export { createLibraryStore, librarySchema } from "./library-store";

export const LibraryPage = lazy(() =>
  import("./LibraryPage").then(({ LibraryPage }) => ({ default: LibraryPage })),
);
