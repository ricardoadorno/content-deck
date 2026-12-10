# Change Artifact Contract

## Purpose
Delimit, contextualize and record an individual software transformation, including its cumulative lineage and evidence.

## Semantics and scope
One independently evaluated transformation; multiple needs and Batches may contribute.

Distinguish current context, contributions, lineage, revision impacts, evidence and individual closure. Record material divergence and affected operations, with links to the owning decision and its resolution.

## Ownership
Handoff, Engineering, Spec, Executor and Validator write their own sections; Investigation and Exploration do not write directly.

## Structure
Identity; current context; direct artifact references; contextual lineage; transformation record; evidence; closure.

## References and addressability
Need identities and section locators; Batch registry path + ID + relation + contribution sections; actual dependencies and applicable revisions.

Use exact root-relative path, visible heading and verified anchor for registry references; use relative Markdown section links in documents. Preserve stable section identity where feasible. Pin actual retained revisions for historical reconstruction when necessary. See [registry contract](../../BATCH-REGISTRY.md).

## Lifecycle
Draft, Ready, Blocked, Outdated, Completed as useful; Accepted/Revision/Blocked is a distinct validation verdict. These are descriptive labels, not a state machine.

## Consumption
Create only when useful. Consume by selecting relevant sections, not indiscriminately loading whole documents. Keep canonical knowledge in its owning artifact; revise under the owning authority and make material supersession explicit. For shared contributions distinguish applicable scope; for historical records preserve prior context. Descriptive status is optional and not a state machine.

Distribute only concise current Context by default. Read record/evidence selectively; Validator uses independent context.

## Revision
Revise current Context when a material decision or situation changes; preserve superseded decisions as history. Return changes to the owner. Delivered transformations retain historical identity; new software modifications normally require new Changes. For shared artifacts, identify affected sections and consumers; maintain historical locators where applicable.

## Constraints
Do not make a Batch a delivery boundary. Preserve historical integrity; no full session transcript; no duplication of canonical knowledge. Validator independently evaluates and closes; commit/PR only with authorization.

Context is budgeted per project/session; if unspecified, use concise summaries and links without losing essential facts. Complete Evidence is outside this budget. First authorized writer initializes identity and Problem references. Each writer owns its own record and corresponding Context only. Store large evidence in evidence/ or durable external references; exclude secrets. Record the evaluated revision and actual publication status. Accepted does not mean delivered if publication is blocked.

Use concise Markdown and adaptable sections with verifiable references; never fabricate facts or fill irrelevant fields. Avoid duplication; size is proportional to the need.

## Evaluation and evidence
Record the criteria, evaluated software state, conditions, evidence references, limitations and verdict together. For uncommitted work retain a recoverable snapshot or revalidate an identifiable revision; a base commit alone does not identify the working tree. Reconsider only claims materially affected by later changes. Distinguish commitment, materialization, acceptance, integration and availability.

## Completion
Validator records an individual verdict: Accepted only with sufficient evidence; Revision when a responsible owner must revise; Blocked when an impediment or insufficient evidence prevents acceptance. Closure records the actual verdict and separate publication status; a blocked publication is not delivery.

## Template
Use [TEMPLATE.md](TEMPLATE.md) selectively; headings may be extended as needed.
