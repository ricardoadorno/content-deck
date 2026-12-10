# Skill catalog — 26 adapters

Local `ade-*` adapters use Agent Skills format and avoid upstream naming collisions. Catalog availability is not authorization or activation; runtime discovery is not filesystem isolation. Read active role contracts. Scope delegated skills more narrowly, never expand authority.

Originals are not bundled. Acquire manually from the listed repositories, review license and dependencies, pin an actual revision, and record the resolved source. Possible inherited Matt dependencies (`grilling`, `writing-for-agents`, `setup-matt-pocock-skills`) are not automatically authorized. Encapsulate compatible guidance, authorize by contract revision, or omit. Never install a third-party global workflow implicitly. Four Spec Kit entries are command templates, not native standalone skills.

- [Matt Pocock — Pipedrive OSS fork](https://github.com/Pipedrive-OSS/mattpocock-skills) ([alternative upstream](https://github.com/mattpocock/skills))
- [GitHub Spec Kit](https://github.com/github/spec-kit)
- [Superpowers](https://github.com/obra/superpowers)
- [Anthropic Skills](https://github.com/anthropics/skills)

Each adapter has `references/SOURCE.md`. Store acquired original text as `references/upstream.md` and resources in `references/upstream/`; avoid duplicate discoverable skills or automatic installers. These paths are inherited, not verified current locations.

| Skill | Expected source/path | Type | Authorized roles |
|---|---|---|---|
| [grill-me](ade-grill-me/SKILL.md) | [matt](https://github.com/Pipedrive-OSS/mattpocock-skills/blob/main/skills/productivity/grill-me/SKILL.md) | skill | investigation |
| [grill-with-docs](ade-grill-with-docs/SKILL.md) | [matt](https://github.com/Pipedrive-OSS/mattpocock-skills/blob/main/skills/engineering/grill-with-docs/SKILL.md) | skill | investigation |
| [research](ade-research/SKILL.md) | [matt](https://github.com/Pipedrive-OSS/mattpocock-skills/blob/main/skills/engineering/research/SKILL.md) | skill | investigation, exploration |
| [diagnosing-bugs](ade-diagnosing-bugs/SKILL.md) | [matt](https://github.com/Pipedrive-OSS/mattpocock-skills/blob/main/skills/engineering/diagnosing-bugs/SKILL.md) | skill | investigation, execution |
| [improve-codebase-architecture](ade-improve-codebase-architecture/SKILL.md) | [matt](https://github.com/Pipedrive-OSS/mattpocock-skills/blob/main/skills/engineering/improve-codebase-architecture/SKILL.md) | skill | investigation |
| [triage](ade-triage/SKILL.md) | [matt](https://github.com/Pipedrive-OSS/mattpocock-skills/blob/main/skills/engineering/triage/SKILL.md) | skill | investigation |
| [ask-matt](ade-ask-matt/SKILL.md) | [matt](https://github.com/Pipedrive-OSS/mattpocock-skills/blob/main/skills/engineering/ask-matt/SKILL.md) | skill | investigation |
| [prototype](ade-prototype/SKILL.md) | [matt](https://github.com/Pipedrive-OSS/mattpocock-skills/blob/main/skills/engineering/prototype/SKILL.md) | skill | exploration |
| [handoff](ade-handoff/SKILL.md) | [matt](https://github.com/Pipedrive-OSS/mattpocock-skills/blob/main/skills/productivity/handoff/SKILL.md) | skill | handoff |
| [codebase-design](ade-codebase-design/SKILL.md) | [matt](https://github.com/Pipedrive-OSS/mattpocock-skills/blob/main/skills/engineering/codebase-design/SKILL.md) | skill | engineering |
| [domain-modeling](ade-domain-modeling/SKILL.md) | [matt](https://github.com/Pipedrive-OSS/mattpocock-skills/blob/main/skills/engineering/domain-modeling/SKILL.md) | skill | engineering |
| [wayfinder](ade-wayfinder/SKILL.md) | [matt](https://github.com/Pipedrive-OSS/mattpocock-skills/blob/main/skills/engineering/wayfinder/SKILL.md) | skill | engineering |
| [to-spec](ade-to-spec/SKILL.md) | [matt](https://github.com/Pipedrive-OSS/mattpocock-skills/blob/main/skills/engineering/to-spec/SKILL.md) | skill | spec |
| [to-tickets](ade-to-tickets/SKILL.md) | [matt](https://github.com/Pipedrive-OSS/mattpocock-skills/blob/main/skills/engineering/to-tickets/SKILL.md) | skill | spec |
| [implement](ade-implement/SKILL.md) | [matt](https://github.com/Pipedrive-OSS/mattpocock-skills/blob/main/skills/engineering/implement/SKILL.md) | skill | execution |
| [implement-spec](ade-implement-spec/SKILL.md) | [matt](https://github.com/Pipedrive-OSS/mattpocock-skills/blob/main/skills/engineering/implement-spec/SKILL.md) | skill | execution |
| [tdd](ade-tdd/SKILL.md) | [matt](https://github.com/Pipedrive-OSS/mattpocock-skills/blob/main/skills/engineering/tdd/SKILL.md) | skill | execution |
| [code-review](ade-code-review/SKILL.md) | [matt](https://github.com/Pipedrive-OSS/mattpocock-skills/blob/main/skills/engineering/code-review/SKILL.md) | skill | validation |
| [pr](ade-pr/SKILL.md) | [matt](https://github.com/Pipedrive-OSS/mattpocock-skills/blob/main/skills/engineering/pr/SKILL.md) | skill | validation |
| [speckit-specify](ade-speckit-specify/SKILL.md) | [spec-kit](https://github.com/github/spec-kit/blob/main/templates/commands/specify.md) | command-template | handoff |
| [speckit-clarify](ade-speckit-clarify/SKILL.md) | [spec-kit](https://github.com/github/spec-kit/blob/main/templates/commands/clarify.md) | command-template | handoff |
| [speckit-plan](ade-speckit-plan/SKILL.md) | [spec-kit](https://github.com/github/spec-kit/blob/main/templates/commands/plan.md) | command-template | engineering |
| [speckit-converge](ade-speckit-converge/SKILL.md) | [spec-kit](https://github.com/github/spec-kit/blob/main/templates/commands/converge.md) | command-template | validation |
| [brainstorming](ade-brainstorming/SKILL.md) | [superpowers](https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md) | skill | exploration |
| [verification-before-completion](ade-verification-before-completion/SKILL.md) | [superpowers](https://github.com/obra/superpowers/blob/main/skills/verification-before-completion/SKILL.md) | skill | validation |
| [webapp-testing](ade-webapp-testing/SKILL.md) | [anthropic](https://github.com/anthropics/skills/blob/main/skills/webapp-testing/SKILL.md) | skill | validation |

## Dynamic application
Apply a skill individually, sequentially with reused context, collectively or relationally only where its procedure is compatible, or delegate with bounded context and authorized skills. A grouping never expands authority or makes an external procedure mandatory. Record meaningful outputs in artifacts, not a separate batch per skill activation.

## Optional design engineering sources

Selected external originals and usage limits are documented in [design engineering sources](../vendor/design-engineering/README.md). They are separate from the 26 ADE adapters.
