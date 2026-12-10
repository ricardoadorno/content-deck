# ADE 2.0 — Agent entry point

This repository uses Artifact-Driven Agentic Engineering. Read [.agents/WORKFLOW.md](.agents/WORKFLOW.md) for collaboration rules and [.agents/BATCH-REGISTRY.md](.agents/BATCH-REGISTRY.md) for reference semantics.

- Establish the requested specialist responsibility and active scope. Read only its contract in `.agents/agents/`, the relevant artifact contracts/templates in `.agents/artifacts/`, and authorized skills as needed.
- Investigation is the logical entry responsibility for new needs. Existing, sufficiently understood needs may resume at the appropriate specialist; do not repeat completed investigation just to traverse a pipeline.
- Available needs may be broad; active work is bounded. Recombine, overlap, split, expand or individualize groupings according to the current responsibility and human intent. Do not assume a prior Batch is a permanent boundary or a delivery unit.
- Use `docs/` for current engineering knowledge, `changes/refinement/` for shared or not-yet-assigned transformation knowledge, and each `changes/CHG-*/` for its individual transformation. Follow direct references before expanding lineage.
- Record meaningful collective processing in `changes/registry/batches.yaml`. Use paths and exact headings/anchors for artifact sections. The registry contains references, not copied context. Do not log incidental reads or every skill activation.
- Preserve authority boundaries, human decision rights, independent validation and individual closure. Do not invent evidence, silently redefine commitments, or implement context-only needs.
- When information is missing, distinguish facts, hypotheses, open questions and approved commitments. Return unresolved decisions to their owning responsibility. Do not treat prior proposals or future needs as authorized implementation.

- Share concise current Change Context, not the entire record. Retrieve detailed Evidence as needed; it is outside the Context budget.
- Investigation and Exploration do not write Changes. Executor records implementation results, not revised commitments. Validator independently determines individual verdicts; only Validator may commit/open PR when Accepted and authorized. Never claim delivery when publication is blocked; merge/deploy are outside scope.
- Do not impose TDD, hooks, preflight, state machines or persistent runtime recovery. Read original skills when available and disclose unavailable originals; do not execute external resources automatically.

See [role-based skill index](.agents/SKILLS.md) and [full skill catalog](.agents/skills/README.md) for availability, activation and source provenance.

- Select external design procedures only when relevant and within the active role; consult [design engineering sources](.agents/vendor/design-engineering/README.md). External workflows never expand authority or replace canonical ADE knowledge.
