# ADE 1.5 — consolidation notes

This package semantically merges the supplied ADE 1.0 ZIP and the initial English ADE 1.5 ZIP. It restores the original agent identity/frontmatter, role-specific boundaries and handoffs, artifact-specific lifecycle/consumption/revision guidance, annotated templates, upstream source paths and acquisition guidance, documentation entry points and portability notes. It retains dynamic contextual composition, shared artifact knowledge, YAML Batch Registry, precise section references, cumulative lineage and individual closure.

Intentional changes to 1.0: a Run can span several transformations; an investigation may precede a Change; a Batch is a processing occurrence, not a delivery boundary; shared refinement can be located outside Change directories; historic provenance and operational dependencies are separate. No one-to-one Need/Run/Change constraint is restored.

Implementation choices: central YAML registry initially, optional partitioning; stable Need/Batch identifiers; root-relative YAML locators and relative Markdown links; canonical artifacts rather than copied session snapshots; no automatic enforcement. Agent frontmatter identifies contracts but is not a universal native runtime schema.

Limitations: upstream originals are not bundled and inherited upstream paths/runtime documentation were not externally revalidated. No multiagent runtime, external publication, actual evidence, or execution experiment was performed. Examples describe hypothetical operations and do not claim executed tests or delivery. Historical exact reconstruction requires retained revisions, not just mutable paths. Static package checks do not demonstrate agent behavior.
