import importlib.util
import json
import tempfile
import unittest
from pathlib import Path

spec = importlib.util.spec_from_file_location('codex_jsonl', Path(__file__).resolve().parents[1] / 'codex_jsonl.py')
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


def event(n):
    return json.dumps({'payload': {'type':'token_count', 'info':{'total_token_usage':{'input_tokens':n, 'output_tokens':5, 'cached_input_tokens':n//2}}}})


class AdapterTest(unittest.TestCase):
    def test_cumulative_not_summed_and_private_messages_not_exported(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / 'session.jsonl'
            path.write_text(json.dumps({'payload': {'secret':'private'}}) + '\n' + event(10) + '\n' + event(20))
            output = module.normalize(path, 'sample')
            self.assertEqual(output['sessions'][0]['input_tokens'], 20)
            self.assertNotIn('private', json.dumps(output))

    def test_reject_reset_and_partial(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / 'session.jsonl'
            for contents in (event(20) + '\n' + event(10), event(20) + '\n{'):
                path.write_text(contents)
                with self.assertRaises(ValueError): module.normalize(path, 'sample')
