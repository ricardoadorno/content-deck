#!/usr/bin/env python3
"""Analyze optional external telemetry; never read or write ADE canonical artifacts."""
import argparse
import json
import sys
from collections import defaultdict
from pathlib import Path

METRICS = ('input_tokens', 'output_tokens', 'cached_input_tokens', 'wall_seconds', 'human_interventions')


def analyze(data):
    if not isinstance(data, dict) or not isinstance(data.get('sessions'), list):
        raise ValueError('input must contain a sessions array')
    totals = {metric: 0 for metric in METRICS}
    coverage = {metric: 0 for metric in METRICS}
    batches = defaultdict(set)
    changes = defaultdict(set)
    session_ids = set()
    runs = []
    for session in data['sessions']:
        if not isinstance(session, dict) or not isinstance(session.get('id'), str) or not session['id']:
            raise ValueError('each session requires a nonempty string id')
        ident = session['id']
        if ident in session_ids:
            raise ValueError(f'duplicate session id: {ident}')
        session_ids.add(ident)
        for key in ('batch_ids', 'change_ids'):
            if key in session and (not isinstance(session[key], list) or any(not isinstance(v, str) or not v for v in session[key])):
                raise ValueError(f'{ident}: {key} must be an array of nonempty strings')
        for metric in METRICS:
            value = session.get(metric)
            if value is None:
                continue
            if isinstance(value, bool) or not isinstance(value, (int, float)) or value < 0 or value != value or value == float('inf'):
                raise ValueError(f'{ident}: {metric} must be a nonnegative finite number')
            totals[metric] += value
            coverage[metric] += 1
        for batch in session.get('batch_ids', []):
            batches[batch].add(ident)
        for change in session.get('change_ids', []):
            changes[change].add(ident)
        runs.append({'id': ident, 'model': session.get('model'), 'batch_ids': session.get('batch_ids', []), 'change_ids': session.get('change_ids', [])})
    def attribution(groups, field):
        result = {}
        by_id = {s['id']: s for s in data['sessions']}
        for key, members in sorted(groups.items()):
            scoped = [by_id[i] for i in members]
            unambiguous = all(len(s.get(field, [])) == 1 and s.get('batch_attribution_complete' if field == 'batch_ids' else 'change_attribution_complete') is True for s in scoped)
            complete = all(s.get('input_tokens') is not None and s.get('output_tokens') is not None for s in scoped)
            result[key] = {'input_tokens': sum(s['input_tokens'] for s in scoped) if unambiguous and complete else None,
                           'output_tokens': sum(s['output_tokens'] for s in scoped) if unambiguous and complete else None,
                           'basis': 'explicitly complete exclusive correlations' if unambiguous and complete else 'unavailable: shared attribution or missing metrics'}
        return result
    per_session = [{key: session.get(key) for key in ('id', 'model', 'input_tokens', 'output_tokens', 'cached_input_tokens', 'wall_seconds', 'human_interventions', 'continuity', 'rework', 'quality', 'regressions', 'human_intervention_categories')} for session in data['sessions']]
    cache_ratio = None
    if data.get('cached_input_is_subset') is True and coverage['input_tokens'] == len(session_ids) and coverage['cached_input_tokens'] == len(session_ids) and totals['input_tokens'] > 0 and totals['cached_input_tokens'] <= totals['input_tokens']:
        cache_ratio = totals['cached_input_tokens'] / totals['input_tokens']
    continuity = {}
    for category in ('resume', 'respawn'):
        subset = [s for s in data['sessions'] if s.get('continuity') == category]
        if subset:
            continuity[category] = {'sessions': len(subset), 'input_tokens_observed': sum(s['input_tokens'] for s in subset if s.get('input_tokens') is not None), 'input_coverage': sum(s.get('input_tokens') is not None for s in subset), 'quality': [s['quality'] for s in subset if s.get('quality') is not None], 'regressions': [s['regressions'] for s in subset if s.get('regressions') is not None]}
    rework = [s for s in data['sessions'] if s.get('rework') is True]
    rework_input = sum(s['input_tokens'] for s in rework) if rework and all(s.get('input_tokens') is not None for s in rework) else None
    return {
        'continuity_observations': continuity,
        'rework_input_tokens_observed': rework_input,
        'elapsed_delivery_seconds': data.get('elapsed_delivery_seconds'),
        'per_session': per_session,
        'cache_hit_ratio': cache_ratio,
        'batch_attribution': attribution(batches, 'batch_ids'),
        'accepted_change_attribution': {key: value for key, value in attribution(changes, 'change_ids').items() if key in data.get('accepted_change_ids', [])},
        'sessions': len(session_ids),
        'totals': {key: totals[key] if coverage[key] else None for key in METRICS},
        'coverage': {key: {'reported': coverage[key], 'sessions': len(session_ids)} for key in METRICS},
        'batch_sessions': {key: sorted(value) for key, value in sorted(batches.items())},
        'change_sessions': {key: sorted(value) for key, value in sorted(changes.items())},
        'session_correlations': runs,
        'notes': [
            'Totals count each session once. Attribution is limited to explicitly correlated sessions with a single target and complete token counts; it may omit uncorrelated work.',
            'Missing metrics are excluded and shown by coverage; null totals mean no observations.',
            'Cache semantics and billing depend on the source runtime; no monetary cost is inferred.',
            'Correlations are supplied by the caller and are not independently verified.',
        ],
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('telemetry', type=Path, help='external JSON file; use only authorized data')
    args = parser.parse_args()
    try:
        with args.telemetry.open(encoding='utf-8') as source:
            result = analyze(json.load(source))
    except (OSError, ValueError, json.JSONDecodeError) as error:
        print(f'Cannot analyze telemetry: {error}', file=sys.stderr)
        return 1
    json.dump(result, sys.stdout, indent=2, ensure_ascii=False, allow_nan=False)
    print()
    return 0


if __name__ == '__main__':
    sys.exit(main())
