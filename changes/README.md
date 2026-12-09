# Transformation knowledge

Use `registry/batches.yaml` for processing references; use `refinement/` for shared or unassigned knowledge; create `CHG-<id>-<slug>/` for an individual transformation. Instantiate only the artifact templates needed from `../.agents/artifacts/`. Typical files are `change.md`, `problem.md`, `requirements.md`, `plan.md`, `specs/`, `tickets/`, and `evidence/`. Do not duplicate shared sections. See [registry contract](../.agents/BATCH-REGISTRY.md).


## Ownership and history
Investigation, Exploration and Handoff own Problem within their authority; Handoff owns Requirements; Engineering owns Plan and permanent knowledge; Spec owns Specs and Ticket scope; Executor owns Ticket progress and code within scope. Handoff, Engineering, Spec, Executor and Validator own their Change sections. Validator owns Evidence and Closure. Evidence may include `screenshots/`, `recordings/`, `tests/`, and `metrics/` inside `evidence/` when pertinent; keep large artifacts in durable external locations with references and exclude secrets. Preserve completed transformations as history. Do not create empty artifact instances for skipped roles.
