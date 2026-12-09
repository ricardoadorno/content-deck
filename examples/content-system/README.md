# Example — content system

This is a hypothetical documentation scenario, not executed software engineering. No software was implemented or tested. The registry project root is this directory. Nine processing records illustrate different memberships, three individual Changes, a bounded execution blocker and an independent blocked verdict. Handoff initializes Changes after earlier groupings. The Editor inherits a contract from an Engineering Batch in which its own needs did not participate.

Start with [Import and Export](changes/CHG-002-import-export/change.md). Follow its direct Plan and Contract references. Inspect BATCH-005 in [the registry](changes/registry/batches.yaml): it references both Model and Import/Export Plans and the shared contract. See [Editor](changes/CHG-003-editor/change.md) for inherited lineage and independent scope. BATCH-005 does not list Editor as a participant; the Editor lineage identifies its later consumption.

BATCH-008 illustrates processing Model and Import/Export Tickets together without combining their scopes. BATCH-009 independently considers Model only; the absence of an evaluated revision/environment yields a hypothetical Blocked verdict. Import/Export is not automatically validated; Editor is deferred. No fabricated acceptance, results or publication. Current locators are not pinned historical revisions.

See [revision and independent delivery scenarios](SCENARIOS.md) for worked examples of shared decision revision, historical reconstruction, shared evidence and distinct verdicts. Do not import example requirements or records into a live repository.
