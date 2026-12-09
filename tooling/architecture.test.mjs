import process from "node:process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, beforeEach, expect, test } from "vitest";
import { checkArchitecture } from "./architecture.mjs";

let example;
let originalDirectory;

function file(path, source) {
  const slash = path.lastIndexOf("/");
  if (slash !== -1)
    mkdirSync(join(example, path.slice(0, slash)), { recursive: true });
  writeFileSync(join(example, path), source);
}

beforeEach(() => {
  originalDirectory = process.cwd();
  example = mkdtempSync(join(originalDirectory, "tooling", ".architecture-"));
  process.chdir(example);
});

afterEach(() => {
  process.chdir(originalDirectory);
  rmSync(example, { recursive: true, force: true });
});

test("aceita superfícies públicas locais e empacotadas", async () => {
  file("apps/web/src/app/index.ts", 'import "../modules/local";');
  file(
    "apps/web/src/modules/local/index.ts",
    'import "../../../../../packages/@acme/shared/src/tool";',
  );
  file(
    "packages/@acme/shared/package.json",
    JSON.stringify({ exports: { ".": "./src/tool.ts" } }),
  );
  file("packages/@acme/shared/src/tool.ts", "export const tool = 1;");
  file("packages/@acme/shared/src/private.ts", "export const secret = 1;");
  file("packages/@acme/peer/index.ts", 'import "../shared/src/private";');
  await expect(
    checkArchitecture(["apps/web", "packages/@acme/shared"]),
  ).resolves.toEqual([]);
  await expect(checkArchitecture(["packages/@acme/peer"])).resolves.toEqual([
    "superfície pública: packages/@acme/peer/index.ts → packages/@acme/shared/src/private.ts",
  ]);
});

test("detecta direção, alcance e acesso privado por alias de tipo", async () => {
  file(
    "apps/web/tsconfig.json",
    JSON.stringify({
      compilerOptions: {
        paths: { "@internal": ["./src/modules/local/internal.ts"] },
      },
    }),
  );
  file(
    "apps/web/src/app/index.ts",
    'import type { Internal } from "@internal"; export type Value = Internal;',
  );
  file(
    "apps/web/src/modules/local/internal.ts",
    "export type Internal = string;",
  );
  file(
    "packages/shared/index.ts",
    'import "../../apps/web/src/modules/local/internal"; import "../../modules/global";',
  );
  file("modules/global/index.ts", "export const value = 1;");
  const violations = await checkArchitecture([
    "apps/web",
    "packages/shared",
    "modules/global",
  ]);
  expect(violations).toEqual(
    expect.arrayContaining([
      "superfície pública: apps/web/src/app/index.ts → apps/web/src/modules/local/internal.ts",
      "alcance: packages/shared/index.ts → apps/web/src/modules/local/internal.ts",
      "direção: packages/shared/index.ts → modules/global/index.ts",
    ]),
  );
});

test("detecta ciclos entre unidades mesmo quando os arquivos não formam um ciclo", async () => {
  file("modules/first/index.ts", 'import "../second";');
  file("modules/first/internal.ts", "export const value = 1;");
  file("modules/second/index.ts", 'import "../first/internal";');
  const violations = await checkArchitecture([
    "modules/first",
    "modules/second",
  ]);
  expect(violations).toContain(
    "ciclo: modules/first → modules/second → modules/first",
  );
});
