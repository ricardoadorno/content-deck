# Ticket Artifact Contract

## Purpose
Describe a concrete bounded operational task.

## Semantics and scope
One accountable Change, potentially contributing to several Specs.

Define executable scope, delegated autonomy, results and impediments; operational discoveries do not silently revise upstream commitments.

## Ownership
Spec defines; Executor updates progress and results.

## Structure
Objective; ownership; implementation scope; dependencies; relevant context; expected result; progress and actual results.

## References and addressability
Spec sections, Change, relevant constraints and dependency tickets.

Use exact root-relative path, visible heading and verified anchor for registry references; use relative Markdown section links in documents. Preserve stable section identity where feasible. Pin actual retained revisions for historical reconstruction when necessary. See [registry contract](../../BATCH-REGISTRY.md).

## Lifecycle
Pending, Draft, Ready, Blocked, Outdated, Completed, Skipped. These are descriptive labels, not a state machine.

## Consumption
Create only when useful. Consume by selecting relevant sections, not indiscriminately loading whole documents. Keep canonical knowledge in its owning artifact; revise under the owning authority and make material supersession explicit. For shared contributions distinguish applicable scope; for historical records preserve prior context. Descriptive status is optional and not a state machine.

Executor and subagents receive the bounded Ticket and pertinent dependencies; Validator consults actual results.

## Revision
Spec owns scope revision; global blockers return to their owners. Executor updates only progress/results, not commitments. For shared artifacts, identify affected sections and consumers; maintain historical locators where applicable.

## Constraints
Do not change commitments during execution; escalate deviations. Test strategy follows scope rather than a mandatory universal method.

Sufficient for independent bounded execution; a direct Problem/Requirements/Plan reference is permitted on a reduced route. Completion is not independent validation.

Use concise Markdown and adaptable sections with verifiable references; never fabricate facts or fill irrelevant fields. Avoid duplication; size is proportional to the need.

## Completion
Expected work is materialized or blocked with actual results recorded.

## Template
Use [TEMPLATE.md](TEMPLATE.md) selectively; headings may be extended as needed.
