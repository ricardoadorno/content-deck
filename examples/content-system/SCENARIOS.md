# Further collaboration scenarios

These are conditional examples, not performed runs or evidence. The registry in this example remains the nine-record scenario described in its README.

## Shared decision revision

Suppose implementation of the importer reveals that the proposed representation contract needs an explicit version field. The Executor records the discovery in the relevant Ticket and Change Execution section and returns the strategic decision to Engineering. Engineering processes Schema and Import together, considering Editor as related context. It identifies the existing [contract section](docs/contracts/content-model.md#content-representation-contract), [model strategy](changes/CHG-001-content-model/plan.md#canonical-content-model), and [conversion strategy](changes/CHG-002-import-export/plan.md#conversion-strategy). If the revision affects Editor, Engineering also reviews [editing operations](changes/CHG-003-editor/plan.md#editing-operations), without making Editor's implementation part of the current scope. If intent changes, return to Handoff.

After authorized revisions, a new Batch record would reference the revised sections as `operation: updated`, with new lineage entries in affected Changes. The historical BATCH-005 membership is not rewritten. A later delivered model requiring modification gets a new Change; its old Change remains historical. A still-active importer absorbs only the applicable current decision; affected Specs/Tickets return to their owner for review. Do not insert proposed records until actual contributions exist.

## Historical reconstruction

For a current reconstruction, follow the current section links. For a historical reconstruction of BATCH-005, use the actual retained input and output revisions recorded with those locators (for example the Git object ID of the earlier artifact version, if available). A locator with no revision cannot establish what the section contained at processing time. This package has no actual Git history for the hypothetical project; no fabricated hashes are provided.

## Independent delivery and shared evidence

Suppose the model is implemented and independently Accepted. With authorization the Validator publishes the model Change alone. Import/Export then becomes eligible to implement its dependent scope. The Editor may still be deferred. A later authorized validation session can evaluate Import/Export and Editor using the same immutable integration test report if both implementations are present in the evaluated revision. Store the report once in the appropriate owning Change's Evidence section, with actual command, environment, revision, outcomes and limits. Link the exact section from the other Change, identifying which assertions support its verdict. Do not treat shared evidence as shared acceptance: Import/Export can be Accepted while Editor is Revision or Blocked. A publication blocker is independent of technical acceptance. A later material implementation change requires re-verification of affected claims. This example deliberately contains no claimed test output or PR.
