import js from "@eslint/js";
import ts from "typescript-eslint";
import globals from "globals";
export default [
  {
    files: ["**/*.{js,mjs}"],
    ...js.configs.recommended,
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
  },
  ...ts.configs.recommended.map((c) => ({ ...c, files: ["**/*.{ts,tsx}"] })),
  {
    files: ["**/*.{ts,tsx}"],
    rules: { "no-empty": ["error", { allowEmptyCatch: true }] },
  },
];
