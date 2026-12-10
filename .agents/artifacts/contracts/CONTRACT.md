# Contracts Artifact Contract

## Purpose
Describe interfaces and guarantees across boundaries.

## Semantics and scope
Systemic or localized, including shared contracts.

Specify interface semantics, constraints and guarantees between components, and distinguish intended contracts from implemented behavior.

## Ownership
Engineering.

## Structure
Participants; interface/schema/protocol; inputs and outputs; guarantees; errors; compatibility and evolution.

## References and addressability
Architecture, Design, Requirements and Plan sections.

Use exact root-relative path, visible heading and verified anchor for registry references; use relative Markdown section links in documents. Preserve stable section identity where feasible. Pin actual retained revisions for historical reconstruction when necessary. See [registry contract](../../BATCH-REGISTRY.md).

## Lifecycle
Draft, Ready, Outdated; qualify proposed versus current. These are descriptive labels, not a state machine.

## Consumption
Create only when useful. Consume by selecting relevant sections, not indiscriminately loading whole documents. Keep canonical knowledge in its owning artifact; revise under the owning authority and make material supersession explicit. For shared contributions distinguish applicable scope; for historical records preserve prior context. Descriptive status is optional and not a state machine.

Spec, Executor and Validator consume affected interfaces and guarantees.

## Revision
Revise when interface, compatibility or a guarantee changes; identify affected consumers. For shared artifacts, identify affected sections and consumers; maintain historical locators where applicable.

## Constraints
Do not silently break guarantees; distinguish proposed from current contract.

Reference canonical schemas rather than duplicating them; describe semantics, errors, authorization and applicable guarantees.

Use concise Markdown and adaptable sections with verifiable references; never fabricate facts or fill irrelevant fields. Avoid duplication; size is proportional to the need.

## Completion
Consumers can identify the applicable contract and its limitations.

## Template
Use [TEMPLATE.md](TEMPLATE.md) selectively; headings may be extended as needed.
