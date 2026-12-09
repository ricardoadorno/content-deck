# Content Requirements

## Model Guarantees
The representation has stable identity and preserves supported content fields.

## Format Compatibility
Import accepts the supported JSON shape; unsupported content is rejected explicitly. Export preserves supported fields on round trips. This commitment applies to NEED-002 and NEED-003.

## Editing Guarantees
Editing consumes the internal model. Invalid edits are rejected without losing the last valid state. Applies to NEED-004 and NEED-005.
