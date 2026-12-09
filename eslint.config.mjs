import js from "@eslint/js";
import hooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: [
      "**/dist/**",
      "**/.turbo/**",
      "playwright-report/**",
      "**/test-results/**",
      "**/storybook-static/**",
      "**/*:Zone.Identifier",
      "packages/@deckjam/ui/**",
    ],
  },
  js.configs.recommended,
  tseslint.configs.recommended,
  { ...hooks.configs.flat.recommended, files: ["**/*.{tsx,jsx}"] },
);
