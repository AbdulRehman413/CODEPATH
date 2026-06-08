import React, { useState, useRef, useEffect } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

const GraphVisualizer = () => {
  // Define a fixed graph structure for visualization
  const initialNodes = [
    { id: 0, x: 200, y: 100 },
    { id: 1, x: 100, y: 200 },
    { id: 2, x: 300, y: 200 },
    { id: 3, x: 50, y: 300 },
    { id: 4, x: 150, y: 300 },
    { id: 5, x: 250, y: 300 },
    { id: 6, x: 350, y: 300 },
  ];

  const initialEdges = [
    { from: 0, to: 1 },
    { from: 0, to: 2 },
    { from: 1, to: 3 },
    { from: 1, to: 4 },
    { from: 2, to: 5 },
    { from: 2, to: 6 },
    { from: 4, to: 5 } // Create a cycle/cross-edge
  ];

  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);
  const [visitedNodes, setVisitedNodes] = useState(new Set());
  const [activeNode, setActiveNode] = useState(null);
  const [message, setMessage] = useState('Select an algorithm to visualize.');
  const [isRunning, setIsRunning] = useState(false);

  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const getAdjacencyList = () => {
    const adj = {};
    nodes.forEach(n => adj[n.id] = []);
    edges.forEach(e => {
      adj[e.from].push(e.to);
      adj[e.to].push(e.from); // Undirected graph
    });
    return adj;
  };

  const handleBFS = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setVisitedNodes(new Set());
    setMessage('Starting BFS traversal...');
    
    const adj = getAdjacencyList();
    const visited = new Set();
    const queue = [0];
    visited.add(0);

    while (queue.length > 0) {
      const current = queue.shift();
      setActiveNode(current);
      setMessage(`Visiting Node ${current}`);
      await sleep(800);
      
      setVisitedNodes(prev => new Set(prev).add(current));

      for (let neighbor of adj[current]) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    setActiveNode(null);
    setMessage('BFS Traversal Complete!');
    setIsRunning(false);
  };

  const handleDFS = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setVisitedNodes(new Set());
    setMessage('Starting DFS traversal...');

    const adj = getAdjacencyList();
    const visited = new Set();
    
    const dfs = async (node) => {
      visited.add(node);
      setActiveNode(node);
      setMessage(`Visiting Node ${node}`);
      await sleep(800);
      
      setVisitedNodes(prev => new Set(prev).add(node));

      for (let neighbor of adj[node]) {
        if (!visited.has(neighbor)) {
          await dfs(neighbor);
        }
      }
    };

    await dfs(0);

    setActiveNode(null);
    setMessage('DFS Traversal Complete!');
    setIsRunning(false);
  };

  const handleReset = () => {
    if (isRunning) return;
    setVisitedNodes(new Set());
    setActiveNode(null);
    setMessage('Graph reset.');
  };

  return (
    <div className="visualizer-container">
      <div style={{ marginBottom: '24px', textAlign: 'center' }}>
        <h2 style={{ color: 'var(--text-color)', marginBottom: '8px' }}>Graph Traversal</h2>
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
        {/* Container for centering */}
        <div style={{ position: 'relative', width: '400px', height: '100%' }}>
          {/* Render Edges */}
          <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
            {edges.map((edge, idx) => {
              const fromNode = nodes.find(n => n.id === edge.from);
              const toNode = nodes.find(n => n.id === edge.to);
              const isVisited = visitedNodes.has(edge.from) && visitedNodes.has(edge.to);
              
              return (
                <line
                  key={idx}
                  x1={fromNode.x}
                  y1={fromNode.y}
                  x2={toNode.x}
                  y2={toNode.y}
                  stroke={isVisited ? 'var(--primary-color)' : 'var(--text-muted)'}
                  strokeWidth="3"
                  style={{ transition: 'stroke 0.5s ease' }}
                />
              );
            })}
          </svg>

          {/* Render Nodes */}
          {nodes.map((node) => {
            const isVisited = visitedNodes.has(node.id);
            const isActive = activeNode === node.id;
            
            let bg = 'var(--bg-secondary)';
            let border = 'var(--text-muted)';
            
            if (isActive) {
              bg = '#ef4444';
              border = '#ef4444';
            } else if (isVisited) {
              bg = 'var(--primary-color)';
              border = 'var(--primary-color)';
            }

            return (
              <div
                key={node.id}
                style={{
                  position: 'absolute',
                  top: `${node.y - 20}px`,
                  left: `${node.x - 20}px`,
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: bg,
                  border: `2px solid ${border}`,
                  color: isVisited || isActive ? '#fff' : 'var(--text-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  boxShadow: isActive ? '0 0 15px #ef4444' : (isVisited ? '0 0 10px var(--primary-color)' : 'none'),
                  transform: isActive ? 'scale(1.2)' : 'scale(1)',
                  transition: 'all 0.3s ease',
                  zIndex: 10
                }}
              >
                {node.id}
              </div>
            );
          })}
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
        <button onClick={handleBFS} disabled={isRunning} className="btn btn-primary" style={{ opacity: isRunning ? 0.5 : 1 }}>
          Run BFS
        </button>
        <button onClick={handleDFS} disabled={isRunning} className="btn btn-primary" style={{ opacity: isRunning ? 0.5 : 1 }}>
          Run DFS
        </button>
        <button onClick={handleReset} disabled={isRunning} className="btn" style={{ background: 'transparent', border: '1px solid #ef4444', color: '#ef4444', opacity: isRunning ? 0.5 : 1 }}>
          Reset Graph
        </button>
      </div>

      {/* Theory Data Section */}
      <div style={{ background: 'var(--bg-secondary)', padding: '24px', borderRadius: '12px', marginTop: '32px' }}>
        <h4 style={{ marginTop: 0, color: 'var(--primary-color)' }}>Graphs Theory</h4>
        <p style={{ lineHeight: '1.6', color: 'var(--text-color)' }}>
          A Graph is a non-linear data structure consisting of vertices (or nodes) and edges. Graphs can be directed or undirected, weighted or unweighted. They are used to represent networks like city roads, social media connections, or computer networks. Breadth-First Search (BFS) and Depth-First Search (DFS) are common algorithms to traverse or search in a graph.
        </p>
        
        <div style={{ display: 'flex', gap: '24px', marginTop: '16px', marginBottom: '24px' }}>
          <div>
            <strong>Time Complexity (Traversal):</strong> <span style={{ color: 'var(--accent-color)' }}>O(V + E)</span>
          </div>
          <div>
            <strong>Space Complexity:</strong> <span style={{ color: 'var(--accent-color)' }}>O(V)</span>
          </div>
        </div>

        <h5 style={{ marginBottom: '16px', color: 'var(--primary-color)' }}>Base Implementation (Python)</h5>
        <div style={{ borderRadius: '8px', overflow: 'hidden', border: '1px solid #333' }}>
          <SyntaxHighlighter 
            language="python" 
            style={vscDarkPlus}
            customStyle={{ margin: 0, padding: '16px', background: '#1e1e1e', fontSize: '14px' }}
          >
{`class Graph:
    def __init__(self):
        self.adj_list = {}
        
    def add_vertex(self, vertex):
        if vertex not in self.adj_list:
            self.adj_list[vertex] = []
            
    def add_edge(self, v1, v2):
        if v1 in self.adj_list and v2 in self.adj_list:
            self.adj_list[v1].append(v2)
            self.adj_list[v2].append(v1) # For undirected graph
            
    def bfs(self, start):
        visited = set()
        queue = [start]
        visited.add(start)
        
        while queue:
            vertex = queue.pop(0)
            print(vertex, end=" ")
            for neighbor in self.adj_list[vertex]:
                if neighbor not in visited:
                    visited.add(neighbor)
                    queue.append(neighbor)
                    
    def dfs(self, start, visited=None):
        if visited is None:
            visited = set()
        visited.add(start)
        print(start, end=" ")
        
        for neighbor in self.adj_list[start]:
            if neighbor not in visited:
                self.dfs(neighbor, visited)`}
          </SyntaxHighlighter>
        </div>
      </div>
    </div>
  );
};

export default GraphVisualizer;
