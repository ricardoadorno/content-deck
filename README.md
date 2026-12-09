# Artifact-Driven Agentic Engineering (ADE) 1.5

A provider-neutral collaboration architecture for software engineering. Seven specialized responsibilities operate over dynamically composed needs; knowledge persists in artifacts; individual Changes retain contextual lineage and close independently.

## Start here

1. Copy `AGENTS.md`, `.agents/`, `docs/`, and `changes/` into your repository (merge existing files rather than overwriting project knowledge).
2. Read [AGENTS.md](AGENTS.md) and the [workflow](.agents/WORKFLOW.md). Select the appropriate specialist and provide the available needs, intended focus, relevant references, and constraints in natural language.
3. Use the specialist contract and only compatible, authorized skills. Persist the meaningful results in the appropriate artifacts; record collective processing in the YAML registry.
4. When a transformation is identifiable, create its Change record. Deliver and validate it independently, taking real dependencies into account.

## Package map

- `.agents/agents/`: seven responsibility contracts.
- `.agents/artifacts/`: ten artifact contracts and templates.
- `.agents/skills/`: 26 ADE skill adapters and upstream source notes.
- `.agents/WORKFLOW.md`: composition, collaboration and lifecycle semantics.
- `.agents/BATCH-REGISTRY.md`: reference and registry contract, including reconstruction and revision semantics.
- `docs/`: permanent engineering knowledge; empty starting locations, not invented system documentation.
- `changes/`: transformation knowledge, shared refinement and registry.
- `examples/content-system/`: illustrative, self-contained reference graph; paths in its registry are relative to that example project root. Do not import example records into a live project.

## Scope and status

This is the consolidated 1.5 architecture, not a runtime, orchestrator, or software product. No mandatory scripts, hooks, state machine, parallel execution, TDD, or provider-specific agent format. AGENTS.md and Agent Skills conventions are used; the ADE agent and artifact directories are project conventions, not universal runtime standards. A host must arrange actual context isolation and delegation if supported. Skill adapters are locally authored procedural guidance; they do not contain or claim to reproduce upstream skills, and their compatibility with current upstream revisions has not been tested. See [skill catalog](.agents/SKILLS.md).

This consolidated edition reconciles the supplied 1.0 package with the initial English 1.5 package. See [package notes](PACKAGE-NOTES.md).

## Canonical layout and installation
```text
project/
  AGENTS.md
  .agents/
    agents/                  # 7 responsibility contracts
    artifacts/               # 10 contracts + 10 templates
    skills/                  # 26 adapters and source notes
    WORKFLOW.md
    BATCH-REGISTRY.md
    BATCH-RECORD.template.yaml
  docs/                      # system knowledge
    architecture/
    design/
    contracts/
    flows/
    glossary.md
  changes/
    registry/batches.yaml
    refinement/              # shared or not-yet-assigned knowledge
    CHG-<id>-<slug>/         # created as needed, not mandatory folders
  src/                       # existing project code, not distributed
```
`.agents/` defines collaboration; `docs/` describes the system; `changes/` describes its evolution; code materializes transformations. Flows and glossary specialize Docs, not new artifact types. Use a standalone Problem inside refinement if the Change is not yet identifiable. Preserve completed Change directories as history.

## Portability and optional integration
- [AGENTS.md](https://agents.md/): shared project instructions.
- [Agent Skills](https://agentskills.io/specification): per-skill directory, YAML name and description frontmatter, Markdown body and optional references/assets/scripts.
- [Discovery conventions](https://agentskills.io/client-implementation/adding-skills-support): `.agents/skills/` is an interoperability recommendation, not a format requirement.

ADE agent and artifact paths are ADE conventions. Contracts are canonical; avoid replicating responsibility rules in multiple provider configurations. The following locations and documentation links were inherited from the supplied 1.0 package, not externally revalidated:

| Runtime | Custom agent location | Reference |
|---|---|---|
| Claude Code | `.claude/agents/*.md` | [docs](https://code.claude.com/docs/en/sub-agents) |
| Codex | `.codex/agents/*.toml` | [docs](https://developers.openai.com/codex/subagents/) |
| VS Code / Copilot | `.github/agents/*.agent.md` | [docs](https://code.visualstudio.com/docs/agent-customization/custom-agents) |
| Kiro | `.kiro/agents/` | [docs](https://kiro.dev/docs/custom-agents/) |
| Cursor | `.cursor/agents/*.md` | [forum guidance](https://forum.cursor.com/t/subagent-model-choice-not-respected/163645) |

A native configuration should identify the role, reference or incorporate the canonical contract, select tools and configure skill scope. Do not assume Markdown references are automatically loaded. If the runtime does not read AGENTS.md, use its native entry file to direct it to AGENTS.md. No native configurations are bundled.

### Context isolation
Provide only the active contract, pertinent permanent knowledge, relevant shared Change Context, selected needs and artifact sections, and authorized activated skills. Catalog discovery does not guarantee filtering. Configure allowlists or expose only authorized files where supported. Prompt instructions do not enforce filesystem permissions; actual isolation depends on the runtime. Do not implicitly load original resources in `references/`.

### Without native integration
Start an independent session with AGENTS.md and the chosen role contract; provide pertinent context and select authorized skills. The human and contracts coordinate transitions, not scripts. If delegation or isolation is unavailable, disclose it rather than claim equivalent runtime enforcement.


See the [Small Fix example](examples/small-fix/README.md) and [content-system scenarios](examples/content-system/README.md) for reduced and collective routes.
