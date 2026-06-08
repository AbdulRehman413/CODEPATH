import subprocess, tempfile, os
final_code = '''class Solution:
    def solve(self, *args):
        return 1
def __run_tests():
    test_cases = [{"input": [[1, 2, 3, 1]], "expected": true}]
__run_tests()
'''
with tempfile.NamedTemporaryFile(suffix='.py', delete=False) as f:
    f.write(final_code.encode('utf-8'))
    temp_name = f.name
try:
    result = subprocess.run(['python', temp_name], capture_output=True, text=True, timeout=5)
    print('STDOUT:', repr(result.stdout))
    print('STDERR:', repr(result.stderr))
finally:
    os.remove(temp_name)
