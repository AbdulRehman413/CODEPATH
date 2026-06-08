import React, { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

const StackQueueVisualizer = () => {
  const [mode, setMode] = useState('stack'); // 'stack' or 'queue'
  const [items, setItems] = useState([10, 20, 30]);
  const [inputValue, setInputValue] = useState('');
  const [message, setMessage] = useState('Select an operation below.');
  const [animatingIndex, setAnimatingIndex] = useState(null);

  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const handlePushEnqueue = async () => {
    const val = parseInt(inputValue);
    if (isNaN(val)) {
      setMessage('Please enter a valid value.');
      return;
    }

    if (items.length >= 8) {
      setMessage(`The ${mode} is full!`);
      return;
    }

    const operationName = mode === 'stack' ? 'Pushing' : 'Enqueuing';
    setMessage(`${operationName} ${val}...`);
    
    const newItems = [...items, val];
    setItems(newItems);
    setAnimatingIndex(newItems.length - 1);
    
    await sleep(600);
    setAnimatingIndex(null);
    setMessage(`${val} successfully ${mode === 'stack' ? 'pushed' : 'enqueued'}.`);
    setInputValue('');
  };

  const handlePopDequeue = async () => {
    if (items.length === 0) {
      setMessage(`The ${mode} is already empty!`);
      return;
    }

    const operationName = mode === 'stack' ? 'Popping' : 'Dequeuing';
    setMessage(`${operationName} element...`);
    
    const removeIndex = mode === 'stack' ? items.length - 1 : 0;
    setAnimatingIndex(removeIndex);
    
    await sleep(600);
    
    const newItems = [...items];
    if (mode === 'stack') {
      newItems.pop();
    } else {
      newItems.shift();
    }
    
    setItems(newItems);
    setAnimatingIndex(null);
    setMessage(`Element successfully ${mode === 'stack' ? 'popped' : 'dequeued'}.`);
  };

  return (
    <div className="visualizer-container">
      <div style={{ marginBottom: '24px', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '16px' }}>
          <button 
            className={`btn ${mode === 'stack' ? 'btn-primary' : ''}`}
            style={{ opacity: mode === 'stack' ? 1 : 0.6 }}
            onClick={() => { setMode('stack'); setItems([]); setMessage('Switched to Stack mode'); }}
          >
            Stack (LIFO)
          </button>
          <button 
            className={`btn ${mode === 'queue' ? 'btn-primary' : ''}`}
            style={{ opacity: mode === 'queue' ? 1 : 0.6 }}
            onClick={() => { setMode('queue'); setItems([]); setMessage('Switched to Queue mode'); }}
          >
            Queue (FIFO)
          </button>
        </div>
        <p style={{ color: 'var(--primary-color)', minHeight: '24px', fontWeight: 'bold' }}>{message}</p>
      </div>

      <div style={{
        display: 'flex',
        flexDirection: mode === 'stack' ? 'column-reverse' : 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '8px',
        minHeight: '300px',
        marginBottom: '32px',
        padding: '20px',
        border: '2px dashed var(--border-color)',
        borderRadius: '12px',
        background: 'rgba(0,0,0,0.2)'
      }}>
        {items.map((val, idx) => {
          const isTop = mode === 'stack' && idx === items.length - 1;
          const isFront = mode === 'queue' && idx === 0;
          const isRear = mode === 'queue' && idx === items.length - 1;

          return (
            <div key={idx} style={{ display: 'flex', flexDirection: mode === 'stack' ? 'row' : 'column', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '80px',
                height: '60px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                background: animatingIndex === idx ? '#ef4444' : 'var(--bg-secondary)',
                border: `2px solid ${animatingIndex === idx ? '#ef4444' : 'var(--primary-color)'}`,
                borderRadius: '8px',
                color: animatingIndex === idx ? '#fff' : 'var(--text-color)',
                fontSize: '1.2rem',
                fontWeight: 'bold',
                transition: 'all 0.3s ease',
                transform: animatingIndex === idx ? 'scale(1.1)' : 'scale(1)',
                boxShadow: isTop || isFront ? '0 0 10px var(--primary-color)' : 'none'
              }}>
                {val}
              </div>
              
              {/* Labels for Top/Front/Rear */}
              <div style={{ color: 'var(--primary-color)', fontSize: '0.8rem', fontWeight: 'bold', width: '50px', textAlign: 'center' }}>
                {isTop && 'TOP →'}
                {isFront && isRear ? 'FRONT/REAR' : isFront ? 'FRONT' : isRear ? 'REAR' : ''}
              </div>
            </div>
          );
        })}
        {items.length === 0 && (
          <div style={{ color: 'var(--text-muted)' }}>{mode === 'stack' ? 'Stack' : 'Queue'} is empty</div>
        )}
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
          placeholder="Value"
          style={{
            padding: '10px 16px',
            borderRadius: '8px',
            border: '1px solid var(--border-color)',
            background: 'var(--bg-primary)',
            color: 'var(--text-color)',
            width: '120px'
          }}
        />
        <button onClick={handlePushEnqueue} className="btn btn-primary">
          {mode === 'stack' ? 'Push' : 'Enqueue'}
        </button>
        <button onClick={handlePopDequeue} className="btn" style={{ background: '#ef4444', color: '#fff' }}>
          {mode === 'stack' ? 'Pop' : 'Dequeue'}
        </button>
      </div>

      {/* Theory Data Section */}
      <div style={{ background: 'var(--bg-secondary)', padding: '24px', borderRadius: '12px', marginTop: '32px' }}>
        <h4 style={{ marginTop: 0, color: 'var(--primary-color)' }}>
          {mode === 'stack' ? 'Stack Theory (LIFO)' : 'Queue Theory (FIFO)'}
        </h4>
        <p style={{ lineHeight: '1.6', color: 'var(--text-color)' }}>
          {mode === 'stack' 
            ? "A Stack is a linear data structure that follows the Last In, First Out (LIFO) principle. Elements are added and removed from the same end, called the 'top'. Think of it like a stack of plates: you can only add or remove the top plate."
            : "A Queue is a linear data structure that follows the First In, First Out (FIFO) principle. Elements are added at the 'rear' and removed from the 'front'. Think of it like a line of people waiting for a bus."}
        </p>
        
        <div style={{ display: 'flex', gap: '24px', marginTop: '16px', marginBottom: '24px' }}>
          <div>
            <strong>Time Complexity (Push/Enqueue):</strong> <span style={{ color: 'var(--accent-color)' }}>O(1)</span>
          </div>
          <div>
            <strong>Time Complexity (Pop/Dequeue):</strong> <span style={{ color: 'var(--accent-color)' }}>O(1)</span>
          </div>
          <div>
            <strong>Time Complexity (Peek):</strong> <span style={{ color: 'var(--accent-color)' }}>O(1)</span>
          </div>
        </div>

        <h5 style={{ marginBottom: '16px', color: 'var(--primary-color)' }}>Base Implementation (Python)</h5>
        <div style={{ borderRadius: '8px', overflow: 'hidden', border: '1px solid #333' }}>
          <SyntaxHighlighter 
            language="python" 
            style={vscDarkPlus}
            customStyle={{ margin: 0, padding: '16px', background: '#1e1e1e', fontSize: '14px' }}
          >
{mode === 'stack' ? `class Stack:
    def __init__(self):
        self.items = []
        
    def is_empty(self):
        return len(self.items) == 0
        
    def push(self, item):
        self.items.append(item)
        
    def pop(self):
        if not self.is_empty():
            return self.items.pop()
        raise IndexError("Pop from empty stack")
        
    def peek(self):
        if not self.is_empty():
            return self.items[-1]
        return None` : `from collections import deque

class Queue:
    def __init__(self):
        self.items = deque()
        
    def is_empty(self):
        return len(self.items) == 0
        
    def enqueue(self, item):
        self.items.append(item)
        
    def dequeue(self):
        if not self.is_empty():
            return self.items.popleft()
        raise IndexError("Dequeue from empty queue")
        
    def front(self):
        if not self.is_empty():
            return self.items[0]
        return None`}
          </SyntaxHighlighter>
        </div>
      </div>
    </div>
  );
};

export default StackQueueVisualizer;
