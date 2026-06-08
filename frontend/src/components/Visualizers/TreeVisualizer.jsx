import React, { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

// Simple Node class for BST representation
class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
    this.x = 0;
    this.y = 0;
  }
}

const TreeVisualizer = () => {
  const [root, setRoot] = useState(null);
  const [inputValue, setInputValue] = useState('');
  const [message, setMessage] = useState('Build a Binary Search Tree.');
  const [animatingValue, setAnimatingValue] = useState(null);
  const [nodesRenderData, setNodesRenderData] = useState([]);
  const [edgesRenderData, setEdgesRenderData] = useState([]);

  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  // Calculates positions for rendering nodes
  const updateTreeLayout = (node) => {
    if (!node) return { nodes: [], edges: [] };
    
    const nodes = [];
    const edges = [];
    const nodeRadius = 25;
    const verticalSpacing = 80;

    const traverse = (n, x, y, level, minX, maxX) => {
      if (!n) return;
      n.x = x;
      n.y = y;
      nodes.push(n);

      const offset = (maxX - minX) / 4;

      if (n.left) {
        const leftX = x - offset;
        const leftY = y + verticalSpacing;
        edges.push({ x1: x, y1: y + nodeRadius, x2: leftX, y2: leftY - nodeRadius });
        traverse(n.left, leftX, leftY, level + 1, minX, x);
      }
      if (n.right) {
        const rightX = x + offset;
        const rightY = y + verticalSpacing;
        edges.push({ x1: x, y1: y + nodeRadius, x2: rightX, y2: rightY - nodeRadius });
        traverse(n.right, rightX, rightY, level + 1, x, maxX);
      }
    };

    traverse(node, 400, 50, 0, 0, 800);
    return { nodes, edges };
  };

  const syncLayout = (currentRoot) => {
    const { nodes, edges } = updateTreeLayout(currentRoot);
    setNodesRenderData(nodes);
    setEdgesRenderData(edges);
    setRoot(currentRoot); // Trigger re-render
  };

  const handleInsert = async () => {
    const val = parseInt(inputValue);
    if (isNaN(val)) return setMessage('Enter a valid number.');
    
    setMessage(`Inserting ${val}...`);
    setInputValue('');

    if (!root) {
      const newNode = new TreeNode(val);
      syncLayout(newNode);
      setMessage(`Inserted ${val} as root.`);
      return;
    }

    let current = root;
    while (true) {
      setAnimatingValue(current.value);
      await sleep(600);

      if (val < current.value) {
        if (!current.left) {
          current.left = new TreeNode(val);
          break;
        }
        current = current.left;
      } else if (val > current.value) {
        if (!current.right) {
          current.right = new TreeNode(val);
          break;
        }
        current = current.right;
      } else {
        setMessage(`${val} already exists in the tree.`);
        setAnimatingValue(null);
        return;
      }
    }

    syncLayout(root);
    setAnimatingValue(val);
    setMessage(`Inserted ${val}.`);
    await sleep(600);
    setAnimatingValue(null);
  };

  const handleReset = () => {
    setRoot(null);
    setNodesRenderData([]);
    setEdgesRenderData([]);
    setMessage('Tree reset.');
  };

  return (
    <div className="visualizer-container">
      <div style={{ marginBottom: '24px', textAlign: 'center' }}>
        <h2 style={{ color: 'var(--text-color)', marginBottom: '8px' }}>Binary Search Tree</h2>
        <p style={{ color: 'var(--primary-color)', minHeight: '24px', fontWeight: 'bold' }}>{message}</p>
      </div>

      <div style={{
        position: 'relative',
        width: '100%',
        height: '400px',
        background: 'rgba(0,0,0,0.2)',
        borderRadius: '12px',
        border: '2px dashed var(--border-color)',
        overflow: 'hidden',
        marginBottom: '24px',
        display: 'flex',
        justifyContent: 'center'
      }}>
        <div style={{ position: 'relative', width: '800px', height: '100%' }}>
          {/* Render Edges */}
          <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
            {edgesRenderData.map((edge, idx) => (
              <line
                key={idx}
                x1={edge.x1}
                y1={edge.y1}
                x2={edge.x2}
                y2={edge.y2}
                stroke="var(--primary-color)"
                strokeWidth="3"
              />
            ))}
          </svg>

          {/* Render Nodes */}
          {nodesRenderData.map((node, idx) => (
            <div
              key={idx}
              style={{
                position: 'absolute',
                top: `${node.y - 25}px`,
                left: `${node.x - 25}px`,
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: animatingValue === node.value ? '#ef4444' : 'var(--bg-secondary)',
                border: `2px solid ${animatingValue === node.value ? '#ef4444' : 'var(--primary-color)'}`,
                color: animatingValue === node.value ? '#fff' : 'var(--text-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                fontSize: '1.2rem',
                boxShadow: animatingValue === node.value ? '0 0 15px #ef4444' : 'none',
                transform: animatingValue === node.value ? 'scale(1.2)' : 'scale(1)',
                transition: 'all 0.3s ease',
                zIndex: 10
              }}
            >
              {node.value}
            </div>
          ))}
          {nodesRenderData.length === 0 && (
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: 'var(--text-muted)' }}>
              Tree is empty
            </div>
          )}
        </div>
      </div>

      <div style={{
        display: 'flex',
        gap: '16px',
        justifyContent: 'center',
        background: 'var(--bg-secondary)',
        padding: '24px',
        borderRadius: '12px',
        border: '1px solid var(--border-color)'
      }}>
        <input
          type="number"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Node Value"
          style={{
            padding: '10px 16px',
            borderRadius: '8px',
            border: '1px solid var(--border-color)',
            background: 'var(--bg-primary)',
            color: 'var(--text-color)',
            width: '140px'
          }}
        />
        <button onClick={handleInsert} className="btn btn-primary">Insert</button>
        <button onClick={handleReset} className="btn" style={{ background: 'transparent', border: '1px solid #ef4444', color: '#ef4444' }}>Reset Tree</button>
      </div>

      {/* Theory Data Section */}
      <div style={{ background: 'var(--bg-secondary)', padding: '24px', borderRadius: '12px', marginTop: '32px' }}>
        <h4 style={{ marginTop: 0, color: 'var(--primary-color)' }}>Trees Theory</h4>
        <p style={{ lineHeight: '1.6', color: 'var(--text-color)' }}>
          A Tree is a non-linear data structure consisting of nodes connected by edges. It represents a hierarchical structure. A Binary Search Tree (BST) is a special type of binary tree where the left child of a node contains a value less than the node's value, and the right child contains a value greater than the node's value.
        </p>
        
        <div style={{ display: 'flex', gap: '24px', marginTop: '16px', marginBottom: '24px' }}>
          <div>
            <strong>Time Complexity (Access/Search):</strong> <span style={{ color: 'var(--accent-color)' }}>O(log n) average, O(n) worst</span>
          </div>
          <div>
            <strong>Time Complexity (Insert/Delete):</strong> <span style={{ color: 'var(--accent-color)' }}>O(log n) average, O(n) worst</span>
          </div>
        </div>

        <h5 style={{ marginBottom: '16px', color: 'var(--primary-color)' }}>Base Implementation (Python)</h5>
        <div style={{ borderRadius: '8px', overflow: 'hidden', border: '1px solid #333' }}>
          <SyntaxHighlighter 
            language="python" 
            style={vscDarkPlus}
            customStyle={{ margin: 0, padding: '16px', background: '#1e1e1e', fontSize: '14px' }}
          >
{`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

class BST:
    def __init__(self):
        self.root = None
        
    def insert(self, val):
        if not self.root:
            self.root = TreeNode(val)
            return
        
        curr = self.root
        while True:
            if val < curr.val:
                if not curr.left:
                    curr.left = TreeNode(val)
                    break
                curr = curr.left
            else:
                if not curr.right:
                    curr.right = TreeNode(val)
                    break
                curr = curr.right

    def inorder(self, root):
        if root:
            self.inorder(root.left)
            print(root.val)
            self.inorder(root.right)`}
          </SyntaxHighlighter>
        </div>
      </div>
    </div>
  );
};

export default TreeVisualizer;
