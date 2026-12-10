#!/usr/bin/env python3
"""Normalize an explicitly selected Codex session JSONL without exporting prompts."""
import argparse
import json
import sys
from pathlib import Path

FIELDS = ('input_tokens', 'output_tokens', 'cached_input_tokens')


def normalize(path, session_id):
    last = None
    with Path(path).open(encoding='utf-8') as source:
        for number, line in enumerate(source, 1):
            try:
                record = json.loads(line)
            except json.JSONDecodeError:
                raise ValueError(f'invalid or partially written JSON on line {number}') from None
            payload = record.get('payload') if isinstance(record, dict) else None
            if not isinstance(payload, dict) or payload.get('type') != 'token_count':
                continue
            info = payload.get('info') or {}
            usage = info.get('total_token_usage') if isinstance(info, dict) else None
            if not isinstance(usage, dict):
                continue
            values = {key: usage.get(key) for key in FIELDS}
            if any(v is not None and (isinstance(v, bool) or not isinstance(v, int) or v < 0) for v in values.values()):
                raise ValueError(f'invalid token counter on line {number}')
            if last and any(values[k] is not None and last[k] is not None and values[k] < last[k] for k in FIELDS):
                raise ValueError('cumulative counter decreased; cannot safely normalize this file')
            last = values
    if last is None:
        raise ValueError('no cumulative token_count event found')
    return {'sessions': [{'id': session_id, **last}], 'notes': ['Last cumulative token_count from a user-selected JSONL. Cache semantics and correlation are not inferred.']}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('jsonl', type=Path)
    parser.add_argument('--id', required=True, help='non-sensitive session identifier')
    args = parser.parse_args()
    try:
        result = normalize(args.jsonl, args.id)
    except (OSError, ValueError) as error:
        print(f'Cannot normalize: {error}', file=sys.stderr)
        return 1
    json.dump(result, sys.stdout, indent=2)
    print()
    return 0


if __name__ == '__main__':
    sys.exit(main())
