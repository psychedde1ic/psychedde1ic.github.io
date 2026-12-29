"""Offline regression tests: python -m unittest discover -s .governance."""
import copy
import json
import unittest
from validate import ROOT, REPOSITORY, unique_object, validate

class PolicyTests(unittest.TestCase):
    def setUp(self):
        self.policy = json.loads((ROOT / "policy.json").read_text(encoding="utf-8"),
                                 object_pairs_hook=unique_object)

    def test_valid(self):
        validate(self.policy, REPOSITORY)

    def test_mutations(self):
        for key, value in {
            "schema_version": True, "default_authority": "allow",
            "independent_review_required": 1, "open_source_first": False,
            "approval_required": [], "controls": ["GOV-01"] * 10,
            "evidence_required": [], "risk_levels": {},
            "repository": "other", "enforcement": "active",
            "status": "approved", "policy_version": "latest",
            "unexpected": True,
        }.items():
            with self.subTest(key=key):
                candidate = copy.deepcopy(self.policy)
                candidate[key] = value
                with self.assertRaises(ValueError):
                    validate(candidate, REPOSITORY)

    def test_missing_keys(self):
        for key in self.policy:
            with self.subTest(key=key):
                candidate = copy.deepcopy(self.policy)
                del candidate[key]
                with self.assertRaises(ValueError):
                    validate(candidate, REPOSITORY)

    def test_duplicate_json_key(self):
        with self.assertRaises(ValueError):
            json.loads('{"status":"advisory","status":"approved"}',
                       object_pairs_hook=unique_object)

if __name__ == "__main__":
    unittest.main()
