import importlib.util
import unittest
from pathlib import Path

spec = importlib.util.spec_from_file_location('analyze', Path(__file__).resolve().parents[1] / 'analyze.py')
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


class AnalyzeTest(unittest.TestCase):
    def test_shared_correlations_are_not_double_counted(self):
        report = module.analyze({'sessions': [
            {'id': 's1', 'input_tokens': 100, 'batch_ids': ['b1'], 'change_ids': ['c1', 'c2']},
            {'id': 's2', 'output_tokens': 7, 'batch_ids': ['b1'], 'change_ids': ['c2']},
        ]})
        self.assertEqual(report['totals']['input_tokens'], 100)
        self.assertEqual(report['totals']['output_tokens'], 7)
        self.assertIsNone(report['totals']['cached_input_tokens'])
        self.assertEqual(report['coverage']['input_tokens'], {'reported': 1, 'sessions': 2})
        self.assertEqual(report['change_sessions']['c2'], ['s1', 's2'])

    def test_invalid_sessions_are_rejected(self):
        for data in ({'sessions': [{'id': 'x'}, {'id': 'x'}]},
                     {'sessions': [{'id': 'x', 'input_tokens': -1}]},
                     {'sessions': [{'id': 'x', 'batch_ids': 'b1'}]}):
            with self.subTest(data=data), self.assertRaises(ValueError):
                module.analyze(data)


if __name__ == '__main__':
    unittest.main()

class AttributionTest(unittest.TestCase):
    def test_exclusive_attribution_and_cache_coverage(self):
        report = module.analyze({'cached_input_is_subset': True, 'accepted_change_ids':['c1'], 'sessions':[
            {'id':'a','batch_attribution_complete':True,'change_attribution_complete':True,'batch_ids':['b1'],'change_ids':['c1'], 'input_tokens':100,'output_tokens':10,'cached_input_tokens':80},
            {'id':'b','batch_ids':['b2','b3'],'change_ids':['c2','c3'], 'input_tokens':20,'output_tokens':2,'cached_input_tokens':10},
        ]})
        self.assertEqual(report['cache_hit_ratio'], .75)
        self.assertEqual(report['batch_attribution']['b1']['input_tokens'], 100)
        self.assertIsNone(report['batch_attribution']['b2']['input_tokens'])
        self.assertEqual(report['accepted_change_attribution']['c1']['output_tokens'], 10)
        self.assertNotIn('c2', report['accepted_change_attribution'])
