import React, { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

const ArrayVisualizer = () => {
  const [array, setArray] = useState([10, 25, 30, 15, 40]);
  const [inputValue, setInputValue] = useState('');
  const [inputIndex, setInputIndex] = useState('');
  const [activeIndex, setActiveIndex] = useState(null);
  const [message, setMessage] = useState('Select an operation below.');

  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const handleInsert = async () => {
    const val = parseInt(inputValue);
    const idx = parseInt(inputIndex);
    
    if (isNaN(val)) {
      setMessage('Please enter a valid value to insert.');
      return;
    }

    if (isNaN(idx) || idx < 0 || idx > array.length) {
      setMessage(`Please enter a valid index (0 to ${array.length}).`);
      return;
    }

    setMessage(`Inserting ${val} at index ${idx}...`);
    const newArray = [...array];
    
    // Animate shifting
    for (let i = array.length - 1; i >= idx; i--) {
      setActiveIndex(i);
      await sleep(400);
    }
    
    newArray.splice(idx, 0, val);
    setArray(newArray);
    setActiveIndex(idx);
    setMessage(`${val} successfully inserted at index ${idx}.`);
    
    await sleep(800);
    setActiveIndex(null);
  };

  const handleDelete = async () => {
    const idx = parseInt(inputIndex);
    
    if (isNaN(idx) || idx < 0 || idx >= array.length) {
      setMessage(`Please enter a valid index (0 to ${array.length - 1}).`);
      return;
    }

    setMessage(`Deleting element at index ${idx}...`);
    setActiveIndex(idx);
    await sleep(600);
    
    const newArray = [...array];
    newArray.splice(idx, 1);
    
    setArray(newArray);
    setMessage(`Element at index ${idx} deleted.`);
    
    await sleep(600);
    setActiveIndex(null);
  };

  const handleSearch = async () => {
    const val = parseInt(inputValue);
    if (isNaN(val)) {
      setMessage('Please enter a value to search.');
      return;
    }

    setMessage(`Searching for ${val}...`);
    let found = false;

    for (let i = 0; i < array.length; i++) {
      setActiveIndex(i);
      await sleep(500);
      
      if (array[i] === val) {
        setMessage(`Found ${val} at index ${i}!`);
        found = true;
        break;
      }
    }

    if (!found) {
      setMessage(`Value ${val} not found in the array.`);
      setActiveIndex(null);
    }
  };

  return (
    <div className="visualizer-container">
      <div style={{ marginBottom: '24px', textAlign: 'center' }}>
        <h2 style={{ color: 'var(--text-color)', marginBottom: '8px' }}>Array Operations</h2>
        <p style={{ color: 'var(--primary-color)', minHeight: '24px', fontWeight: 'bold' }}>{message}</p>
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '8px',
        minHeight: '120px',
        marginBottom: '32px',
        overflowX: 'auto',
        padding: '20px'
      }}>
        {array.map((val, idx) => (
          <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '60px',
              height: '60px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              background: activeIndex === idx ? 'var(--primary-color)' : 'var(--bg-secondary)',
              border: `2px solid ${activeIndex === idx ? 'var(--primary-color)' : 'var(--border-color)'}`,
              borderRadius: '8px',
              color: activeIndex === idx ? '#fff' : 'var(--text-color)',
              fontSize: '1.2rem',
              fontWeight: 'bold',
              transition: 'all 0.3s ease',
              boxShadow: activeIndex === idx ? '0 0 15px var(--primary-color)' : 'none',
              transform: activeIndex === idx ? 'scale(1.1)' : 'scale(1)'
            }}>
              {val}
            </div>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{idx}</span>
          </div>
        ))}
        {array.length === 0 && (
          <div style={{ color: 'var(--text-muted)' }}>Array is empty</div>
        )}
      </div>

      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '16px',
        justifyContent: 'center',
        background: 'var(--bg-secondary)',
        padding: '24px',
        borderRadius: '12px',
        border: '1px solid var(--border-color)'
      }}>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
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
              width: '100px'
            }}
          />
          <input
            type="number"
            value={inputIndex}
            onChange={(e) => setInputIndex(e.target.value)}
            placeholder="Index"
            style={{
              padding: '10px 16px',
              borderRadius: '8px',
              border: '1px solid var(--border-color)',
              background: 'var(--bg-primary)',
              color: 'var(--text-color)',
              width: '100px'
            }}
          />
        </div>
        
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button onClick={handleInsert} className="btn btn-primary">Insert</button>
          <button onClick={handleDelete} className="btn" style={{ background: '#ef4444', color: '#fff' }}>Delete</button>
          <button onClick={handleSearch} className="btn" style={{ background: 'var(--bg-primary)', border: '1px solid var(--primary-color)', color: 'var(--primary-color)' }}>Search</button>
        </div>
      </div>

      {/* Theory Data Section */}
      <div style={{ background: 'var(--bg-secondary)', padding: '24px', borderRadius: '12px', marginTop: '32px' }}>
        <h4 style={{ marginTop: 0, color: 'var(--primary-color)' }}>Arrays Theory</h4>
        <p style={{ lineHeight: '1.6', color: 'var(--text-color)' }}>
          An Array is a linear data structure that collects elements of the same data type and stores them in contiguous and adjacent memory locations. Arrays can be fixed-size (static) or dynamically resizable (like Python Lists or JavaScript Arrays).
        </p>
        
        <div style={{ display: 'flex', gap: '24px', marginTop: '16px', marginBottom: '24px' }}>
          <div>
            <strong>Time Complexity (Access):</strong> <span style={{ color: 'var(--accent-color)' }}>O(1)</span>
          </div>
          <div>
            <strong>Time Complexity (Search):</strong> <span style={{ color: 'var(--accent-color)' }}>O(n)</span>
          </div>
          <div>
            <strong>Time Complexity (Insert/Delete):</strong> <span style={{ color: 'var(--accent-color)' }}>O(n)</span>
          </div>
        </div>

        <h5 style={{ marginBottom: '16px', color: 'var(--primary-color)' }}>Base Implementation (Python)</h5>
        <div style={{ borderRadius: '8px', overflow: 'hidden', border: '1px solid #333' }}>
          <SyntaxHighlighter 
            language="python" 
            style={vscDarkPlus}
            customStyle={{ margin: 0, padding: '16px', background: '#1e1e1e', fontSize: '14px' }}
          >
{`class DynamicArray:
    def __init__(self, capacity=1):
        self.n = 0             # Count actual elements
        self.capacity = capacity # Default capacity
        self.A = self.make_array(self.capacity)
        
    def __len__(self):
        return self.n
        
    def __getitem__(self, k):
        if not 0 <= k < self.n:
            raise IndexError('K is out of bounds!')
        return self.A[k]
        
    def append(self, ele):
        if self.n == self.capacity:
            self._resize(2 * self.capacity) # double capacity if full
        self.A[self.n] = ele
        self.n += 1
        
    def _resize(self, new_cap):
        B = self.make_array(new_cap)
        for k in range(self.n):
            B[k] = self.A[k]
        self.A = B
        self.capacity = new_cap
        
    def make_array(self, new_cap):
        return [None] * new_cap # Simulated memory allocation`}
          </SyntaxHighlighter>
        </div>
      </div>
    </div>
  );
};

export default ArrayVisualizer;
