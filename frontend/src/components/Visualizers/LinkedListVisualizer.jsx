import React, { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

const LinkedListVisualizer = () => {
  const [nodes, setNodes] = useState([10, 20, 30]);
  const [inputValue, setInputValue] = useState('');
  const [message, setMessage] = useState('Select an operation below.');
  const [animatingIndex, setAnimatingIndex] = useState(null);

  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const handleInsertHead = async () => {
    const val = parseInt(inputValue);
    if (isNaN(val)) return setMessage('Enter a valid number.');
    
    setMessage(`Inserting ${val} at Head...`);
    const newNodes = [val, ...nodes];
    setNodes(newNodes);
    setAnimatingIndex(0);
    
    await sleep(800);
    setAnimatingIndex(null);
    setMessage(`Inserted ${val} at Head.`);
    setInputValue('');
  };

  const handleInsertTail = async () => {
    const val = parseInt(inputValue);
    if (isNaN(val)) return setMessage('Enter a valid number.');
    
    setMessage(`Inserting ${val} at Tail...`);
    const newNodes = [...nodes, val];
    setNodes(newNodes);
    setAnimatingIndex(newNodes.length - 1);
    
    await sleep(800);
    setAnimatingIndex(null);
    setMessage(`Inserted ${val} at Tail.`);
    setInputValue('');
  };

  const handleDeleteHead = async () => {
    if (nodes.length === 0) return setMessage('List is empty!');
    
    setMessage(`Deleting Head...`);
    setAnimatingIndex(0);
    await sleep(600);
    
    const newNodes = [...nodes];
    newNodes.shift();
    setNodes(newNodes);
    setAnimatingIndex(null);
    setMessage('Deleted Head node.');
  };

  const handleDeleteTail = async () => {
    if (nodes.length === 0) return setMessage('List is empty!');
    
    setMessage(`Deleting Tail...`);
    setAnimatingIndex(nodes.length - 1);
    await sleep(600);
    
    const newNodes = [...nodes];
    newNodes.pop();
    setNodes(newNodes);
    setAnimatingIndex(null);
    setMessage('Deleted Tail node.');
  };

  return (
    <div className="visualizer-container">
      <div style={{ marginBottom: '24px', textAlign: 'center' }}>
        <h2 style={{ color: 'var(--text-color)', marginBottom: '8px' }}>Singly Linked List</h2>
        <p style={{ color: 'var(--primary-color)', minHeight: '24px', fontWeight: 'bold' }}>{message}</p>
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '200px',
        marginBottom: '32px',
        overflowX: 'auto',
        padding: '20px'
      }}>
        {nodes.length === 0 && <div style={{ color: 'var(--text-muted)' }}>List is empty.</div>}
        {nodes.map((val, idx) => (
          <React.Fragment key={idx}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              {idx === 0 && <span style={{ color: 'var(--primary-color)', fontSize: '0.8rem', fontWeight: 'bold' }}>HEAD</span>}
              <div style={{
                display: 'flex',
                border: `2px solid ${animatingIndex === idx ? '#ef4444' : 'var(--primary-color)'}`,
                borderRadius: '8px',
                overflow: 'hidden',
                boxShadow: animatingIndex === idx ? '0 0 15px #ef4444' : 'none',
                transform: animatingIndex === idx ? 'scale(1.1)' : 'scale(1)',
                transition: 'all 0.3s ease',
              }}>
                <div style={{
                  padding: '16px 24px',
                  background: 'var(--bg-secondary)',
                  color: 'var(--text-color)',
                  fontWeight: 'bold',
                  fontSize: '1.2rem',
                  borderRight: '2px solid var(--border-color)'
                }}>
                  {val}
                </div>
                <div style={{
                  padding: '16px',
                  background: 'var(--bg-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--text-muted)' }}></div>
                </div>
              </div>
              {idx === nodes.length - 1 && <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>TAIL</span>}
            </div>

            {/* Pointer arrow to next node or null */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              color: 'var(--primary-color)',
              margin: '0 16px',
              fontSize: '1.5rem'
            }}>
              {idx < nodes.length - 1 ? '→' : <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>→ null</span>}
            </div>
          </React.Fragment>
        ))}
      </div>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        alignItems: 'center',
        background: 'var(--bg-secondary)',
        padding: '24px',
        borderRadius: '12px',
        border: '1px solid var(--border-color)'
      }}>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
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
          <button onClick={handleInsertHead} className="btn btn-primary">Insert Head</button>
          <button onClick={handleInsertTail} className="btn" style={{ background: 'var(--bg-primary)', border: '1px solid var(--primary-color)', color: 'var(--primary-color)' }}>Insert Tail</button>
        </div>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <button onClick={handleDeleteHead} className="btn" style={{ background: '#ef4444', color: '#fff' }}>Del Head</button>
          <button onClick={handleDeleteTail} className="btn" style={{ background: '#ef4444', color: '#fff' }}>Del Tail</button>
        </div>
      </div>

      {/* Theory Data Section */}
      <div style={{ background: 'var(--bg-secondary)', padding: '24px', borderRadius: '12px', marginTop: '32px' }}>
        <h4 style={{ marginTop: 0, color: 'var(--primary-color)' }}>Linked List Theory</h4>
        <p style={{ lineHeight: '1.6', color: 'var(--text-color)' }}>
          A Linked List is a linear data structure where elements are not stored at contiguous memory locations. Instead, the elements are linked using pointers. Each element (called a Node) contains the data itself and a reference (or link) to the next node in the sequence.
        </p>
        
        <div style={{ display: 'flex', gap: '24px', marginTop: '16px', marginBottom: '24px' }}>
          <div>
            <strong>Time Complexity (Access):</strong> <span style={{ color: 'var(--accent-color)' }}>O(n)</span>
          </div>
          <div>
            <strong>Time Complexity (Search):</strong> <span style={{ color: 'var(--accent-color)' }}>O(n)</span>
          </div>
          <div>
            <strong>Time Complexity (Insert/Delete at Head):</strong> <span style={{ color: 'var(--accent-color)' }}>O(1)</span>
          </div>
        </div>

        <h5 style={{ marginBottom: '16px', color: 'var(--primary-color)' }}>Base Implementation (Python)</h5>
        <div style={{ borderRadius: '8px', overflow: 'hidden', border: '1px solid #333' }}>
          <SyntaxHighlighter 
            language="python" 
            style={vscDarkPlus}
            customStyle={{ margin: 0, padding: '16px', background: '#1e1e1e', fontSize: '14px' }}
          >
{`class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class LinkedList:
    def __init__(self):
        self.head = None
        
    def insert_at_head(self, val):
        new_node = ListNode(val)
        new_node.next = self.head
        self.head = new_node
        
    def insert_at_tail(self, val):
        new_node = ListNode(val)
        if not self.head:
            self.head = new_node
            return
        curr = self.head
        while curr.next:
            curr = curr.next
        curr.next = new_node
        
    def delete_head(self):
        if self.head:
            self.head = self.head.next`}
          </SyntaxHighlighter>
        </div>
      </div>
    </div>
  );
};

export default LinkedListVisualizer;
