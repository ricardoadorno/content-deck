# Requirements Artifact Contract

## Purpose
Formalize intentional commitments and expected results.

## Semantics and scope
Individual or shared commitments.

Represent established product intent, selected direction, expected behavior, commitments, constraints, product trade-offs and accepted or unacceptable risks as relevant. Distinguish open questions and non-goals from decisions.

## Ownership
Handoff.

## Structure
Intent; scope and exclusions; functional and nonfunctional expectations; constraints; acceptance properties; unresolved commitments.

## References and addressability
Problem sections, related needs, existing contracts and decisions.

Use exact root-relative path, visible heading and verified anchor for registry references; use relative Markdown section links in documents. Preserve stable section identity where feasible. Pin actual retained revisions for historical reconstruction when necessary. See [registry contract](../../BATCH-REGISTRY.md).

## Lifecycle
Pending, Draft, Ready, Blocked, Outdated, Completed, Skipped. These are descriptive labels, not a state machine.

## Consumption
Create only when useful. Consume by selecting relevant sections, not indiscriminately loading whole documents. Keep canonical knowledge in its owning artifact; revise under the owning authority and make material supersession explicit. For shared contributions distinguish applicable scope; for historical records preserve prior context. Descriptive status is optional and not a state machine.

Engineering, Spec and Validator consult relevant commitments.

## Revision
Changes to intent, scope or commitments return to Handoff; never unilateral Executor revision. For shared artifacts, identify affected sections and consumers; maintain historical locators where applicable.

## Constraints
Use user stories only when useful; avoid speculative commitments or premature design. Shared commitments must identify applicability.

Define what and why, including technical/nonfunctional requirements where relevant; not implementation prescription. Preserve behaviors outside scope.

Use concise Markdown and adaptable sections with verifiable references; never fabricate facts or fill irrelevant fields. Avoid duplication; size is proportional to the need.

## Completion
Requirements are clear enough for the next applicable responsibility; gaps are explicit.

## Template
Use [TEMPLATE.md](TEMPLATE.md) selectively; headings may be extended as needed.
