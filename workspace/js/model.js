/* Disposable projection of authorized repository files. */
(function (root) {
  "use strict";
  const parser = (
    root.markdownit ||
    (typeof require === "function" && require("../vendor/markdown-it.min.js"))
  )({ html: false, linkify: false });
  const ROLES = new Set([
    "investigation",
    "exploration",
    "handoff",
    "engineering",
    "spec",
    "execution",
    "validation",
  ]);
  const TYPES = new Set([
    "problem",
    "requirements",
    "architecture",
    "design",
    "contracts",
    "docs",
    "plan",
    "spec",
    "ticket",
    "change",
  ]);
  function normalize(path) {
    const parts = [];
    for (const part of path.replace(/\\/g, "/").split("/")) {
      if (!part || part === ".") continue;
      if (part === "..") {
        if (!parts.length) return null;
        parts.pop();
      } else parts.push(part);
    }
    return parts.join("/");
  }
  function resolve(from, link) {
    if (!link || /^(?:[a-z][a-z0-9+.-]*:|\/\/|\/)/i.test(link)) return null;
    const hash = link.indexOf("#");
    let path = hash < 0 ? link : link.slice(0, hash);
    try {
      path = decodeURIComponent(path);
    } catch {
      return null;
    }
    if (/^(?:[a-z][a-z0-9+.-]*:|[\\/])/i.test(path)) return null;
    const base = from.split("/");
    base.pop();
    return {
      path: path ? normalize(base.join("/") + "/" + path) : from,
      fragment: hash < 0 ? "" : link.slice(hash + 1),
    };
  }
  function slug(value) {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^\p{L}\p{N}_ -]/gu, "")
      .replace(/ /g, "-");
  }
  function parse(content) {
    const env = {},
      tokens = parser.parse(content, env),
      sections = [],
      links = [],
      counts = new Map();
    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i];
      if (token.type === "heading_open") {
        const inline = tokens[i + 1],
          title = (inline.children || [])
            .filter((t) => ["text", "code_inline", "image"].includes(t.type))
            .map((t) => t.content)
            .join("");
        const base = slug(title),
          n = counts.get(base) || 0;
        counts.set(base, n + 1);
        sections.push({
          title,
          anchor: n ? `${base}-${n}` : base,
          level: Number(token.tag.slice(1)),
          line: token.map?.[0] ?? 0,
        });
      }
      if (token.type === "inline")
        for (const child of token.children || []) {
          if (child.type === "link_open" || child.type === "image") {
            const href = child.attrGet(child.type === "image" ? "src" : "href");
            if (href) links.push({ href, line: token.map?.[0] ?? 0 });
          }
        }
    }
    // Explicit IDs are only used as anchors, never rendered as arbitrary HTML.
    const explicit = [
      ...content.matchAll(
        /<a\s+(?:[^>]*?\s)?(?:id|name)=["']([^"']+)["'][^>]*>\s*<\/a>/gi,
      ),
    ].map((m) => {
      const line = content.slice(0, m.index).split("\n").length - 1;
      return {
        anchor: m[1],
        heading: sections.find((h) => h.line >= line)?.anchor || null,
      };
    });
    return { sections, links, explicit, env };
  }
  function headings(content) {
    return parse(content).sections;
  }
  function classify(path, explicitType) {
    if (/\/evidence\//i.test("/" + path)) return "evidence";
    if (TYPES.has(explicitType)) return explicitType;
    if (!/\.md$/i.test(path)) return "file";
    if (/^changes\/CHG-[^/]+\/change\.md$/i.test(path)) return "change";
    if (/^docs\/architecture\//i.test(path)) return "architecture";
    if (/^docs\/design\//i.test(path)) return "design";
    if (/^docs\/contracts\//i.test(path)) return "contracts";
    if (/^docs\//i.test(path)) return "docs";
    if (/(^|\/)(?:problems?\/|problem\.md$|PRB-[^/]*\.md$)/i.test(path))
      return "problem";
    if (
      /(^|\/)(?:requirements?\/|requirements\.md$|REQ-[^/]*\.md$)/i.test(path)
    )
      return "requirements";
    if (/(^|\/)plan\.md$/i.test(path)) return "plan";
    if (/(^|\/)specs?\/|(^|\/)spec\.md$/i.test(path)) return "spec";
    if (/(^|\/)tickets?\/|(^|\/)TKT-[^/]*\.md$/i.test(path)) return "ticket";
    return "artifact";
  }
  function project(files, yaml) {
    const batches = [],
      diagnostics = [],
      references = new Map(),
      outgoing = new Map(),
      sections = new Map(),
      artifacts = new Map(),
      dependencies = [],
      needs = new Set(),
      changes = new Map(),
      evidence = [],
      runs = new Map();
    function issue(message) {
      diagnostics.push(message);
    }
    function index(ref) {
      if (!references.has(ref.path)) references.set(ref.path, []);
      references.get(ref.path).push(ref);
      if (!outgoing.has(ref.source)) outgoing.set(ref.source, []);
      outgoing.get(ref.source).push(ref);
    }
    for (const [path, file] of files)
      if (/\.md$/i.test(path) && typeof file.text === "string")
        sections.set(path, parse(file.text));
    function check(ref, label) {
      if (
        !ref.path ||
        normalize(ref.path) !== ref.path ||
        !files.has(ref.path)
      ) {
        issue(
          `${label}: missing or unsafe reference ${ref.path || "(outside repository)"}`,
        );
        return;
      }
      const doc = sections.get(ref.path);
      if (
        doc &&
        ref.heading &&
        !doc.sections.some((h) => h.title === ref.heading)
      )
        issue(`${label}: heading not found in ${ref.path}: ${ref.heading}`);
      if (doc && ref.anchor) {
        let anchor;
        try {
          anchor = decodeURIComponent(ref.anchor);
        } catch {
          issue(`${label}: invalid encoded anchor ${ref.anchor}`);
          return;
        }
        const alias = doc.explicit.find((a) => a.anchor === anchor);
        const hit = doc.sections.find(
          (h) => h.anchor === (alias?.heading || anchor),
        );
        if (!hit && !alias)
          issue(`${label}: anchor not found in ${ref.path}: ${ref.anchor}`);
        else if (hit && ref.heading && hit.title !== ref.heading)
          issue(
            `${label}: heading and anchor disagree in ${ref.path}: ${ref.heading} / ${ref.anchor}`,
          );
      }
      if (ref.revision)
        issue(
          `${label}: historical revision ${ref.revision} is not available in this working-tree projection`,
        );
    }
    for (const [path, doc] of sections) {
      for (const link of doc.links) {
        const target = resolve(path, link.href);
        if (!target) continue;
        const ref = {
          path: target.path,
          anchor: target.fragment,
          source: path,
          kind: "link",
          line: link.line,
        };
        index(ref);
        if (/^(changes|docs)\//.test(path))
          check(ref, `${path}:${link.line + 1}`);
      }
      // Markdown-it leaves unresolved full reference links as plain text.
      const text = files.get(path).text.replace(/^\s{0,3}\[[^\]]+\]:.*$/gm, "");
      for (const m of text.matchAll(/(?<!!)\[([^\]\n]+)\]\[([^\]\n]*)\]/g)) {
        const key = (m[2] || m[1]).trim().replace(/\s+/g, " ").toUpperCase();
        if (!doc.env.references?.[key])
          issue(`${path}: unresolved Markdown reference [${m[2] || m[1]}]`);
      }
    }
    const registryDocs = [];
    for (const [path, file] of files) {
      if (!/^changes\/registry\/[^/]+\.ya?ml$/i.test(path)) continue;
      let doc;
      try {
        doc = yaml.load(file.text);
      } catch (error) {
        issue(`${path}: invalid YAML: ${error.message}`);
        continue;
      }
      if (!doc || !Array.isArray(doc.batches)) {
        issue(`${path}: batches must be a sequence`);
        continue;
      }
      registryDocs.push(path);
      for (const batch of doc.batches) {
        if (
          !batch ||
          typeof batch !== "object" ||
          Array.isArray(batch) ||
          !batch.id
        ) {
          issue(`${path}: batch without an ID`);
          continue;
        }
        const b = { ...batch, registry: path };
        batches.push(b);
        if (!ROLES.has(batch.agent))
          issue(`${batch.id}: unknown agent ${batch.agent || "(missing)"}`);
        if (batch.run) {
          if (!runs.has(batch.run)) runs.set(batch.run, []);
          runs.get(batch.run).push(b);
        }
        for (const key of ["inputs", "outputs"])
          if (batch[key] != null && !Array.isArray(batch[key]))
            issue(`${batch.id}: ${key} must be a sequence`);
        const scoped =
          batch.scope && typeof batch.scope === "object"
            ? [
                ...(Array.isArray(batch.scope.needs) ? batch.scope.needs : []),
                ...(Array.isArray(batch.scope.changes)
                  ? batch.scope.changes
                  : []),
              ]
            : [];
        for (const need of Array.isArray(batch.scope?.needs)
          ? batch.scope.needs
          : []) {
          const id = typeof need === "string" ? need : need?.id;
          if (id) needs.add(id);
        }
        for (const [kind, refs] of [
          ["scope", scoped],
          ["input", batch.inputs || []],
          ["output", batch.outputs || []],
        ])
          for (const ref of Array.isArray(refs) ? refs : []) {
            if (typeof ref === "string") continue;
            if (!ref || typeof ref.path !== "string") {
              issue(`${batch.id}: invalid artifact reference`);
              continue;
            }
            const r = { ...ref, source: path, batch: batch.id, kind };
            index(r);
            check(r, batch.id);
            if (TYPES.has(ref.artifact) && files.has(ref.path)) {
              const known = artifacts.get(ref.path);
              if (!known) artifacts.set(ref.path, ref.artifact);
              else if (known !== ref.artifact)
                issue(
                  `${batch.id}: conflicting artifact types for ${ref.path}`,
                );
            }
          }
      }
    }
    const ids = new Set();
    for (const b of batches) {
      if (ids.has(b.id)) issue(`Duplicate batch ID: ${b.id}`);
      ids.add(b.id);
    }
    for (const b of batches)
      for (const related of Array.isArray(b.related_batches)
        ? b.related_batches
        : []) {
        const id = typeof related === "string" ? related : related?.id;
        const registry =
          typeof related === "object" && related?.registry
            ? related.registry
            : b.registry;
        if (
          !id ||
          !batches.some(
            (other) => other.id === id && other.registry === registry,
          )
        )
          issue(
            `${b.id}: related batch not found: ${registry} / ${id || "(missing)"}`,
          );
      }
    for (const path of files.keys()) {
      const type = classify(path, artifacts.get(path));
      if (/\.md$/i.test(path)) artifacts.set(path, type);
      if (type === "change") {
        const doc = sections.get(path);
        const dependencyHeading = doc?.sections.find((s) =>
          /^operational dependencies$/i.test(s.title),
        );
        if (dependencyHeading) {
          const next = doc.sections.find(
            (s) =>
              s.line > dependencyHeading.line &&
              s.level <= dependencyHeading.level,
          );
          for (const ref of outgoing.get(path) || [])
            if (
              ref.line > dependencyHeading.line &&
              (!next || ref.line < next.line)
            )
              dependencies.push({
                source: path,
                target: ref.path,
                anchor: ref.anchor,
              });
        }
        changes.set(path, {
          path,
          dependencies: dependencies.filter((d) => d.source === path),
        });
      }
      if (type === "evidence")
        evidence.push({
          path,
          change:
            [...files.keys()].find(
              (p) =>
                classify(p) === "change" &&
                path.startsWith(p.slice(0, p.lastIndexOf("/") + 1)),
            ) || null,
        });
    }
    return {
      files,
      batches,
      runs,
      needs,
      changes,
      artifacts,
      sections,
      references,
      outgoing,
      dependencies,
      evidence,
      diagnostics,
      registryDocs,
    };
  }
  root.ADEModel = {
    normalize,
    resolve,
    classify,
    slug,
    headings,
    parse,
    project,
  };
})(globalThis);
