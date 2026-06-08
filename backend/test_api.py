import requests

req = {
    'code': 'class Solution:\n    def solve(self, *args):\n        return 1',
    'language': 'Python',
    'test_cases': '[{"input": [[1,2,3,1]], "expected": true}]'
}

r = requests.post('http://localhost:8000/execute', json=req)
print('STATUS:', r.status_code)
print('TEXT:', r.text)
