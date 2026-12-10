---
name: ade-code-review
description: Review implementation independently against commitments and risks.
---

# ADE code-review

## Authorization
Authorized roles: validation. Activate only when relevant and within the role's contract; any delegated use inherits narrower authority.

## Procedure
Inspect relevant changes and surrounding behavior, identify substantive defects and evidence gaps, distinguish severity from uncertainty, and report without silently fixing code.

Compare the changed behavior and relevant surrounding paths against commitments. Prioritize actionable defects with a concrete trigger, consequence and location; identify evidence gaps and avoid presenting speculation as a confirmed defect. Do not equate a clean review with proof of correctness.

## Original ADE adaptation boundaries
Separate adherence and quality analysis; do not fix production code or mark a Change accepted without evidence.

## Context composition
Use the applicable individual, sequential, relational or collective scope. If the procedure is only meaningful for a single object, apply it separately while reusing relevant context. Do not load unrelated needs, force all available work to advance, or treat grouping as implementation authorization.

## Outputs and provenance
Persist meaningful findings in the owning artifact and exact section. For meaningful collective processing, register pertinent input/output references under the agent's Batch record, not a record per activation. Return decisions beyond authority to the owner.

## Source and limitations
This is locally authored ADE guidance, not a bundled upstream skill or a claim of upstream equivalence. See [SOURCE.md](references/SOURCE.md).

## Use and integration limits
Read [SOURCE.md](references/SOURCE.md), the original at `references/upstream.md` and auxiliary materials if acquired, or the original source when accessible. Confirm active role and authorization before use; discovery does not grant permission. ADE authority overrides imported workflows. Do not execute external scripts without inspection and authorization, impose techniques not selected by Engineering, or activate unauthorized transitive skills. If originals or dependencies are unavailable, disclose that limitation and continue with base capability where possible; do not claim original skill use. Only Validator may commit and open a PR after Accepted and with authorization. No skill authorizes merge or deployment.
