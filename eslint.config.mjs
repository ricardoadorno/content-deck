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
      ".agents/**",
      "workspace/vendor/**",
    ],
  },
  js.configs.recommended,
  tseslint.configs.recommended,
  { ...hooks.configs.flat.recommended, files: ["**/*.{tsx,jsx}"] },
  {
    files: ["workspace/js/**/*.js", "workspace/tests/**/*.cjs"],
    languageOptions: {
      globals: {
        ADEModel: "readonly",
        document: "readonly",
        window: "readonly",
        URL: "readonly",
        localStorage: "readonly",
        File: "readonly",
        require: "readonly",
        process: "readonly",
        console: "readonly",
        __dirname: "readonly",
      },
    },
    rules: { "@typescript-eslint/no-require-imports": "off" },
  },
);
