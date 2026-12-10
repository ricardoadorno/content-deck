# Content Problem

## Content Schema
NEED-001. Define an internal representation so content can be persisted and manipulated consistently.

## Import
NEED-002. Bring external structured content into the system.

## Export
NEED-003. Produce a portable representation of stored content.

## Editor
NEED-004. Edit the internal content without relying on its original external format.

## Editing Experience
NEED-005. Provide feedback for invalid operations and preserve user work on rejection.

## Shared Findings
Illustrative assumption: all five needs concern the same content domain. A canonical model may prevent divergent conversion and editing semantics. No actual system investigation was performed.

## Representation Alternatives
Illustrative options: preserve raw external formats and translate on every operation, or normalize to one internal model at import. The example assumes the latter was selected; this is not evidence of a real evaluation.
