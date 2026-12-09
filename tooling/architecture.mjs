import process from "node:process";
import console from "node:console";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { cruise } from "dependency-cruiser";

function unitOf(path) {
  const local = /^(apps\/[^/]+)\/src\/(modules|packages)\/([^/]+)(?:\/|$)/.exec(
    path,
  );
  if (local) {
    const [, app, kind, entry] = local;
    return { id: `${app}/src/${kind}/${entry}`, kind, app };
  }
  const top = /^(apps|modules|packages)\/(@[^/]+\/[^/]+|[^/]+)(?:\/|$)/.exec(
    path,
  );
  if (!top) return;
  const [, kind, entry] = top;
  return {
    id: `${kind}/${entry}`,
    kind,
    app: kind === "apps" ? `${kind}/${entry}` : undefined,
  };
}

function exportTargets(value) {
  if (typeof value === "string") return [value];
  return Object.values(value ?? {}).flatMap(exportTargets);
}

function isPublic(unit, file) {
  if (unit.id === file) return true; // Uma unidade pode ser um arquivo.
  const entry = file.slice(unit.id.length + 1);
  const manifest = join(unit.id, "package.json");
  if (!existsSync(manifest)) return /^index\.[cm]?[jt]sx?$/.test(entry);

  const { exports: entries } = JSON.parse(readFileSync(manifest, "utf8"));
  return exportTargets(entries).some(
    (target) =>
      target.startsWith("./") &&
      new RegExp(
        `^${target.slice(2).split("*").map(RegExp.escape).join(".*")}$`,
      ).test(entry),
  );
}

function findCycles(graph) {
  const active = new Set();
  const visited = new Set();
  const cycles = [];
  function visit(unit) {
    if (active.has(unit)) {
      const path = [...active];
      cycles.push([...path.slice(path.indexOf(unit)), unit].join(" → "));
      return;
    }
    if (visited.has(unit)) return;

    active.add(unit);
    for (const dependency of graph.get(unit) ?? []) visit(dependency);
    active.delete(unit);
    visited.add(unit);
  }
  for (const unit of graph.keys()) visit(unit);
  return cycles;
}

const generatedPaths =
  "(^|/)(dist|\\.turbo|storybook-static|test-results|playwright-report)/";
// O playground e o catálogo são consumidores de demonstração do Package.
const deckjamDemo = new RegExp(
  "^packages/@deckjam/ui/(?:" +
    [
      "\\.storybook/",
      "tests/",
      "(?:vite|playwright)\\.config\\.ts$",
      "eslint\\.config\\.js$",
      "src/(?:app\\.tsx$|main\\.tsx$|components/catalog/|features/)",
      ".*\\.stories\\.[jt]sx?$",
    ].join("|") +
    ")",
);

export async function checkArchitecture(roots) {
  const violations = new Set();
  const graph = new Map();

  for (const root of roots) {
    const tsConfig = join(root, "tsconfig.json");
    const { output } = await cruise([root], {
      outputType: "json",
      tsPreCompilationDeps: true,
      ...(existsSync(tsConfig) ? { tsConfig: { fileName: tsConfig } } : {}),
      doNotFollow: { path: "(^|/)node_modules/" },
      exclude: { path: [generatedPaths, ":Zone.Identifier$"] },
      enhancedResolveOptions: {
        exportsFields: ["exports"],
        conditionNames: ["import", "browser", "default", "types"],
      },
    });

    for (const { source, dependencies } of JSON.parse(output).modules) {
      const from = unitOf(source);
      if (!from || deckjamDemo.test(source)) continue;
      for (const dependency of dependencies) {
        const { resolved, module: request, couldNotResolve } = dependency;
        if (couldNotResolve) {
          violations.add(`resolução: ${source} → ${request}`);
          continue;
        }
        const to = unitOf(resolved);
        if (!to || from.id === to.id) continue;

        const edge = `${source} → ${resolved}`;
        if (
          to.kind === "apps" ||
          (from.kind === "packages" && to.kind === "modules")
        ) {
          violations.add(`direção: ${edge}`);
        }
        if (to.app && to.app !== from.app) violations.add(`alcance: ${edge}`);
        if (!isPublic(to, resolved))
          violations.add(`superfície pública: ${edge}`);

        if (!graph.has(from.id)) graph.set(from.id, new Set());
        graph.get(from.id).add(to.id);
      }
    }
  }

  for (const cycle of findCycles(graph)) violations.add(`ciclo: ${cycle}`);
  return [...violations];
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const roots = ["apps", "modules", "packages"]
    .filter((kind) => existsSync(kind))
    .flatMap((kind) =>
      readdirSync(kind, { withFileTypes: true }).flatMap((entry) => {
        const path = `${kind}/${entry.name}`;
        return entry.isDirectory() && entry.name.startsWith("@")
          ? readdirSync(path, { withFileTypes: true })
              .filter((child) => child.isDirectory())
              .map((child) => `${path}/${child.name}`)
          : [path];
      }),
    );
  const violations = await checkArchitecture(roots);
  if (violations.length) {
    console.error(violations.join("\n"));
    process.exitCode = 1;
  } else {
    console.log("Grafo arquitetural verificado.");
  }
}
