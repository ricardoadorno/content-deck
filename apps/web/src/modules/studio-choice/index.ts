import { lazy } from "react";

export { choiceSchema, createChoiceStore } from "./choice-preferences";

export const StudioChoice = lazy(async () => {
  const { StudioChoice } = await import("./StudioChoice");
  return { default: StudioChoice };
});
