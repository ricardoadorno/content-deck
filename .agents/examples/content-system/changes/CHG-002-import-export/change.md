# CHG-002 — Import and Export

## Identity

- ID: CHG-002

- Needs: NEED-002 [Import](../refinement/problems/PRB-001-content.md#import), NEED-003 [Export](../refinement/problems/PRB-001-content.md#export)

- Status: Blocked (hypothetical scenario)

## Context

### Intention and Scope

Implement only import and export.

### Current Decisions and Constraints

[Content Representation Contract](../../docs/contracts/content-model.md#content-representation-contract) is a proposed shared contract.

### Operational Dependencies

[CHG-001 Content Model](../CHG-001-content-model/change.md#identity) must supply the model before this Change can be accepted.

### Artifact References

- [Format Compatibility](../refinement/requirements/REQ-001-content.md#format-compatibility)
- [Conversion Strategy](plan.md#conversion-strategy)
- [Content Representation Contract](../../docs/contracts/content-model.md#content-representation-contract)
- [Normalization Mechanism](specs/main.md#normalization-mechanism)
- [Implementation Scope](tickets/TKT-001.md#implementation-scope)

### Contextual Lineage

| Registry path and Batch ID | Agent | Relation | Relevant artifact section links |
|---|---|---|---|
| [Registry](../registry/batches.yaml) / BATCH-001 | investigation | co-refined | [Import](../refinement/problems/PRB-001-content.md#import), [Export](../refinement/problems/PRB-001-content.md#export) |
| [Registry](../registry/batches.yaml) / BATCH-002 | exploration | co-refined | [Representation Alternatives](../refinement/problems/PRB-001-content.md#representation-alternatives) |
| [Registry](../registry/batches.yaml) / BATCH-004 | handoff | co-refined | [Format Compatibility](../refinement/requirements/REQ-001-content.md#format-compatibility) |
| [Registry](../registry/batches.yaml) / BATCH-005 | engineering | co-refined | [Conversion Strategy](plan.md#conversion-strategy), [Content Representation Contract](../../docs/contracts/content-model.md#content-representation-contract) |
| [Registry](../registry/batches.yaml) / BATCH-007 | spec | co-refined | [Normalization Mechanism](specs/main.md#normalization-mechanism) |
| [Registry](../registry/batches.yaml) / BATCH-008 | execution | co-refined | [Execution](#execution), [Ticket progress](tickets/TKT-001.md#progress-and-results) |

## Transformation Record

### Problem & Requirements

[Format Compatibility](../refinement/requirements/REQ-001-content.md#format-compatibility)

### Engineering

[Conversion Strategy](plan.md#conversion-strategy)

### Specification

[Normalization Mechanism](specs/main.md#normalization-mechanism); [Implementation Scope](tickets/TKT-001.md#implementation-scope)

### Execution

Hypothetical execution attempt BATCH-008: implementation workspace is unavailable. No code or tests claimed. See [Ticket progress](tickets/TKT-001.md#progress-and-results).

### Validation

Not evaluated.

## Evidence

No evidence: this is a fictional documentation example.

## Closure

Open; execution blocked. No independent verdict, commit or pull request. The model prerequisite remains unresolved.
