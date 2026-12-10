# ADE 2.0 — Collaboration contract

## Purpose and principles

Artifact-driven, contract-based, context-scoped, human-in-the-loop, process-agnostic, evidence-driven, authority-aware, adaptive, recursive and composable. Specialization remains stable while contextual composition varies. The workflow is an architecture of collaboration, not a prescribed internal reasoning procedure.

## Shared constitution

ADE is an adaptive collaboration architecture in which humans and specialized agents exercise bounded authority, maintain canonical knowledge in artifacts, and evaluate proportional transformations against evidence. ADE remains Artifact-Driven Agentic Engineering; Adaptive Cognitive Engineering describes the v2 direction.

Authority has distinct dimensions: epistemic (establish and represent knowledge), decision (make commitments), write (change an artifact) and evaluation (assess decisions and results). Writing a document does not confer authority to change every commitment referenced by it. Human intent and delegation bound Handoff product decisions, Engineering technical strategy, Spec tactical decisions, and Executor operational choices. Investigation, Exploration and Validator have complementary investigative, consultative and independent evaluative authority. This breadth is not a hierarchy of agent superiority.

Exercise bounded autonomy; inherit applicable commitments; route material revisions to their owner; understand effects on other responsibilities; and preserve independent evaluation. Evidence may challenge a decision at any level. A proposed improvement does not supersede an existing commitment until the responsible authority accepts it; decisions outside delegated authority return to the human.

## Proportionality

Choose responsibilities and the depth of artifacts, guarantees and verification according to uncertainty, impact, risk, reversibility and maturity of knowledge, not change size alone. Consider the benefit and implementation, operational and maintenance costs of guarantees. These are judgment criteria, not required scores, gates or fixed workflow profiles. A role may be omitted only when its responsibility is unnecessary for the actual work. Recovering or applying an existing decision and formalizing already authorized scope are distinct from establishing a new material decision or revising an existing commitment; omitting a specialist does not transfer that specialist’s authority. Constitutive agent and artifact contracts and universal collaboration rules may be changed only as a deliberately authorized methodological transformation, not as an incidental operational adaptation.

## Semantic convergence

Identify affected commitments, consumers and operations when knowledge changes. Editorial corrections can be made locally; complementary updates follow normal ownership. Record material divergence without an immediate dependency for asynchronous review. If an unresolved divergence invalidates a commitment needed by an operation, pause that operation until the responsible authority resolves it; unrelated work may continue. Escalate decisions beyond delegation to the human. Resolution may accept or reject the proposed revision, with rationale; update the authoritative artifact and affected consumers, preserving relevant history. Record concise impact and resolution in the Change when one exists, otherwise in the Problem or owning artifact; the registry indexes significant processing rather than duplicating its contents.

### Discoverability and sufficient reconciliation

For a material pending revision, the responsible owner makes a concise pointer discoverable at the affected artifact or section, linking to the existing Change or Problem record, responsible authority and operational impact. The pointer is not a change to the commitment and does not duplicate the divergence. The discoverer requests this update from the authorized writer; if it cannot be made promptly, communicate the affected scope and prevent dependent work from treating the unmarked source as unconditionally safe until discovery is reliable. Consumers inspect the pointer with the knowledge they use; they do not scan all Changes or the whole registry. Remove or update the pointer under the owner's authority when resolved, retaining relevant history in the existing record.

Identification, referral, deliberation, reconciliation of the authoritative source, and reconciliation or reconsideration of affected consumers are distinct events, not required persisted states. Acceptance or rejection alone does not permit resuming an affected operation: resume when the source and decisions needed by that operation are sufficiently coherent. Unrelated consumers and operations need not await global convergence. The owner of a decision identifies affected consumers and coordinates the necessary reconciliation within authority; Handoff considers Engineering, Engineering considers Spec, Executor and evaluated guarantees, Spec considers Tickets and execution, Executor routes invalidated constraints, and Validator identifies and routes discrepancies without assuming correction authority.

## Context and sessions

Compose core context (responsibility, shared rules and relevant skills), relevant context (current commitments and direct references, then pertinent lineage) and operational context (environment, code and evidence). Spawn for a new responsibility, resume when continuity is useful and current, or respawn from persisted knowledge when prior context is stale, excessive or unavailable. Runtime support varies; no universal token threshold applies. A resumed session must recheck materially changed commitments, pending divergences and relevant code and environment changes. Respawn reconstructs the current responsibility, purpose, applicable commitments and constraints, relevant divergences and blockers, and needed operational knowledge; it does not replay the preceding session. Follow direct references before expanding lineage. Current reconstruction retrieves current knowledge; historical reconstruction requires retained revisions; selective reconstruction follows only relevant references. Independent review is a context constraint, not a lifecycle operation: the evaluator must not inherit the producer's private deliberations. These policies do not mandate a runtime or orchestration mechanism.

## Evaluation validity

A verdict applies to the criteria, software state, conditions and evidence actually evaluated. Reconsider affected claims when any of these change materially; an unrelated commit does not automatically invalidate every claim. A commit does not identify uncommitted changes: retain a recoverable snapshot or repeat validation against an identifiable revision. Distinguish established commitment, materialization, acceptance, integration and availability without imposing a state machine. Preserve durable authorized evidence and its limitations; do not infer delivery from acceptance. Selective revalidation distinguishes still-applicable evidence, evidence needing reconsideration, newly verified properties and remaining limitations. Where user experience is a commitment, proportionally assess interaction continuity, comprehensible states, perceptual suitability, consistency, product intent and real-use conditions. Agent judgment is not evidence of real user satisfaction, preference or learning. When a consumer discovers that intended permanent knowledge has changed materialization state, route reconciliation to Engineering; integration and production availability remain distinct, with no mandatory post-deployment role or stage.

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
These are a distribution axis, orthogonal to the core/relevant/operational knowledge categories above; a single item can have both a knowledge category and a distribution scope. Global context: relevant system map and permanent knowledge. Shared context: current Change Context for each active transformation plus selected relational knowledge, not full Change records. Local context: active contract, task, bounds, artifact sections and activated skills. The project/session may configure a context budget; absent one, summarize concisely and link rather than truncate essential facts. Full evidence is outside the shared Context budget. Delegation narrows context and authority; subagents return findings to the responsible role. Validator does not rely on Executor's private narrative.

## Recursion by authority
Return invalid problem premises to Investigation, alternatives to Exploration, changed intent to Handoff, strategic issues to Engineering, tactical/decomposition issues to Spec, and implementation defects to Executor. The effect on prior commitments, not the size of a decision, determines authority. Group related findings when useful, and identify all affected scopes without requiring a fixed Batch. Engineering reconciles permanent knowledge; Validator identifies gaps and requests revision without assuming authorship. Convergence is recursive, not a separate mandatory phase.

## Descriptive status and publication
Knowledge availability: Draft, Ready, Blocked, Outdated. Applicability/completion: Pending, Completed, Skipped. Ready does not imply Completed. A Run need not be programmatically persisted or recoverable. Preserve actual evaluated revision, results and limitations before committing. If authorized publication fails, retain the technical verdict but do not report the affected Change as delivered; communicate blockers. Link PR in delivery communication when available; avoid a circular commit to record its own hash.

## Illustrative reduced and adaptive routes
Small Fix: Investigation records a localized formatting problem. If scope is clear, Executor can initialize Change and implement directly (or Spec may create a Ticket if useful). Independent Validator verifies expected and preserved behavior and records evidence. No fictitious Requirements, Plan or Spec.

Optimization: Investigation establishes evidence of a bottleneck; optional Exploration compares alternatives; Engineering establishes strategy and relevant properties; Spec decomposes; Executor materializes. Discoveries that invalidate strategy return to Engineering, potentially alongside other affected Changes. Validator independently assesses actual results; no fictional benchmark may be treated as evidence. These routes are illustrative, not mandatory.
