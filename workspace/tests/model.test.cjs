const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
require("../js/model.js");
const yaml = require("../vendor/js-yaml.min.js");
const root = path.resolve(__dirname, "../../.agents/examples/content-system");
const files = new Map();
function read(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) read(full);
    else
      files.set(path.relative(root, full).split(path.sep).join("/"), {
        text: fs.readFileSync(full, "utf8"),
      });
  }
}
read(root);
const model = globalThis.ADEModel.project(files, yaml);
assert.equal(model.batches.length, 9);
assert.deepEqual(model.diagnostics, []);
assert.equal(
  globalThis.ADEModel.classify("changes/CHG-001-content-model/change.md"),
  "change",
);
assert.equal(
  globalThis.ADEModel.resolve("changes/a.md", "../../outside").path,
  null,
);
assert.equal(
  globalThis.ADEModel.resolve("changes/a.md", "https://example.com/"),
  null,
);
assert.equal(globalThis.ADEModel.resolve("changes/a.md", "/etc/passwd"), null);
assert.equal(
  globalThis.ADEModel.resolve("changes/a.md", "../docs/test.md#section").path,
  "docs/test.md",
);
files.set("changes/registry/batches.yaml", { text: "batches: [" });
assert.match(
  globalThis.ADEModel.project(files, yaml).diagnostics[0],
  /invalid YAML/,
);
assert.equal(
  globalThis.ADEModel.resolve("changes/a.md", "%2fetc/passwd"),
  null,
);
assert.equal(
  globalThis.ADEModel.resolve("changes/a.md", "%5c%5chost/file"),
  null,
);
assert.deepEqual(
  globalThis.ADEModel.headings(
    "# Hello\n## Same\n## Same\n```\n# Ignored\n```",
  ).map((h) => h.anchor),
  ["hello", "same", "same-1"],
);
const bad = new Map([
  [
    "changes/registry/batches.yaml",
    { text: "batches:\n - id: B1\n   inputs:\n    - path: ../../etc/passwd\n" },
  ],
]);
assert.match(
  globalThis.ADEModel.project(bad, yaml).diagnostics.join(" "),
  /unsafe reference/,
);
console.log("Workspace model checks passed.");
const types = {
  "changes/refinement/problems/p.md": "problem",
  "changes/refinement/requirements/r.md": "requirements",
  "docs/architecture/x.md": "architecture",
  "docs/design/x.md": "design",
  "docs/contracts/x.md": "contracts",
  "docs/flows/x.md": "docs",
  "changes/CHG-1/plan.md": "plan",
  "changes/CHG-1/specs/a.md": "spec",
  "changes/CHG-1/tickets/TKT-1.md": "ticket",
  "changes/CHG-1/change.md": "change",
};
for (const [p, t] of Object.entries(types))
  assert.equal(ADEModel.classify(p), t, p);
const fixture = new Map([
  [
    "changes/registry/batches.yaml",
    {
      text: `batches:
- id: B1
  agent: imaginary
  related_batches: [B99]
  inputs:
  - path: docs/example.md
    artifact: docs
    heading: First
    anchor: second
    revision: abc
  - path: docs/missing.md
  - path: docs/example.md
    heading: Absent
    anchor: absent
- id: B1
  agent: spec
`,
    },
  ],
  [
    "docs/example.md",
    {
      text: "# First\n## Second\n## Second\n\n[bad anchor](#absent)\n[reference][missing-ref]\n",
    },
  ],
]);
const diagnostic = ADEModel.project(fixture, yaml).diagnostics.join("\n");
for (const expected of [
  "unknown agent",
  "related batch not found",
  "heading and anchor disagree",
  "historical revision",
  "missing or unsafe reference",
  "heading not found",
  "anchor not found",
  "unresolved Markdown reference",
  "Duplicate batch ID",
])
  assert.match(diagnostic, new RegExp(expected));
assert.equal(
  ADEModel.resolve("docs/a.md", "#Second%20title").fragment,
  "Second%20title",
);
const aliases = ADEModel.parse('<a id="custom"></a>\n## My title');
assert.deepEqual(aliases.explicit, [{ anchor: "custom", heading: "my-title" }]);
console.log("Classification and reference diagnostics checks passed.");
const linked = new Map([
  [
    "changes/CHG-1/change.md",
    {
      text: "# Change\n\n## Context\n\n### Operational Dependencies\n\n[Prerequisite](../CHG-2/change.md#scope)\n\n### Artifact References\n\n[Related](../CHG-3/change.md)\n",
    },
  ],
  ["changes/CHG-2/change.md", { text: "# Scope\n" }],
  ["changes/CHG-3/change.md", { text: "# Related\n" }],
]);
const graph = ADEModel.project(linked, yaml);
assert.deepEqual(
  graph.dependencies.map((d) => d.target),
  ["changes/CHG-2/change.md"],
);
assert.equal(
  graph.references.get("changes/CHG-3/change.md")[0].source,
  "changes/CHG-1/change.md",
);
console.log("Explicit dependency and inverse-reference checks passed.");
