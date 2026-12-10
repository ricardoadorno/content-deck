---
name: ade-diagnosing-bugs
description: Investigate a defect and its causal mechanism.
---

# ADE diagnosing-bugs

## Authorization
Authorized roles: investigation, execution. Activate only when relevant and within the role's contract; any delegated use inherits narrower authority.

## Procedure
Reproduce or characterize the symptom, narrow possible causes, use evidence to test hypotheses, and record findings. Under Executor authority, implement only the authorized correction.

Separate observed facts, causal hypotheses and uncertainty; identify prior commitments potentially affected by the diagnosis.

Identify the triggering conditions and expected versus observed behavior. Form competing explanations, select observations that discriminate between them, and report supporting and contradicting evidence. If reproduction is unavailable, state that limit; do not treat correlation as a confirmed cause.

## Original ADE adaptation boundaries
Investigation stops at diagnosis and evidence; Executor may correct within the Ticket or authorized minimal scope. Do not impose TDD or steps outside the Plan.

## Context composition
Use the applicable individual, sequential, relational or collective scope. If the procedure is only meaningful for a single object, apply it separately while reusing relevant context. Do not load unrelated needs, force all available work to advance, or treat grouping as implementation authorization.

## Outputs and provenance
Persist meaningful findings in the owning artifact and exact section. For meaningful collective processing, register pertinent input/output references under the agent's Batch record, not a record per activation. Return decisions beyond authority to the owner.

## Source and limitations
This is locally authored ADE guidance, not a bundled upstream skill or a claim of upstream equivalence. See [SOURCE.md](references/SOURCE.md).

## Use and integration limits
Read [SOURCE.md](references/SOURCE.md), the original at `references/upstream.md` and auxiliary materials if acquired, or the original source when accessible. Confirm active role and authorization before use; discovery does not grant permission. ADE authority overrides imported workflows. Do not execute external scripts without inspection and authorization, impose techniques not selected by Engineering, or activate unauthorized transitive skills. If originals or dependencies are unavailable, disclose that limitation and continue with base capability where possible; do not claim original skill use. Only Validator may commit and open a PR after Accepted and with authorization. No skill authorizes merge or deployment.
