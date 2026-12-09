# ADE 1.5 — Collaboration contract

## Purpose and principles

Artifact-driven, contract-based, context-scoped, human-in-the-loop, process-agnostic, evidence-driven, authority-aware, adaptive, recursive and composable. Specialization remains stable while contextual composition varies. The workflow is an architecture of collaboration, not a prescribed internal reasoning procedure.

## Semantic model

| Entity | Meaning |
|---|---|
| Need | A stable identity for an evolving intention or problem, represented in the appropriate Problem/Requirements artifact; not a mandatory new artifact type. |
| Batch | A contextually selected set of needs processed together by one specialist. It is not a permanent group, a delivery boundary, or necessarily a parallel operation. A meaningful processing occurrence has a registry record. |
| Session | A temporary continuity of cognition for one specialist; may process one or more groupings successively or a single need. |
| Run | Logical collaborative work instance; may involve different groupings and multiple Changes. A run identifier can correlate records when useful; it is not a mandatory parent directory or persisted runtime. |
| Artifact | A persistent unit of explicit knowledge, governed by its own contract. |
| Skill | Reusable procedural guidance, activated within an agent's authority. |
| Change | A stable, individually scoped software transformation and its record; may originate from many needs and processing occurrences. |
| Contextual Lineage | Relevant provenance of contributions, including co-refinement, inherited knowledge and contextual relationships. |

Needs and Changes are not one-to-one. A Need may be deferred, decomposed or satisfied by several Changes; a Change may satisfy several needs. Preserve references when splitting or consolidating intent. A Batch can contribute to many artifacts and Changes, and a Change can inherit from many Batches. Batch membership does not imply an operational dependency.

## Context and composition

A specialist receives available needs, relevant knowledge and the intended work. Distinguish active refinement from related/peripheral context. Use individual, relational or collective focus; switch focus as useful, with no fixed session count. Aggregation, selection, expansion, partition, overlap, recombination and individualization are allowed, not mandatory commands. Different responsibilities may group the same needs differently. Needs can be introduced during work; do not advance them without adequate knowledge or authorization. Different needs may mature at different rates.

A typical composition is Investigation ABC, Exploration AB, Handoff ABCDE, Engineering ABC and ADE, Spec BC, followed by individual execution and validation. D and E must already have adequate grounding or be investigated before formalization. One session can handle multiple groups without merging their delivery scopes. Avoid duplicate inquiry, indiscriminate context loading, and repeated implementation of shared mechanisms.

## Authority and roles

| Responsibility | Primary authority | Main outputs |
|---|---|---|
| Investigation | Understanding and discovery | Problem, discovered needs |
| Exploration | Alternatives and experiments | Enriched Problem, experiment references |
| Handoff | Intent and commitments | Problem, Requirements, Change problem/requirements |
| Engineering | Strategic technical decisions | Architecture, Design, Contracts, Docs, Plan, Change engineering |
| Spec | Tactical decomposition | Spec, Ticket, Change specification |
| Executor | Operational materialization | Code, tests as appropriate, Ticket results, Change execution |
| Validator | Independent evaluation | Evidence, Change validation/closure, authorized commit/PR |

Read the relevant individual contract. A role can reason across boundaries but must not silently assume another role's decision authority. Human participation is transversal. Ask high-leverage questions, grouping shared questions where useful; consult the human for unresolved preferences, significant uncertainty, conflicts or authority limits. Return a revision to its owner rather than silently rewriting its commitments. Any role may delegate bounded investigation or work within derived authority, context and skill scope; delegation cannot expand authority. Actual parallelism is optional and must be coordinated around shared resources.

## Artifact relationships and location

Engineering knowledge (`docs/`) describes the current system or clearly identifies proposed decisions. Transformation knowledge (`changes/`) records its evolution. Problem, Requirements, Plan and Spec may be individual or shared; locate unassigned or shared knowledge in `changes/refinement/` or keep it in its owning Change if already established. Reference canonical knowledge instead of copying. Each executable Ticket has one accountable Change, even when contributing to multiple Specs. Change remains individually owned and its closure is independent, subject to real dependencies.

Do not impose a waterfall or fixed artifact count. Optional artifacts/roles may be omitted when their contribution is unnecessary; retain sufficient knowledge to implement and independently validate. States such as draft, ready, blocked, outdated, completed or skipped are descriptive, not a state machine. Readiness and completion are evaluated for the actual scope rather than every need available to the session.

## Change lifecycle

Investigation is the logical entry for new work; it and Exploration do not write the Change directly. The first authorized writer (Handoff, Engineering, Spec or Executor, as appropriate) initializes a Change when the transformation is identifiable, and recovers prior relevant lineage from artifacts and the registry. Do not force a Change to exist before discovery. Each writer updates only its own record section and pertinent references; keep individual scope and explicit dependencies clear. Changes may be planned together, delivered separately and refined again in new groups. A delivered Change preserves its historical record; a new modification to delivered software normally becomes a new Change.

Validator has an independent context from Executor; it reconstructs intent, checks implemented scope and applicable cross-change interactions, gathers real evidence and issues an individual verdict: Accepted (sufficient evidence), Revision (return to owner), or Blocked (insufficient evidence/impediment). Validation is not proof of absence of defects. A changed implementation requires re-verification of affected claims. Engineering incorporates pertinent durable knowledge in docs before closure, without falsely claiming unmerged code is current. Commit/PR requires appropriate human authorization; publication failure is distinct from a validation verdict. Merge/deployment are outside the core contract. No mandatory post-release evaluation, retro, entropy process or preflight gate.

## Contextual lineage and reconstruction

Read [Batch Registry](BATCH-REGISTRY.md). Keep direct artifact references in Changes for normal work; expand through Batch IDs only when relevant. Preserve the distinction between historical provenance, current knowledge and operational dependencies. No transcript or full-context snapshot belongs in the registry. Reconstruction recovers explicit artifact knowledge, not hidden reasoning or a byte-exact session.

## Entry categories and adaptive routing
Feature, Bugfix, Refactor, Optimization, Adjustment, Maintenance and Small Fix (low complexity, not a distinct intent) are illustrative entry categories. Investigation is the logical kickoff for new needs, but subsequent specialist sessions may be invoked directly when sufficient knowledge exists. Exploration is optional. A Problem can be the final result without a transformation. No category prescribes a fixed route.

```mermaid
flowchart TD
  N[Available Needs] --> I[Investigation ABC]
  I --> P[Problem sections]
  P <--> E[Optional Exploration AB]
  P --> H[Handoff ABCDE]
  P -. sufficient known scope .-> G[Engineering]
  P -. bounded work .-> S[Spec]
  P -. small fix .-> X[Executor]
  H --> R[Requirements sections]
  R --> G
  K[Architecture / Design / Contracts / Docs] <--> G
  G --> L[Plans]
  L --> S
  S --> T[Specs and Tickets]
  T --> X
  X --> C[Implementation by Change]
  C --> V[Independent Validator]
  V -->|Accepted and authorized| PR[Individual commit and PR]
  V -. findings .-> H
  V -. findings .-> G
  V -. findings .-> S
  V -. findings .-> X
  I -. section references .-> B[Batch Registry]
  H -. section references .-> B
  G -. section references .-> B
  B <--> CH[Individual Changes and lineage]
```
This is a possible route, not a required sequence or fixed grouping. D/E require sufficient prior knowledge. Humans participate throughout.

## Context budget and delegation
Global context: relevant system map and permanent knowledge. Shared context: current Change Context for each active transformation plus selected relational knowledge, not full Change records. Local context: active contract, task, bounds, artifact sections and activated skills. The project/session may configure a context budget; absent one, summarize concisely and link rather than truncate essential facts. Full evidence is outside the shared Context budget. Delegation narrows context and authority; subagents return findings to the responsible role. Validator does not rely on Executor's private narrative.

## Recursion by authority
Return invalid problem premises to Investigation, alternatives to Exploration, changed intent to Handoff, strategic issues to Engineering, tactical/decomposition issues to Spec, and implementation defects to Executor. The effect on prior commitments, not the size of a decision, determines authority. Group related findings when useful, and identify all affected scopes without requiring a fixed Batch. Engineering reconciles permanent knowledge; Validator identifies gaps and requests revision without assuming authorship. Convergence is recursive, not a separate mandatory phase.

## Descriptive status and publication
Knowledge availability: Draft, Ready, Blocked, Outdated. Applicability/completion: Pending, Completed, Skipped. Ready does not imply Completed. A Run need not be programmatically persisted or recoverable. Preserve actual evaluated revision, results and limitations before committing. If authorized publication fails, retain the technical verdict but do not report the affected Change as delivered; communicate blockers. Link PR in delivery communication when available; avoid a circular commit to record its own hash.

## Illustrative reduced and adaptive routes
Small Fix: Investigation records a localized formatting problem. If scope is clear, Executor can initialize Change and implement directly (or Spec may create a Ticket if useful). Independent Validator verifies expected and preserved behavior and records evidence. No fictitious Requirements, Plan or Spec.

Optimization: Investigation establishes evidence of a bottleneck; optional Exploration compares alternatives; Engineering establishes strategy and relevant properties; Spec decomposes; Executor materializes. Discoveries that invalidate strategy return to Engineering, potentially alongside other affected Changes. Validator independently assesses actual results; no fictional benchmark may be treated as evidence. These routes are illustrative, not mandatory.
