import json
import os
from sqlalchemy.orm import Session
from database import SessionLocal, engine
import models

# Drop and recreate tables to wipe data
models.Base.metadata.drop_all(bind=engine)
models.Base.metadata.create_all(bind=engine)

import re

def get_method_name(title):
    words = ''.join(c for c in title if c.isalnum() or c.isspace()).split()
    if not words:
        return "solve"
    return words[0].lower() + ''.join(w.capitalize() for w in words[1:])

def generate_starter(title, examples_list):
    method_name = get_method_name(title)
    
    first_example_input = examples_list[0][0]
    var_names = re.findall(r'([a-zA-Z0-9_]+)\s*=', first_example_input)
    
    if not var_names:
        var_names = ["arg1"]
        
    py_args = ", ".join(var_names)
    js_args = ", ".join(var_names)
    cpp_args = ", ".join(f"int {v}" for v in var_names) # Default to int for statically typed
    java_args = ", ".join(f"int {v}" for v in var_names)
    go_args = ", ".join(f"{v} int" for v in var_names)
    
    return json.dumps({
        "Python": f"class Solution:\n    def {method_name}(self, {py_args}):\n        pass\n",
        "JavaScript": f"class Solution {{\n    {method_name}({js_args}) {{\n        \n    }}\n}}\n",
        "C++": f"class Solution {{\npublic:\n    void {method_name}({cpp_args}) {{\n        // Write your code here\n    }}\n}};\n",
        "Java": f"class Solution {{\n    public void {method_name}({java_args}) {{\n        // Write your code here\n    }}\n}}\n",
        "Go": f"func {method_name}({go_args}) {{\n    // Write your code here\n}}\n"
    })

def make_desc(body, time_c, space_c):
    return f"{body}\n\n### Complexity Requirements\n- **Time Complexity:** `O({time_c})`\n- **Space Complexity:** `O({space_c})`\n\n### Notes & Edge Cases\n- Ensure you handle empty arrays or edge cases properly.\n- Be mindful of integer overflow in certain languages.\n"

def create_problem(title, diff, link, topic_id, desc_body, t_c, s_c, examples_list, testcases_list):
    # examples_list: [ (input_str, expected_str), ... ]
    # testcases_list: [ (input_json_array, expected_json), ... ]
    examples = [{"input": ex[0], "output": ex[1]} for ex in examples_list]
    test_cases = [{"input": tc[0], "expected": tc[1]} for tc in testcases_list]
    return models.Problem(
        title=title,
        difficulty=diff,
        link=link,
        topic_id=topic_id,
        description=make_desc(desc_body, t_c, s_c),
        constraints="- `1 <= input.length <= 10^5`\n- `-10^9 <= input[i] <= 10^9`",
        examples=json.dumps(examples),
        starter_code=generate_starter(title, examples_list),
        test_cases=json.dumps(test_cases)
    )

def seed_data():
    db = SessionLocal()
    
    topics_data = [
        "Arrays & Hashmaps", "Two Pointers", "Stacks & Queues", 
        "Binary Search", "Linked Lists", "Sorting", 
        "Trees", "Graphs", "Dynamic Programming", "Backtracking"
    ]

    topic_objs = {}
    for i, t_name in enumerate(topics_data):
        t = models.Topic(name=t_name, order_index=i+1)
        db.add(t)
        db.commit()
        db.refresh(t)
        topic_objs[t_name] = t.id

    problems_data = [
        # Arrays & Hashmaps
        ("Contains Duplicate", "Easy", "#", "Arrays & Hashmaps", 
         "Given an integer array `nums`, return `true` if any value appears **at least twice** in the array, and return `false` if every element is distinct. This is a classic question to test your knowledge of Hash Sets.",
         "N", "N",
         [("nums = [1,2,3,1]", "true")],
         [([[1,2,3,1]], True), ([[1,2,3,4]], False)]),
        
        ("Valid Anagram", "Easy", "#", "Arrays & Hashmaps", 
         "Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise. An Anagram is a word formed by rearranging the letters of a different word or phrase.",
         "N", "1", # Array of size 26
         [("s = 'anagram', t = 'nagaram'", "true")],
         [([["a","n","a","g","r","a","m"], ["n","a","g","a","r","a","m"]], True)]),
        
        ("Two Sum", "Easy", "#", "Arrays & Hashmaps", 
         "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`. You may assume that each input would have **exactly one solution**, and you may not use the same element twice.",
         "N", "N",
         [("nums = [2,7,11,15], target = 9", "[0,1]")],
         [([[2,7,11,15], 9], [0,1])]),
         
        ("Group Anagrams", "Medium", "#", "Arrays & Hashmaps", 
         "Given an array of strings `strs`, group the anagrams together. You can return the answer in any order.",
         "N * K log K", "N * K",
         [("strs = ['eat','tea','tan','ate','nat','bat']", "[['bat'],['nat','tan'],['ate','eat','tea']]")],
         [([["eat","tea","tan","ate","nat","bat"]], [["eat","tea","ate"],["tan","nat"],["bat"]])]),

        # Two Pointers
        ("Valid Palindrome", "Easy", "#", "Two Pointers", 
         "A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.",
         "N", "1",
         [("s = 'A man, a plan, a canal: Panama'", "true")],
         [([["A man, a plan, a canal: Panama"]], True)]),
         
        ("Two Sum II", "Medium", "#", "Two Pointers", 
         "Given a 1-indexed array of integers `numbers` that is already sorted in non-decreasing order, find two numbers such that they add up to a specific `target` number.",
         "N", "1",
         [("numbers = [2,7,11,15], target = 9", "[1,2]")],
         [([[2,7,11,15], 9], [1,2])]),
         
        ("3Sum", "Medium", "#", "Two Pointers", 
         "Return all the triplets `[nums[i], nums[j], nums[k]]` such that `i != j`, `i != k`, and `j != k`, and `nums[i] + nums[j] + nums[k] == 0`. Notice that the solution set must not contain duplicate triplets.",
         "N^2", "1",
         [("nums = [-1,0,1,2,-1,-4]", "[[-1,-1,2],[-1,0,1]]")],
         [([[-1,0,1,2,-1,-4]], [[-1,-1,2],[-1,0,1]])]),
         
        ("Container With Most Water", "Medium", "#", "Two Pointers", 
         "You are given an integer array `height` of length `n`. Find two lines that together with the x-axis form a container, such that the container contains the most water.",
         "N", "1",
         [("height = [1,8,6,2,5,4,8,3,7]", "49")],
         [([[1,8,6,2,5,4,8,3,7]], 49)]),

        # Stacks & Queues
        ("Valid Parentheses", "Easy", "#", "Stacks & Queues", 
         "Given a string `s` containing just the characters `(`, `)`, `{`, `}`, `[` and `]`, determine if the input string is valid.",
         "N", "N",
         [("s = '()[]{}'", "true")],
         [([["()[]{}"]], True), ([["(]"]], False)]),
         
        ("Evaluate Reverse Polish Notation", "Medium", "#", "Stacks & Queues", 
         "Evaluate the value of an arithmetic expression in Reverse Polish Notation. Valid operators are `+`, `-`, `*`, and `/`.",
         "N", "N",
         [("tokens = ['2','1','+','3','*']", "9")],
         [([["2","1","+","3","*"]], 9)]),
         
        ("Generate Parentheses", "Medium", "#", "Stacks & Queues", 
         "Given `n` pairs of parentheses, write a function to generate all combinations of well-formed parentheses.",
         "4^N / sqrt(N)", "N",
         [("n = 3", "['((()))','(()())','(())()','()(())','()()()']")],
         [([3], ["((()))","(()())","(())()","()(())","()()()"])]),
         
        ("Daily Temperatures", "Medium", "#", "Stacks & Queues", 
         "Given an array of integers `temperatures` represents the daily temperatures, return an array `answer` such that `answer[i]` is the number of days you have to wait after the `ith` day to get a warmer temperature.",
         "N", "N",
         [("temperatures = [73,74,75,71,69,72,76,73]", "[1,1,4,2,1,1,0,0]")],
         [([[73,74,75,71,69,72,76,73]], [1,1,4,2,1,1,0,0])]),

        # Binary Search
        ("Binary Search", "Easy", "#", "Binary Search", 
         "Given an array of integers `nums` which is sorted in ascending order, and an integer `target`, write a function to search `target` in `nums`.",
         "log N", "1",
         [("nums = [-1,0,3,5,9,12], target = 9", "4")],
         [([[-1,0,3,5,9,12], 9], 4)]),
         
        ("Search a 2D Matrix", "Medium", "#", "Binary Search", 
         "Write an efficient algorithm that searches for a value in an `m x n` matrix. This matrix has properties: Integers in each row are sorted from left to right. The first integer of each row is greater than the last integer of the previous row.",
         "log(M * N)", "1",
         [("matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3", "true")],
         [([[[1,3,5,7],[10,11,16,20],[23,30,34,60]], 3], True)]),
         
        ("Koko Eating Bananas", "Medium", "#", "Binary Search", 
         "Return the minimum integer `k` such that Koko can eat all the bananas within `h` hours.",
         "N log M", "1",
         [("piles = [3,6,7,11], h = 8", "4")],
         [([[3,6,7,11], 8], 4)]),
         
        ("Find Minimum in Rotated Sorted Array", "Medium", "#", "Binary Search", 
         "Given the sorted rotated array `nums` of unique elements, return the minimum element of this array.",
         "log N", "1",
         [("nums = [3,4,5,1,2]", "1")],
         [([[3,4,5,1,2]], 1)]),

        # Linked Lists
        ("Reverse Linked List", "Easy", "#", "Linked Lists", 
         "Given the `head` of a singly linked list, reverse the list, and return the reversed list. (Note: For this environment, arrays are used to represent Linked Lists).",
         "N", "1",
         [("head = [1,2,3,4,5]", "[5,4,3,2,1]")],
         [([[1,2,3,4,5]], [5,4,3,2,1])]),
         
        ("Merge Two Sorted Lists", "Easy", "#", "Linked Lists", 
         "Merge the two lists in a one sorted list. The list should be made by splicing together the nodes of the first two lists.",
         "N + M", "1",
         [("list1 = [1,2,4], list2 = [1,3,4]", "[1,1,2,3,4,4]")],
         [([[1,2,4], [1,3,4]], [1,1,2,3,4,4])]),
         
        ("Reorder List", "Medium", "#", "Linked Lists", 
         "Reorder the list to be on the following form: `L0 → Ln → L1 → Ln-1 → L2 → Ln-2 → ...`",
         "N", "1",
         [("head = [1,2,3,4]", "[1,4,2,3]")],
         [([[1,2,3,4]], [1,4,2,3])]),
         
        ("Linked List Cycle", "Easy", "#", "Linked Lists", 
         "Given `head`, the head of a linked list, determine if the linked list has a cycle in it.",
         "N", "1",
         [("head = [3,2,0,-4]", "true")],
         [([[3,2,0,-4]], True)]),

        # Sorting
        ("Merge Sort (Sort an Array)", "Medium", "#", "Sorting", 
         "Given an array of integers `nums`, sort the array in ascending order and return it.",
         "N log N", "N",
         [("nums = [5,2,3,1]", "[1,2,3,5]")],
         [([[5,2,3,1]], [1,2,3,5])]),
         
        ("Kth Largest Element", "Medium", "#", "Sorting", 
         "Given an integer array `nums` and an integer `k`, return the `kth` largest element in the array.",
         "N", "1",
         [("nums = [3,2,1,5,6,4], k = 2", "5")],
         [([[3,2,1,5,6,4], 2], 5)]),
         
        ("Sort Colors", "Medium", "#", "Sorting", 
         "Given an array `nums` with `n` objects colored red, white, or blue, sort them in-place so that objects of the same color are adjacent.",
         "N", "1",
         [("nums = [2,0,2,1,1,0]", "[0,0,1,1,2,2]")],
         [([[2,0,2,1,1,0]], [0,0,1,1,2,2])]),
         
        ("Largest Number", "Medium", "#", "Sorting", 
         "Given a list of non-negative integers `nums`, arrange them such that they form the largest number and return it.",
         "N log N", "N",
         [("nums = [3,30,34,5,9]", "'9534330'")],
         [([[3,30,34,5,9]], "9534330")]),

        # Trees
        ("Invert Binary Tree", "Easy", "#", "Trees", 
         "Given the `root` of a binary tree, invert the tree, and return its root. (Inputs passed as flat arrays for simplicity).",
         "N", "N",
         [("root = [4,2,7,1,3,6,9]", "[4,7,2,9,6,3,1]")],
         [([[4,2,7,1,3,6,9]], [4,7,2,9,6,3,1])]),
         
        ("Maximum Depth of Binary Tree", "Easy", "#", "Trees", 
         "Given the `root` of a binary tree, return its maximum depth.",
         "N", "N",
         [("root = [3,9,20,null,null,15,7]", "3")],
         [([[3,9,20,None,None,15,7]], 3)]),
         
        ("Same Tree", "Easy", "#", "Trees", 
         "Given the roots of two binary trees `p` and `q`, write a function to check if they are the same or not.",
         "N", "N",
         [("p = [1,2,3], q = [1,2,3]", "true")],
         [([[1,2,3], [1,2,3]], True)]),
         
        ("Balanced Binary Tree", "Easy", "#", "Trees", 
         "Given a binary tree, determine if it is height-balanced.",
         "N", "N",
         [("root = [3,9,20,null,null,15,7]", "true")],
         [([[3,9,20,None,None,15,7]], True)]),

        # Graphs
        ("Number of Islands", "Medium", "#", "Graphs", 
         "Given an `m x n` 2D binary grid `grid` which represents a map of '1's (land) and '0's (water), return the number of islands.",
         "M * N", "M * N",
         [("grid = [['1','1','0','0','0'],['1','1','0','0','0'],['0','0','1','0','0'],['0','0','0','1','1']]", "3")],
         [([[['1','1','0','0','0'],['1','1','0','0','0'],['0','0','1','0','0'],['0','0','0','1','1']]], 3)]),
         
        ("Max Area of Island", "Medium", "#", "Graphs", 
         "Return the maximum area of an island in `grid`. If there is no island, return `0`.",
         "M * N", "M * N",
         [("grid = [[0,0,1,0,0],[0,0,0,0,0],[0,1,1,0,1],[0,1,0,0,1]]", "4")],
         [([[[0,0,1,0,0],[0,0,0,0,0],[0,1,1,0,1],[0,1,0,0,1]]], 4)]),
         
        ("Clone Graph", "Medium", "#", "Graphs", 
         "Return a deep copy (clone) of the graph. Adjacency list representation is used.",
         "V + E", "V",
         [("adjList = [[2,4],[1,3],[2,4],[1,3]]", "[[2,4],[1,3],[2,4],[1,3]]")],
         [([[[2,4],[1,3],[2,4],[1,3]]], [[2,4],[1,3],[2,4],[1,3]])]),
         
        ("Course Schedule", "Medium", "#", "Graphs", 
         "Return `true` if you can finish all courses. Otherwise, return `false`.",
         "V + E", "V + E",
         [("numCourses = 2, prerequisites = [[1,0]]", "true")],
         [([2, [[1,0]]], True)]),

        # Dynamic Programming
        ("Climbing Stairs", "Easy", "#", "Dynamic Programming", 
         "You are climbing a staircase. It takes `n` steps to reach the top. Each time you can either climb `1` or `2` steps. In how many distinct ways can you climb to the top?",
         "N", "1",
         [("n = 2", "2"), ("n = 3", "3")],
         [([2], 2), ([3], 3)]),
         
        ("Min Cost Climbing Stairs", "Easy", "#", "Dynamic Programming", 
         "You are given an integer array `cost` where `cost[i]` is the cost of `ith` step on a staircase. Return the minimum cost to reach the top of the floor.",
         "N", "1",
         [("cost = [10,15,20]", "15")],
         [([[10,15,20]], 15)]),
         
        ("House Robber", "Medium", "#", "Dynamic Programming", 
         "Given an integer array `nums` representing the amount of money of each house, return the maximum amount of money you can rob tonight without alerting the police.",
         "N", "1",
         [("nums = [1,2,3,1]", "4")],
         [([[1,2,3,1]], 4)]),
         
        ("Longest Palindromic Substring", "Medium", "#", "Dynamic Programming", 
         "Given a string `s`, return the longest palindromic substring in `s`.",
         "N^2", "1",
         [("s = 'babad'", "'bab'")],
         [([["babad"]], "bab")]),

        # Backtracking
        ("Subsets", "Medium", "#", "Backtracking", 
         "Given an integer array `nums` of unique elements, return all possible subsets (the power set).",
         "N * 2^N", "N",
         [("nums = [1,2,3]", "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]")],
         [([[1,2,3]], [[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]])]),
         
        ("Combination Sum", "Medium", "#", "Backtracking", 
         "Given an array of distinct integers `candidates` and a target integer `target`, return a list of all unique combinations of `candidates` where the chosen numbers sum to `target`.",
         "2^Target", "Target",
         [("candidates = [2,3,6,7], target = 7", "[[2,2,3],[7]]")],
         [([[2,3,6,7], 7], [[2,2,3],[7]])]),
         
        ("Permutations", "Medium", "#", "Backtracking", 
         "Given an array `nums` of distinct integers, return all the possible permutations.",
         "N! * N", "N",
         [("nums = [1,2,3]", "[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]")],
         [([[1,2,3]], [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]])]),
         
        ("Word Search", "Medium", "#", "Backtracking", 
         "Given an `m x n` grid of characters `board` and a string `word`, return `true` if `word` exists in the grid.",
         "N * M * 3^L", "L",
         [("board = [['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], word = 'ABCCED'", "true")],
         [([[['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], 'ABCCED'], True)])
    ]

    for p in problems_data:
        db.add(create_problem(p[0], p[1], p[2], topic_objs[p[3]], p[4], p[5], p[6], p[7], p[8]))
        
    db.commit()
    print("Database seeded with 10 topics and 40 highly detailed classic problems.")
    db.close()

if __name__ == "__main__":
    seed_data()
