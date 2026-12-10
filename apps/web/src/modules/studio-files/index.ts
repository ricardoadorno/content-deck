import { lazy } from "react";

export const StudioFileActions = lazy(() =>
  import("./StudioFileActions").then(({ StudioFileActions }) => ({
    default: StudioFileActions,
  })),
);
