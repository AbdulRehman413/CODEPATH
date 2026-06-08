import React, { useState } from 'react';
import { ChevronDown, CheckCircle2, Circle, ExternalLink, Briefcase, Award, Sparkles, Target, Building2 } from 'lucide-react';

const sheetData = [
  {
    id: "topic-arrays",
    topic: "Arrays & Hashing",
    problems: [
      { id: 1, title: "Two Sum", difficulty: "Easy", link: "https://leetcode.com/problems/two-sum/" },
      { id: 2, title: "Valid Anagram", difficulty: "Easy", link: "https://leetcode.com/problems/valid-anagram/" },
      { id: 3, title: "Contains Duplicate", difficulty: "Easy", link: "https://leetcode.com/problems/contains-duplicate/" },
      { id: 4, title: "Group Anagrams", difficulty: "Medium", link: "https://leetcode.com/problems/group-anagrams/" },
      { id: 5, title: "Top K Frequent Elements", difficulty: "Medium", link: "https://leetcode.com/problems/top-k-frequent-elements/" },
      { id: 6, title: "Product of Array Except Self", difficulty: "Medium", link: "https://leetcode.com/problems/product-of-array-except-self/" },
      { id: 7, title: "Valid Sudoku", difficulty: "Medium", link: "https://leetcode.com/problems/valid-sudoku/" },
      { id: 8, title: "Longest Consecutive Sequence", difficulty: "Medium", link: "https://leetcode.com/problems/longest-consecutive-sequence/" },
    ]
  },
  {
    id: "topic-pointers",
    topic: "Two Pointers",
    problems: [
      { id: 9, title: "Valid Palindrome", difficulty: "Easy", link: "https://leetcode.com/problems/valid-palindrome/" },
      { id: 10, title: "Two Sum II", difficulty: "Medium", link: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/" },
      { id: 11, title: "3Sum", difficulty: "Medium", link: "https://leetcode.com/problems/3sum/" },
      { id: 12, title: "Container With Most Water", difficulty: "Medium", link: "https://leetcode.com/problems/container-with-most-water/" },
      { id: 13, title: "Trapping Rain Water", difficulty: "Hard", link: "https://leetcode.com/problems/trapping-rain-water/" },
    ]
  },
  {
    id: "topic-sliding",
    topic: "Sliding Window",
    problems: [
      { id: 14, title: "Best Time to Buy and Sell Stock", difficulty: "Easy", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
      { id: 15, title: "Longest Substring Without Repeating Characters", difficulty: "Medium", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
      { id: 16, title: "Longest Repeating Character Replacement", difficulty: "Medium", link: "https://leetcode.com/problems/longest-repeating-character-replacement/" },
      { id: 17, title: "Permutation in String", difficulty: "Medium", link: "https://leetcode.com/problems/permutation-in-string/" },
      { id: 18, title: "Minimum Window Substring", difficulty: "Hard", link: "https://leetcode.com/problems/minimum-window-substring/" },
      { id: 19, title: "Sliding Window Maximum", difficulty: "Hard", link: "https://leetcode.com/problems/sliding-window-maximum/" },
    ]
  },
  {
    id: "topic-stack",
    topic: "Stack",
    problems: [
      { id: 20, title: "Valid Parentheses", difficulty: "Easy", link: "https://leetcode.com/problems/valid-parentheses/" },
      { id: 21, title: "Min Stack", difficulty: "Medium", link: "https://leetcode.com/problems/min-stack/" },
      { id: 22, title: "Evaluate Reverse Polish Notation", difficulty: "Medium", link: "https://leetcode.com/problems/evaluate-reverse-polish-notation/" },
      { id: 23, title: "Generate Parentheses", difficulty: "Medium", link: "https://leetcode.com/problems/generate-parentheses/" },
      { id: 24, title: "Daily Temperatures", difficulty: "Medium", link: "https://leetcode.com/problems/daily-temperatures/" },
      { id: 25, title: "Car Fleet", difficulty: "Medium", link: "https://leetcode.com/problems/car-fleet/" },
      { id: 26, title: "Largest Rectangle in Histogram", difficulty: "Hard", link: "https://leetcode.com/problems/largest-rectangle-in-histogram/" },
    ]
  },
  {
    id: "topic-binary",
    topic: "Binary Search",
    problems: [
      { id: 27, title: "Binary Search", difficulty: "Easy", link: "https://leetcode.com/problems/binary-search/" },
      { id: 28, title: "Search a 2D Matrix", difficulty: "Medium", link: "https://leetcode.com/problems/search-a-2d-matrix/" },
      { id: 29, title: "Koko Eating Bananas", difficulty: "Medium", link: "https://leetcode.com/problems/koko-eating-bananas/" },
      { id: 30, title: "Find Minimum in Rotated Sorted Array", difficulty: "Medium", link: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/" },
      { id: 31, title: "Search in Rotated Sorted Array", difficulty: "Medium", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
      { id: 32, title: "Median of Two Sorted Arrays", difficulty: "Hard", link: "https://leetcode.com/problems/median-of-two-sorted-arrays/" },
    ]
  },
  {
    id: "topic-linked",
    topic: "Linked List",
    problems: [
      { id: 33, title: "Reverse Linked List", difficulty: "Easy", link: "https://leetcode.com/problems/reverse-linked-list/" },
      { id: 34, title: "Merge Two Sorted Lists", difficulty: "Easy", link: "https://leetcode.com/problems/merge-two-sorted-lists/" },
      { id: 35, title: "Reorder List", difficulty: "Medium", link: "https://leetcode.com/problems/reorder-list/" },
      { id: 36, title: "Remove Nth Node From End of List", difficulty: "Medium", link: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/" },
      { id: 37, title: "Copy List with Random Pointer", difficulty: "Medium", link: "https://leetcode.com/problems/copy-list-with-random-pointer/" },
      { id: 38, title: "Add Two Numbers", difficulty: "Medium", link: "https://leetcode.com/problems/add-two-numbers/" },
      { id: 39, title: "Linked List Cycle", difficulty: "Easy", link: "https://leetcode.com/problems/linked-list-cycle/" },
      { id: 40, title: "Merge k Sorted Lists", difficulty: "Hard", link: "https://leetcode.com/problems/merge-k-sorted-lists/" },
      { id: 41, title: "Reverse Nodes in k-Group", difficulty: "Hard", link: "https://leetcode.com/problems/reverse-nodes-in-k-group/" },
    ]
  },
  {
    id: "topic-trees",
    topic: "Trees",
    problems: [
      { id: 42, title: "Invert Binary Tree", difficulty: "Easy", link: "https://leetcode.com/problems/invert-binary-tree/" },
      { id: 43, title: "Maximum Depth of Binary Tree", difficulty: "Easy", link: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
      { id: 44, title: "Diameter of Binary Tree", difficulty: "Easy", link: "https://leetcode.com/problems/diameter-of-binary-tree/" },
      { id: 45, title: "Balanced Binary Tree", difficulty: "Easy", link: "https://leetcode.com/problems/balanced-binary-tree/" },
      { id: 46, title: "Same Tree", difficulty: "Easy", link: "https://leetcode.com/problems/same-tree/" },
      { id: 47, title: "Subtree of Another Tree", difficulty: "Easy", link: "https://leetcode.com/problems/subtree-of-another-tree/" },
      { id: 48, title: "Lowest Common Ancestor of a BST", difficulty: "Medium", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/" },
      { id: 49, title: "Binary Tree Level Order Traversal", difficulty: "Medium", link: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
      { id: 50, title: "Validate Binary Search Tree", difficulty: "Medium", link: "https://leetcode.com/problems/validate-binary-search-tree/" },
      { id: 51, title: "Kth Smallest Element in a BST", difficulty: "Medium", link: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/" },
      { id: 52, title: "Construct Binary Tree from Preorder and Inorder Traversal", difficulty: "Medium", link: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/" },
      { id: 53, title: "Binary Tree Maximum Path Sum", difficulty: "Hard", link: "https://leetcode.com/problems/binary-tree-maximum-path-sum/" },
      { id: 54, title: "Serialize and Deserialize Binary Tree", difficulty: "Hard", link: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/" },
    ]
  },
  {
    id: "topic-heap",
    topic: "Heap / Priority Queue",
    problems: [
      { id: 55, title: "Kth Largest Element in a Stream", difficulty: "Easy", link: "https://leetcode.com/problems/kth-largest-element-in-a-stream/" },
      { id: 56, title: "Last Stone Weight", difficulty: "Easy", link: "https://leetcode.com/problems/last-stone-weight/" },
      { id: 57, title: "K Closest Points to Origin", difficulty: "Medium", link: "https://leetcode.com/problems/k-closest-points-to-origin/" },
      { id: 58, title: "Kth Largest Element in an Array", difficulty: "Medium", link: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
      { id: 59, title: "Task Scheduler", difficulty: "Medium", link: "https://leetcode.com/problems/task-scheduler/" },
      { id: 60, title: "Design Twitter", difficulty: "Medium", link: "https://leetcode.com/problems/design-twitter/" },
      { id: 61, title: "Find Median from Data Stream", difficulty: "Hard", link: "https://leetcode.com/problems/find-median-from-data-stream/" },
    ]
  },
  {
    id: "topic-backtracking",
    topic: "Backtracking",
    problems: [
      { id: 62, title: "Subsets", difficulty: "Medium", link: "https://leetcode.com/problems/subsets/" },
      { id: 63, title: "Combination Sum", difficulty: "Medium", link: "https://leetcode.com/problems/combination-sum/" },
      { id: 64, title: "Permutations", difficulty: "Medium", link: "https://leetcode.com/problems/permutations/" },
      { id: 65, title: "Subsets II", difficulty: "Medium", link: "https://leetcode.com/problems/subsets-ii/" },
      { id: 66, title: "Combination Sum II", difficulty: "Medium", link: "https://leetcode.com/problems/combination-sum-ii/" },
      { id: 67, title: "Word Search", difficulty: "Medium", link: "https://leetcode.com/problems/word-search/" },
      { id: 68, title: "Palindrome Partitioning", difficulty: "Medium", link: "https://leetcode.com/problems/palindrome-partitioning/" },
      { id: 69, title: "Letter Combinations of a Phone Number", difficulty: "Medium", link: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/" },
      { id: 70, title: "N-Queens", difficulty: "Hard", link: "https://leetcode.com/problems/n-queens/" },
    ]
  },
  {
    id: "topic-graphs",
    topic: "Graphs",
    problems: [
      { id: 71, title: "Number of Islands", difficulty: "Medium", link: "https://leetcode.com/problems/number-of-islands/" },
      { id: 72, title: "Max Area of Island", difficulty: "Medium", link: "https://leetcode.com/problems/max-area-of-island/" },
      { id: 73, title: "Clone Graph", difficulty: "Medium", link: "https://leetcode.com/problems/clone-graph/" },
      { id: 74, title: "Walls and Gates", difficulty: "Medium", link: "https://leetcode.com/problems/walls-and-gates/" },
      { id: 75, title: "Rotting Oranges", difficulty: "Medium", link: "https://leetcode.com/problems/rotting-oranges/" },
      { id: 76, title: "Course Schedule", difficulty: "Medium", link: "https://leetcode.com/problems/course-schedule/" },
      { id: 77, title: "Course Schedule II", difficulty: "Medium", link: "https://leetcode.com/problems/course-schedule-ii/" },
      { id: 78, title: "Redundant Connection", difficulty: "Medium", link: "https://leetcode.com/problems/redundant-connection/" },
      { id: 79, title: "Word Ladder", difficulty: "Hard", link: "https://leetcode.com/problems/word-ladder/" },
    ]
  },
  {
    id: "topic-dp",
    topic: "1-D Dynamic Programming",
    problems: [
      { id: 80, title: "Climbing Stairs", difficulty: "Easy", link: "https://leetcode.com/problems/climbing-stairs/" },
      { id: 81, title: "Min Cost Climbing Stairs", difficulty: "Easy", link: "https://leetcode.com/problems/min-cost-climbing-stairs/" },
      { id: 82, title: "House Robber", difficulty: "Medium", link: "https://leetcode.com/problems/house-robber/" },
      { id: 83, title: "House Robber II", difficulty: "Medium", link: "https://leetcode.com/problems/house-robber-ii/" },
      { id: 84, title: "Longest Palindromic Substring", difficulty: "Medium", link: "https://leetcode.com/problems/longest-palindromic-substring/" },
      { id: 85, title: "Palindromic Substrings", difficulty: "Medium", link: "https://leetcode.com/problems/palindromic-substrings/" },
      { id: 86, title: "Decode Ways", difficulty: "Medium", link: "https://leetcode.com/problems/decode-ways/" },
      { id: 87, title: "Coin Change", difficulty: "Medium", link: "https://leetcode.com/problems/coin-change/" },
      { id: 88, title: "Maximum Product Subarray", difficulty: "Medium", link: "https://leetcode.com/problems/maximum-product-subarray/" },
      { id: 89, title: "Word Break", difficulty: "Medium", link: "https://leetcode.com/problems/word-break/" },
      { id: 90, title: "Longest Increasing Subsequence", difficulty: "Medium", link: "https://leetcode.com/problems/longest-increasing-subsequence/" },
      { id: 91, title: "Partition Equal Subset Sum", difficulty: "Medium", link: "https://leetcode.com/problems/partition-equal-subset-sum/" },
    ]
  }
];

const DifficultyBadge = ({ level }) => {
  const colors = {
    "Easy": { bg: "rgba(16, 185, 129, 0.1)", text: "#10b981", border: "rgba(16, 185, 129, 0.2)" },
    "Medium": { bg: "rgba(245, 158, 11, 0.1)", text: "#f59e0b", border: "rgba(245, 158, 11, 0.2)" },
    "Hard": { bg: "rgba(239, 68, 68, 0.1)", text: "#ef4444", border: "rgba(239, 68, 68, 0.2)" },
  };
  const { bg, text, border } = colors[level] || colors["Easy"];
  
  return (
    <span style={{
      padding: '4px 10px',
      borderRadius: '6px',
      background: bg,
      color: text,
      border: `1px solid ${border}`,
      fontSize: '0.8rem',
      fontWeight: '600'
    }}>
      {level}
    </span>
  );
};

const TopicAccordion = ({ topicData, isOpen, toggleOpen, solvedSet, toggleSolved }) => {
  const solvedCount = topicData.problems.filter(p => solvedSet.has(p.id)).length;
  const totalCount = topicData.problems.length;
  const progressPercent = Math.round((solvedCount / totalCount) * 100) || 0;

  return (
    <div className="glass-panel" style={{ marginBottom: '20px', padding: '0', overflow: 'hidden' }}>
      {/* Accordion Header */}
      <div 
        onClick={toggleOpen}
        style={{ 
          padding: '24px', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          cursor: 'pointer',
          background: isOpen ? 'rgba(255, 255, 255, 0.03)' : 'transparent',
          borderBottom: isOpen ? '1px solid var(--border-color)' : 'none',
          transition: 'all 0.3s ease'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <ChevronDown 
            size={20} 
            color="var(--text-muted)" 
            style={{ 
              transform: isOpen ? 'rotate(180deg)' : 'rotate(-90deg)',
              transition: 'transform 0.3s ease'
            }} 
          />
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: '0 0 6px 0', color: 'var(--text-color)' }}>
              {topicData.topic}
            </h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '150px', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{ 
                  height: '100%', 
                  width: `${progressPercent}%`, 
                  background: 'linear-gradient(90deg, var(--primary-color), var(--accent-color))',
                  transition: 'width 0.5s ease'
                }}></div>
              </div>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{solvedCount} / {totalCount} Solved</span>
            </div>
          </div>
        </div>
      </div>

      {/* Accordion Body */}
      <div style={{ 
        maxHeight: isOpen ? '2000px' : '0px', 
        overflow: 'hidden', 
        transition: 'max-height 0.4s ease-in-out',
        opacity: isOpen ? 1 : 0
      }}>
        <div style={{ padding: '0' }}>
          {/* Table Header */}
          <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr 100px 120px', padding: '16px 24px', background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid var(--border-color)', fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: '600' }}>
            <div style={{ textAlign: 'center' }}>Status</div>
            <div>Problem</div>
            <div>Difficulty</div>
            <div style={{ textAlign: 'center' }}>Practice</div>
          </div>
          
          {/* Table Rows */}
          {topicData.problems.map((problem, idx) => {
            const isSolved = solvedSet.has(problem.id);
            return (
              <div key={problem.id} style={{ 
                display: 'grid', 
                gridTemplateColumns: '60px 1fr 100px 120px', 
                padding: '16px 24px', 
                borderBottom: idx === topicData.problems.length - 1 ? 'none' : '1px solid var(--border-color)',
                alignItems: 'center',
                background: isSolved ? 'rgba(16, 185, 129, 0.03)' : 'transparent',
                transition: 'background 0.3s ease'
              }}>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <button 
                    onClick={(e) => { e.stopPropagation(); toggleSolved(problem.id); }}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    {isSolved ? (
                      <CheckCircle2 size={24} color="#10b981" />
                    ) : (
                      <Circle size={24} color="var(--border-color)" />
                    )}
                  </button>
                </div>
                
                <div style={{ fontWeight: '500', color: isSolved ? 'var(--text-muted)' : 'var(--text-color)', textDecoration: isSolved ? 'line-through' : 'none' }}>
                  {problem.title}
                </div>
                
                <div>
                  <DifficultyBadge level={problem.difficulty} />
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <a 
                    href={problem.link} 
                    target="_blank" 
                    rel="noreferrer"
                    style={{ 
                      display: 'inline-flex', 
                      alignItems: 'center', 
                      gap: '6px', 
                      padding: '6px 12px', 
                      background: 'var(--primary-color)', 
                      color: 'white', 
                      borderRadius: '8px', 
                      fontSize: '0.85rem',
                      fontWeight: '600',
                      textDecoration: 'none',
                      transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 4px 10px rgba(59, 130, 246, 0.4)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    Solve <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const Jobs = () => {
  const [openTopics, setOpenTopics] = useState({ "topic-arrays": true });
  const [solvedSet, setSolvedSet] = useState(new Set());

  const toggleTopic = (id) => {
    setOpenTopics(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSolved = (id) => {
    setSolvedSet(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const totalProblems = sheetData.reduce((acc, curr) => acc + curr.problems.length, 0);
  const totalSolved = solvedSet.size;
  const overallProgress = Math.round((totalSolved / totalProblems) * 100) || 0;

  return (
    <div className="animate-fade-in container" style={{ maxWidth: '1000px', margin: '0 auto', paddingBottom: '60px' }}>
      
      {/* Hero / Intro Section */}
      <div style={{ textAlign: 'center', marginBottom: '60px', marginTop: '20px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '70px', height: '70px', borderRadius: '20px', background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.2), rgba(139, 92, 246, 0.2))', marginBottom: '24px', border: '1px solid rgba(236, 72, 153, 0.3)', boxShadow: '0 0 30px rgba(236, 72, 153, 0.2)' }}>
          <Briefcase size={36} color="var(--secondary-accent)" />
        </div>
        <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '16px', letterSpacing: '-1px' }}>
          Job Ready Interview Sheet
        </h1>
        
        {/* Intro text explaining FAANG importance */}
        <div style={{ 
          background: 'rgba(255,255,255,0.02)', 
          border: '1px solid var(--border-color)', 
          borderRadius: '16px', 
          padding: '32px',
          maxWidth: '800px',
          margin: '0 auto',
          textAlign: 'left',
          boxShadow: '0 10px 40px rgba(0,0,0,0.2)'
        }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.25rem', color: 'var(--primary-color)', marginBottom: '16px', fontWeight: 'bold' }}>
            <Building2 size={24} /> Why These Specific Questions?
          </h3>
          <p style={{ color: 'var(--text-color)', fontSize: '1.1rem', lineHeight: '1.7', marginBottom: '16px' }}>
            This is not just a random list of coding problems. It is a highly curated, battle-tested collection of the <strong>exact patterns and algorithms</strong> most frequently asked by <span style={{ color: 'var(--secondary-accent)', fontWeight: 'bold' }}>FAANG (Facebook, Amazon, Apple, Netflix, Google)</span> and other top-tier tech companies.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '24px' }}>
            <div style={{ display: 'flex', gap: '12px' }}>
              <Target size={24} color="#10b981" />
              <div>
                <strong style={{ display: 'block', color: 'white', marginBottom: '4px' }}>Targeted Patterns</strong>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Mastering these 90+ problems teaches you the underlying patterns to solve thousands of others.</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <Sparkles size={24} color="#f59e0b" />
              <div>
                <strong style={{ display: 'block', color: 'white', marginBottom: '4px' }}>High ROI</strong>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>These questions offer the highest Return On Investment for the time you spend studying.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Global Progress */}
      <div className="glass-panel" style={{ marginBottom: '40px', padding: '24px', display: 'flex', alignItems: 'center', gap: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
            <Award size={24} color="#10b981" />
          </div>
          <div>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: '600' }}>Overall Progress</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--text-color)' }}>{overallProgress}%</div>
          </div>
        </div>
        
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem', fontWeight: '500' }}>
            <span>{totalSolved} Solved</span>
            <span style={{ color: 'var(--text-muted)' }}>{totalProblems} Total</span>
          </div>
          <div style={{ width: '100%', height: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '5px', overflow: 'hidden' }}>
            <div style={{ 
              height: '100%', 
              width: `${overallProgress}%`, 
              background: 'linear-gradient(90deg, #10b981, #059669)',
              transition: 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
            }}></div>
          </div>
        </div>
      </div>

      {/* Topic List */}
      <div>
        {sheetData.map((topicData) => (
          <TopicAccordion 
            key={topicData.id}
            topicData={topicData}
            isOpen={openTopics[topicData.id]}
            toggleOpen={() => toggleTopic(topicData.id)}
            solvedSet={solvedSet}
            toggleSolved={toggleSolved}
          />
        ))}
      </div>
    </div>
  );
};

export default Jobs;
