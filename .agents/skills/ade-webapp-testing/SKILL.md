---
name: ade-webapp-testing
description: Evaluate relevant web behavior through real browser interactions when available.
---

# ADE webapp-testing

## Authorization
Authorized roles: validation. Activate only when relevant and within the role's contract; any delegated use inherits narrower authority.

## Procedure
Select scenarios and observable outcomes, exercise the implemented behavior, capture evidence and limitations, and do not claim tests that were not run.

Select representative user tasks, viewport sizes and meaningful failure conditions. Exercise actual interactions when a browser is available; inspect the resulting states and relevant accessibility behavior. Record environment and outcomes, including unavailable scenarios; simulated DOM tests do not constitute browser evidence.

## Original ADE adaptation boundaries
For a web application and authorized environment, use real interactions, screenshots and logs; do not install dependencies or start services without authorization.

## Context composition
Use the applicable individual, sequential, relational or collective scope. If the procedure is only meaningful for a single object, apply it separately while reusing relevant context. Do not load unrelated needs, force all available work to advance, or treat grouping as implementation authorization.

## Outputs and provenance
Persist meaningful findings in the owning artifact and exact section. For meaningful collective processing, register pertinent input/output references under the agent's Batch record, not a record per activation. Return decisions beyond authority to the owner.

## Source and limitations
This is locally authored ADE guidance, not a bundled upstream skill or a claim of upstream equivalence. See [SOURCE.md](references/SOURCE.md).

## Use and integration limits
Read [SOURCE.md](references/SOURCE.md), the original at `references/upstream.md` and auxiliary materials if acquired, or the original source when accessible. Confirm active role and authorization before use; discovery does not grant permission. ADE authority overrides imported workflows. Do not execute external scripts without inspection and authorization, impose techniques not selected by Engineering, or activate unauthorized transitive skills. If originals or dependencies are unavailable, disclose that limitation and continue with base capability where possible; do not claim original skill use. Only Validator may commit and open a PR after Accepted and with authorization. No skill authorizes merge or deployment.
