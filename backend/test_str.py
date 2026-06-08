req_test_cases = '[{"input": [[1,2,3,1]], "expected": "true"}]'
try:
    test_runner = f"""
import json, traceback
def __run_tests():
    try:
        sol = Solution()
        test_cases = {req_test_cases}
        passed = 0
        for i, tc in enumerate(test_cases):
            inputs = tc['input']
            expected = tc['expected']
            ans = sol.solve(*inputs) if isinstance(inputs, list) else sol.solve(inputs)
            if str(ans) == str(expected):
                print(f"[PASS] Test Case {{i+1}}")
                passed += 1
            else:
                print(f"[FAIL] Test Case {{i+1}}: Expected {{expected}}, Got {{ans}}")
        print(f"\\nResult: {{passed}}/{{len(test_cases)}} Passed")
    except Exception as e:
        traceback.print_exc()

__run_tests()
"""
    print('SUCCESS')
except Exception as e:
    print('ERROR:', e)
