(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const md = window.markdownit({
    html: false,
    linkify: false,
    typographer: false,
  });
  // Repository content cannot load external images or navigate outside the projection.
  md.renderer.rules.image = (tokens, i) =>
    md.utils.escapeHtml(tokens[i].content || "[image]");
  md.renderer.rules.link_open = (tokens, i) =>
    `<a href="#" data-link="${md.utils.escapeHtml(tokens[i].attrGet("href") || "")}">`;
  const state = {
    model: null,
    view: "topology",
    selected: null,
    selectedChange: null,
    source: "",
    directoryHandle: null,
  };
  const semantic = {
    problem: [
      "findings",
      "questions",
      "hypotheses",
      "alternatives",
      "uncertainty",
    ],
    requirements: [
      "intent",
      "requirements",
      "constraints",
      "acceptance",
      "decisions",
    ],
    architecture: ["boundaries", "modules", "dependencies", "structure"],
    design: ["mechanisms", "decisions", "trade-offs"],
    contracts: ["interfaces", "schema", "guarantees", "invariants"],
    docs: ["concepts", "flows", "references"],
    plan: ["strategy", "properties", "risks", "decisions"],
    spec: ["scope", "mechanisms", "constraints", "tickets"],
    ticket: ["scope", "dependencies", "results", "blockers"],
    change: [
      "identity",
      "context",
      "transformation record",
      "evidence",
      "closure",
    ],
  };
  const titles = {
    topology: "Run topology",
    batches: "Batch explorer",
    changes: "Change workspace",
    artifacts: "Artifact explorer",
    evidence: "Evidence gallery",
    diagnostics: "Diagnostics",
  };
  function text(tag, value, cls) {
    const node = document.createElement(tag);
    node.textContent = value;
    if (cls) node.className = cls;
    return node;
  }
  function contextBatches(path) {
    const file = state.model?.files.get(path);
    if (!file || typeof file.text !== "string") return [];
    const lineage =
      file.text.match(
        /^### Contextual Lineage\s*$([\s\S]*?)(?=^#{1,3}\s|$(?![\s\S]))/im,
      )?.[1] || "";
    return state.model.batches.flatMap((batch) => {
      const line = lineage.split("\n").find((row) => row.includes(batch.id));
      const inScope =
        Array.isArray(batch.scope?.changes) &&
        batch.scope.changes.some((change) => change?.path === path);
      if (!line && !inScope) return [];
      const relation =
        line?.match(/\b(co-refined|inherited|related)\b/i)?.[1] ||
        (inScope ? "recorded scope" : "lineage");
      return [{ batch, relation }];
    });
  }
  function showFile(path) {
    const file = state.model.files.get(path);
    if (!file) return;
    state.source = path;
    state.selected = path;
    const type = state.model.artifacts.get(path) || ADEModel.classify(path);
    if (type === "change") {
      state.selectedChange = path;
      $("context").textContent = `Selected Change: ${path}`;
    }
    $("detail").replaceChildren(
      text("p", `${type.toUpperCase()} · ${path}`, "eyebrow"),
    );
    if (state.selectedChange && type !== "change")
      $("detail").append(
        text("p", `Context: ${state.selectedChange}`, "context-note"),
      );
    if (/\.md$/i.test(path)) {
      const body = document.createElement("div");
      body.innerHTML = md.render(file.text);
      const used = new Map();
      for (const heading of body.querySelectorAll("h1,h2,h3,h4,h5,h6")) {
        const base = ADEModel.slug(heading.textContent);
        const count = used.get(base) || 0;
        used.set(base, count + 1);
        heading.id = count ? `${base}-${count}` : base;
      }
      $("detail").append(body);
      const priorities = semantic[type] || [];
      const topSections = Array.from(body.children).filter(
        (node) => node.tagName === "H2",
      );
      for (const heading of topSections) {
        if (
          !priorities.some((word) =>
            heading.textContent.toLowerCase().includes(word),
          )
        )
          continue;
        const card = document.createElement("section");
        card.className = `semantic-card type-${type}`;
        heading.before(card);
        let current = heading;
        while (
          current &&
          (current === heading || !/^H[12]$/.test(current.tagName))
        ) {
          const next = current.nextElementSibling;
          card.append(current);
          current = next;
        }
      }
      const nodes = Array.from(body.querySelectorAll("h2,h3"));
      const known = nodes.filter((h) =>
        priorities.some((word) => h.textContent.toLowerCase().includes(word)),
      );
      if (known.length) {
        const nav = document.createElement("nav");
        nav.className = "section-nav";
        nav.setAttribute("aria-label", `${type} sections`);
        for (const section of known) {
          const button = text("button", section.textContent);
          button.addEventListener("click", () => section.scrollIntoView());
          nav.append(button);
        }
        $("detail").insertBefore(nav, body);
      }
    } else if (/\.(png|jpe?g|gif|webp)$/i.test(path)) {
      const img = document.createElement("img");
      const url = URL.createObjectURL(file.file);
      img.onload = () => URL.revokeObjectURL(url);
      img.onerror = () => URL.revokeObjectURL(url);
      img.src = url;
      img.alt = path;
      $("detail").append(img);
    } else if (/\.(mp4|webm|ogg)$/i.test(path)) {
      const video = document.createElement("video");
      video.controls = true;
      video.src = URL.createObjectURL(file.file);
      video.addEventListener("emptied", () => URL.revokeObjectURL(video.src), {
        once: true,
      });
      $("detail").append(video);
    } else if (file.text !== undefined)
      $("detail").append(text("pre", file.text));
    else $("detail").append(text("p", "This file type is not previewed."));
    const refs = state.model.references.get(path) || [];
    if (refs.length) {
      $("detail").append(text("h3", "Referenced by"));
      for (const ref of refs) {
        const button = text(
          "button",
          `${ref.batch || ref.source} · ${ref.kind}${ref.heading ? " · " + ref.heading : ""}`,
          "reference",
        );
        button.addEventListener("click", () =>
          ref.batch
            ? showBatch(
                state.model.batches.find(
                  (b) => b.id === ref.batch && b.registry === ref.source,
                ),
              )
            : openReference(
                {
                  path: ref.source,
                  anchor: (state.model.sections.get(ref.source)?.sections || [])
                    .filter((h) => h.line <= ref.line)
                    .at(-1)?.anchor,
                },
                ref.source,
              ),
        );
        $("detail").append(button);
      }
    }
    if (type === "change") {
      const links = (state.model.outgoing.get(path) || []).filter(
        (r) =>
          r.kind === "link" && r.path !== path && state.model.files.has(r.path),
      );
      if (links.length) {
        $("detail").append(
          text("h3", "Contextual artifact and evidence references"),
        );
        for (const ref of links) {
          const button = text(
            "button",
            `${ref.path}${ref.anchor ? "#" + ref.anchor : ""}`,
            "reference",
          );
          button.addEventListener("click", () => openReference(ref, path));
          $("detail").append(button);
        }
      }
      const associated = contextBatches(path);
      if (associated.length) {
        $("detail").append(text("h3", "Recorded lineage and scope"));
        for (const { batch, relation } of associated) {
          const button = text(
            "button",
            `${batch.id} · ${batch.agent || "unspecified"} · ${relation}`,
            "reference",
          );
          button.addEventListener("click", () => showBatch(batch));
          $("detail").append(button);
        }
      }

      const deps = state.model.dependencies.filter((d) => d.source === path);
      if (deps.length) {
        $("detail").append(text("h3", "Explicit dependency references"));
        for (const dep of deps) {
          const button = text("button", dep.target, "reference");
          button.addEventListener("click", () =>
            openReference({ path: dep.target, anchor: dep.anchor }, path),
          );
          $("detail").append(button);
        }
      }
    }
  }
  function showBatch(batch) {
    state.selected = batch.id;
    state.source = batch.registry;
    const detail = $("detail");
    detail.replaceChildren(
      text("p", batch.registry, "eyebrow"),
      text("h2", batch.id),
    );
    detail.append(
      text(
        "p",
        `Responsibility: ${batch.agent || "not specified"} · Run: ${batch.run || "not specified"}`,
      ),
    );
    for (const key of ["scope", "inputs", "outputs", "related_batches"]) {
      if (batch[key] == null) continue;
      detail.append(
        text("h3", key.replace("_", " ")),
        text("pre", window.jsyaml.dump(batch[key], { noRefs: true })),
      );
      const refs =
        key === "scope" && batch.scope
          ? [
              ...(Array.isArray(batch.scope.needs) ? batch.scope.needs : []),
              ...(Array.isArray(batch.scope.changes)
                ? batch.scope.changes
                : []),
            ]
          : Array.isArray(batch[key])
            ? batch[key]
            : [];
      for (const ref of refs)
        if (ref && ref.path && state.model.files.has(ref.path)) {
          const button = text(
            "button",
            `Open ${ref.path}${ref.heading ? " · " + ref.heading : ""}`,
            "item",
          );
          button.addEventListener("click", () =>
            openReference(ref, batch.registry),
          );
          detail.append(button);
        }
      if (key === "related_batches" && Array.isArray(batch.related_batches))
        for (const relation of batch.related_batches) {
          const id = typeof relation === "string" ? relation : relation?.id;
          const registry =
            typeof relation === "object" && relation?.registry
              ? relation.registry
              : batch.registry;
          const related = state.model.batches.find(
            (b) => b.id === id && b.registry === registry,
          );
          if (related) {
            const button = text(
              "button",
              `Related ${id}${relation?.relation ? " · " + relation.relation : ""}`,
              "reference",
            );
            button.addEventListener("click", () => showBatch(related));
            detail.append(button);
          }
        }
    }
  }
  function openReference(ref, source, allowCurrent = false) {
    const path = ref.path;
    if (!path || !state.model.files.has(path)) {
      $("status").textContent =
        `Reference unavailable: ${path || "unsafe path"}`;
      return;
    }
    if (ref.revision && !allowCurrent) {
      $("detail").replaceChildren(
        text("h2", "Historical revision unavailable"),
        text(
          "p",
          `${path} at ${ref.revision} cannot be recovered from this local snapshot. Source: ${source || "unknown"}.`,
        ),
      );
      const current = text(
        "button",
        "Open current version instead",
        "reference",
      );
      current.addEventListener("click", () => openReference(ref, source, true));
      $("detail").append(current);
      return;
    }
    showFile(path);
    if (allowCurrent && ref.revision)
      $("status").textContent =
        `Showing current ${path}, not historical revision ${ref.revision}.`;
    let anchor = ref.anchor || "";
    try {
      anchor = decodeURIComponent(anchor);
    } catch {
      $("status").textContent = "Invalid reference fragment.";
      return;
    }
    const headings = [...$("detail").querySelectorAll("h1,h2,h3,h4,h5,h6")];
    const explicit = state.model.sections
      .get(path)
      ?.explicit.find((a) => a.anchor === anchor);
    let target = anchor
      ? headings.find((h) => h.id === (explicit?.heading || anchor))
      : null;
    if (!anchor && ref.heading)
      target = headings.find((h) => h.textContent.trim() === ref.heading);
    if (target) target.scrollIntoView();
    else if (anchor || ref.heading)
      $("status").textContent =
        `Section unavailable in ${path}: ${ref.heading || "#" + anchor}`;
  }
  function item(label, subtitle, callback) {
    const button = text("button", label, "item");
    if (subtitle) button.append(text("small", subtitle));
    button.addEventListener("click", callback);
    $("list").append(button);
  }
  function render() {
    $("title").textContent = titles[state.view];
    $("context").textContent = state.selectedChange
      ? `Selected Change: ${state.selectedChange}`
      : "No Change selected";
    for (const button of $("tabs").querySelectorAll("button"))
      button.classList.toggle("active", button.dataset.view === state.view);
    $("list").replaceChildren();
    $("detail").replaceChildren();
    if (!state.model) {
      $("detail").append(
        text("p", "Open a repository to begin. Files stay in this browser."),
      );
      return;
    }
    const q = $("search").value.toLowerCase();
    const matches = (x) =>
      String(x || "")
        .toLowerCase()
        .includes(q);
    const model = state.model;
    if (state.view === "topology") {
      item(
        "Cognitive topology",
        "Seven possible responsibilities and recorded participation",
        () => {
          $("detail").replaceChildren(
            text("h2", "Cognitive topology"),
            text(
              "p",
              "Possible responsibilities are not mandatory stages. Counts describe records, not currently running agents.",
            ),
          );
          for (const role of [
            "investigation",
            "exploration",
            "handoff",
            "engineering",
            "spec",
            "execution",
            "validation",
          ])
            $("detail").append(
              text(
                "p",
                `${role}: ${model.batches.filter((b) => b.agent === role).length} recorded batches`,
              ),
            );
        },
      );
      if (state.selectedChange)
        item("Selected Change dependencies", state.selectedChange, () => {
          $("detail").replaceChildren(
            text("h2", "Explicit dependencies"),
            text(
              "p",
              "Only references in the Operational Dependencies section are shown.",
            ),
          );
          for (const d of model.dependencies.filter(
            (d) => d.source === state.selectedChange,
          )) {
            const button = text("button", d.target, "reference");
            button.addEventListener("click", () =>
              openReference({ path: d.target, anchor: d.anchor }, d.source),
            );
            $("detail").append(button);
          }
        });
      const runs = model.runs;
      const unassigned = model.batches.filter((b) => !b.run);
      if (unassigned.length)
        item(
          "Batches without a recorded Run",
          `${unassigned.length} individual records`,
          () => {
            $("detail").replaceChildren(
              text("h2", "Batches without a recorded Run"),
            );
            for (const b of unassigned) {
              const button = text(
                "button",
                `${b.id} · ${b.agent}`,
                "reference",
              );
              button.addEventListener("click", () => showBatch(b));
              $("detail").append(button);
            }
          },
        );
      for (const [run, batches] of runs)
        if (matches(run) || batches.some((b) => matches(b.id)))
          item(run, `${batches.length} recorded batches`, () => {
            const detail = $("detail");
            detail.replaceChildren(
              text("p", "RECORDED PROCESSING · REGISTRY ORDER", "eyebrow"),
              text("h2", run),
              text(
                "p",
                "Rows represent recorded processing; membership represents provenance, not a dependency or an execution sequence.",
              ),
            );
            const needs = [
              ...new Set(
                batches.flatMap((b) =>
                  (Array.isArray(b.scope?.needs) ? b.scope.needs : [])
                    .map((n) => (typeof n === "string" ? n : n?.id))
                    .filter(Boolean),
                ),
              ),
            ];
            const graph = document.createElement("div");
            graph.className = "topology";
            graph.setAttribute("role", "table");
            graph.setAttribute("aria-label", "Batch and need membership");
            const heading = document.createElement("div");
            heading.className = "topology-row topology-head";
            heading.setAttribute("role", "row");
            heading.style.setProperty("--columns", needs.length);
            const first = text("span", "Batch / responsibility");
            first.setAttribute("role", "columnheader");
            heading.append(first);
            for (const n of needs) {
              const col = text("span", n);
              col.setAttribute("role", "columnheader");
              heading.append(col);
            }
            graph.append(heading);
            for (const b of batches) {
              const row = document.createElement("div");
              row.className = "topology-row";
              row.setAttribute("role", "row");
              row.style.setProperty("--columns", needs.length);
              const button = text(
                "button",
                `${b.id} · ${b.agent || "unspecified"}`,
                "topology-batch",
              );
              button.addEventListener("click", () => showBatch(b));
              const rowHeader = document.createElement("div");
              rowHeader.setAttribute("role", "rowheader");
              rowHeader.append(button);
              row.append(rowHeader);
              const members = (
                Array.isArray(b.scope?.needs) ? b.scope.needs : []
              ).map((n) => (typeof n === "string" ? n : n?.id));
              for (const n of needs) {
                const cell = text(
                  "span",
                  members.includes(n) ? "●" : "—",
                  members.includes(n) ? "member" : "empty",
                );
                cell.setAttribute("role", "cell");
                cell.setAttribute(
                  "aria-label",
                  `${n}: ${members.includes(n) ? "in scope" : "not in scope"}`,
                );
                row.append(cell);
              }
              graph.append(row);
            }
            detail.append(graph);
          });
    } else if (state.view === "batches") {
      const context = state.selectedChange
        ? contextBatches(state.selectedChange)
        : [];
      for (const b of model.batches)
        if (matches(`${b.id} ${b.agent} ${b.run}`)) {
          const association = context.find((x) => x.batch === b);
          item(
            b.id,
            `${b.agent || "unspecified"} · ${b.run || "no run"}${association ? " · selected Change: " + association.relation : ""}`,
            () => showBatch(b),
          );
        }
    } else if (state.view === "diagnostics") {
      const problems = model.diagnostics.filter(matches);
      problems.forEach((problem, i) =>
        item(`Diagnostic ${i + 1}`, problem, () =>
          $("detail").replaceChildren(
            text("h2", "Diagnostic"),
            text("p", problem),
          ),
        ),
      );
      $("detail").append(
        text(
          "p",
          problems.length
            ? "Select a diagnostic. Checks cover registry parsing and referenced paths; they do not judge semantic consistency."
            : "No diagnostics found by the available checks. This is not a validation of the repository.",
        ),
      );
    } else if (state.view === "evidence") {
      for (const [path, file] of model.files) {
        if (ADEModel.classify(path) === "evidence" && matches(path))
          item(path.split("/").pop(), path, () => showFile(path));
        if (
          ADEModel.classify(path) === "change" &&
          typeof file.text === "string" &&
          ADEModel.headings(file.text).some(
            (h) => h.title.toLowerCase() === "evidence",
          ) &&
          matches(path)
        )
          item("Evidence record", path, () => {
            showFile(path);
            const h = Array.from($("detail").querySelectorAll("[id]")).find(
              (node) => node.id === "evidence",
            );
            if (h) h.scrollIntoView();
          });
      }
    } else {
      for (const [path, type] of model.artifacts) {
        const file = model.files.get(path);
        if (
          (state.view === "changes" ? type === "change" : type !== "change") &&
          matches(`${path} ${type} ${file.text || ""}`)
        )
          item(path.split("/").pop(), `${type} · ${path}`, () =>
            openReference({ path }, path),
          );
      }
    }
    if (!$("list").children.length)
      $("list").append(text("p", "No matching items.", "item"));
    if (!$("detail").children.length)
      $("detail").append(text("p", "Select an item to inspect it."));
  }
  const preference = $("display");
  try {
    preference.value =
      localStorage.getItem("ade.workspace.display") || "comfortable";
  } catch {
    // Storage may be unavailable; retain the default display preference.
  }
  function applyPreference() {
    document.body.classList.toggle("compact", preference.value === "compact");
    document.body.classList.toggle("dark", preference.value === "dark");
    try {
      localStorage.setItem("ade.workspace.display", preference.value);
    } catch {
      // The current display still works when the preference cannot persist.
    }
  }
  preference.addEventListener("change", applyPreference);
  applyPreference();
  $("tabs").addEventListener("click", (event) => {
    const view = event.target.dataset.view;
    if (view) {
      state.view = view;
      render();
    }
  });
  $("search").addEventListener("input", render);
  $("refresh").addEventListener("click", async () => {
    if (state.directoryHandle) await readHandle(state.directoryHandle, true);
    else $("files").click();
  });
  $("detail").addEventListener("click", (event) => {
    const link = event.target.closest("a[data-link]");
    if (!link) return;
    event.preventDefault();
    const target = ADEModel.resolve(state.source, link.dataset.link);
    if (target && target.path && state.model.files.has(target.path))
      openReference(
        { path: target.path, anchor: target.fragment },
        state.source,
      );
    else
      $("status").textContent =
        "This link is external, unsafe, or unavailable in the selected directory.";
  });
  function safePath(path) {
    return (
      path &&
      !path
        .split("/")
        .some(
          (part) =>
            part.startsWith(".") ||
            /^(node_modules|vendor|dist|build|coverage|__pycache__|id_rsa|id_ed25519|credentials(?:\..*)?|secrets?(?:\..*)?)$/i.test(
              part,
            ),
        ) &&
      !/(^|\/)(?:\.env(?:\.|$)|[^/]*\.(?:pem|key|p12|pfx))$/i.test(path)
    );
  }
  async function loadEntries(entries, root, refresh, directory) {
    $("status").textContent = "Reading authorized ADE files…";
    const candidates = new Map(entries.filter(([path]) => safePath(path)));
    const files = new Map();
    let skipped = 0;
    async function include(path) {
      if (!safePath(path) || files.has(path) || !candidates.has(path)) return;
      const file = candidates.get(path);
      if (file.size > 10 * 1024 * 1024) {
        skipped++;
        return;
      }
      try {
        files.set(path, {
          file,
          text: /\.(md|ya?ml|txt|json|log|csv)$/i.test(path)
            ? await file.text()
            : undefined,
        });
      } catch {
        skipped++;
      }
    }
    for (const [path] of candidates)
      if (!directory || /^(docs|changes)\//i.test(path)) await include(path);
    // Follow only explicit local references out of the initial ADE areas.
    let previous = -1;
    while (previous !== files.size) {
      previous = files.size;
      for (const [path, file] of [...files]) {
        if (/\.md$/i.test(path) && typeof file.text === "string")
          for (const link of ADEModel.parse(file.text).links) {
            const ref = ADEModel.resolve(path, link.href);
            if (ref?.path) await include(ref.path);
          }
        if (/^changes\/registry\/[^/]+\.ya?ml$/i.test(path) && file.text) {
          try {
            const doc = window.jsyaml.load(file.text);
            const visited = new WeakSet();
            const visit = async (value) => {
              if (!value || typeof value !== "object" || visited.has(value))
                return;
              visited.add(value);
              if (typeof value.path === "string") await include(value.path);
              for (const x of Object.values(value)) await visit(x);
            };
            await visit(doc);
          } catch {
            /* Projection reports malformed YAML. */
          }
        }
      }
    }
    const selected = refresh ? state.selected : null,
      selectedChange = refresh ? state.selectedChange : null;
    if (!refresh) {
      state.selected = null;
      state.source = "";
    }
    const previousFiles = state.model?.files;
    let created = 0,
      modified = 0,
      removed = 0;
    if (refresh && previousFiles) {
      for (const [path, file] of files) {
        const old = previousFiles.get(path);
        if (!old) created++;
        else if (
          old.file.size !== file.file.size ||
          old.file.lastModified !== file.file.lastModified
        )
          modified++;
      }
      for (const path of previousFiles.keys()) if (!files.has(path)) removed++;
    }
    state.model = ADEModel.project(files, window.jsyaml);
    $("project").textContent = root;
    $("summary").textContent =
      `${files.size} files · ${state.model.needs.size} needs · ${state.model.batches.length} batches · ${state.model.changes.size} Changes`;
    $("status").textContent =
      `Local snapshot ${refresh ? `updated: ${created} added, ${modified} changed, ${removed} removed` : "loaded"}.${directory ? "" : " Individual import does not preserve the directory hierarchy."}${skipped ? ` ${skipped} files unreadable or over 10 MB.` : ""} ${state.directoryHandle ? "Refresh reuses the authorized directory." : "Reselect the directory to refresh."}`;
    state.selectedChange =
      selectedChange && files.has(selectedChange) ? selectedChange : null;
    render();
    if (refresh && selected && files.has(selected)) showFile(selected);
    else if (refresh && selected) {
      const batch = state.model.batches.find((b) => b.id === selected);
      if (batch) showBatch(batch);
    }
  }
  async function readSelection(event) {
    const selection = Array.from(event.target.files);
    if (!selection.length) return;
    state.directoryHandle = null;
    const directory = Boolean(selection[0].webkitRelativePath),
      root = directory
        ? selection[0].webkitRelativePath.split("/")[0]
        : "Imported files";
    const entries = selection.map((file) => {
      const parts = directory
        ? file.webkitRelativePath.split("/")
        : [file.name];
      if (directory) parts.shift();
      return [ADEModel.normalize(parts.join("/")), file];
    });
    await loadEntries(entries, root, false, directory);
    event.target.value = "";
  }
  async function readHandle(handle, refresh) {
    try {
      const entries = [];
      async function walk(dir, prefix = "") {
        for await (const [name, item] of dir.entries()) {
          const path = prefix ? `${prefix}/${name}` : name;
          if (!safePath(path)) continue;
          if (item.kind === "directory") await walk(item, path);
          else entries.push([path, await item.getFile()]);
        }
      }
      await walk(handle);
      await loadEntries(entries, handle.name, refresh, true);
    } catch (error) {
      $("status").textContent = `Directory could not be read: ${error.message}`;
    }
  }
  if (typeof window.showDirectoryPicker === "function") {
    $("directory").hidden = false;
    $("directory").addEventListener("click", async () => {
      try {
        const handle = await window.showDirectoryPicker({ mode: "read" });
        state.directoryHandle = handle;
        await readHandle(handle, false);
      } catch (error) {
        if (error.name !== "AbortError")
          $("status").textContent =
            `Directory could not be opened: ${error.message}`;
      }
    });
  }
  $("files").addEventListener("change", readSelection);
  $("import").addEventListener("change", readSelection);
  render();
})();
