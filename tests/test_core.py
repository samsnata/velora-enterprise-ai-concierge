import unittest
from src.core import Policy, Decision, respond
class Tests(unittest.TestCase):
    def test_tenant_isolation(self):
        result=respond("a","checkout", (Policy("b","p","Checkout at noon"),))
        self.assertEqual(result.decision,Decision.ABSTAIN)
    def test_staff_review(self):
        self.assertEqual(respond("a","refund booking",()).decision,Decision.REVIEW)
    def test_citation(self):
        self.assertEqual(respond("a","checkout",(Policy("a","p","Checkout at noon"),)).citations,("p",))
if __name__=="__main__": unittest.main()
