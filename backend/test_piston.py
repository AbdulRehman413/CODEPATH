import requests

piston_req = {
    "language": "python",
    "version": "3.10.0",
    "files": [{"name": "main.py", "content": "test_cases = true"}]
}
r = requests.post("https://emkc.org/api/v2/piston/execute", json=piston_req)
print(r.status_code)
print(r.text)
