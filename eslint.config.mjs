import { isBuiltin } from "node:module";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { FlatCompat } from "@eslint/eslintrc";
import js from "@eslint/js";

const compat = new FlatCompat({
  baseDirectory: dirname(fileURLToPath(import.meta.url)),
});

export default [
  {
    ignores: [
      ".next/**",
      "out/**",
      ".checks/**",
      "public/**",
      "graphify-out/**",
    ],
  },
  ...compat.extends("next/core-web-vitals"),
  {
    files: ["src/**/*.js", "scripts/*.{js,mjs}", "tests/**/*.js"],
    rules: {
      "no-debugger": js.configs.recommended.rules["no-debugger"],
      "no-unreachable": "error",
      "no-dupe-keys": "error",
      "no-duplicate-imports": "error",
    },
    linterOptions: { reportUnusedDisableDirectives: "error" },
  },
  {
    files: ["src/**/*.js"],
    plugins: {
      site: {
        rules: {
          "browser-imports": {
            create(context) {
              const filename = context.filename.replaceAll("\\", "/");
              const browserModule =
                filename.includes("/src/components/") ||
                context.sourceCode.ast.body.some(
                  (node) => node.directive === "use client",
                );
              if (!browserModule) return {};

              function checkImport(source) {
                if (
                  source?.value &&
                  (isBuiltin(source.value) || source.value.startsWith("node:"))
                ) {
                  context.report({
                    node: source,
                    message:
                      "Read files and use Node APIs in a server component, then pass serializable props to the browser.",
                  });
                }
              }

              return {
                ImportDeclaration: (node) => checkImport(node.source),
                ExportNamedDeclaration: (node) => checkImport(node.source),
                ExportAllDeclaration: (node) => checkImport(node.source),
                ImportExpression: (node) => checkImport(node.source),
                "CallExpression[callee.name=require]": (node) =>
                  checkImport(node.arguments[0]),
              };
            },
          },
        },
      },
    },
    rules: { "site/browser-imports": "error" },
  },
];
