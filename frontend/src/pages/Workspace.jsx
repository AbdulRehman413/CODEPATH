import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import ReactMarkdown from 'react-markdown';
import Split from 'react-split';
import { ArrowLeft, Play, LayoutGrid } from 'lucide-react';

const LANGUAGES = {
  Python: 'python',
  JavaScript: 'javascript',
  'C++': 'cpp',
  Java: 'java',
  Go: 'go'
};

const Workspace = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [problem, setProblem] = useState(null);
  const [language, setLanguage] = useState('Python');
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [isExecuting, setIsExecuting] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:8000/problems/${id}`)
      .then(res => res.json())
      .then(data => {
        setProblem(data);
        if (data.starter_code) {
          try {
            const starter = JSON.parse(data.starter_code);
            setCode(starter[language] || '');
          } catch(e) { console.error("Error parsing starter code"); }
        }
      })
      .catch(err => console.error(err));
  }, [id]);

  const handleLanguageChange = (e) => {
    const newLang = e.target.value;
    setLanguage(newLang);
    if (problem && problem.starter_code) {
      try {
        const starter = JSON.parse(problem.starter_code);
        setCode(starter[newLang] || '');
      } catch(e) {}
    }
  };

  const handleRun = async () => {
    setIsExecuting(true);
    setOutput('Running...');
    setError(false);
    
    try {
      const response = await fetch('http://localhost:8000/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: language,
          code: code,
          test_cases: problem.test_cases || '[]'
        })
      });
      
      const data = await response.json();
      setOutput(data.output || 'No output');
      setError(data.error);
    } catch (err) {
      setOutput('Execution failed: ' + err.message);
      setError(true);
    } finally {
      setIsExecuting(false);
    }
  };

  if (!problem) return <div className="animate-fade-in" style={{padding: '24px'}}>Loading...</div>;

  return (
    <div className="animate-fade-in" style={{ height: 'calc(100vh - 120px)', display: 'flex', flexDirection: 'column' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', alignItems: 'center' }}>
        <button 
          onClick={() => navigate('/')} 
          style={{ background: 'transparent', border: 'none', color: 'var(--text-color)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <ArrowLeft size={18} /> Back to Roadmap
        </button>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <select 
            value={language} 
            onChange={handleLanguageChange}
            style={{ padding: '6px 12px', borderRadius: '4px', background: 'var(--bg-color-light)', color: 'var(--text-color)', border: '1px solid var(--border-color)' }}
          >
            {Object.keys(LANGUAGES).map(lang => (
              <option key={lang} value={lang}>{lang}</option>
            ))}
          </select>
          <button 
            onClick={handleRun}
            disabled={isExecuting}
            style={{
              padding: '6px 16px', 
              background: 'var(--primary-color)', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px', 
              cursor: isExecuting ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Play size={16} /> {isExecuting ? 'Running...' : 'Run Code'}
          </button>
        </div>
      </div>

      <Split 
        sizes={[40, 60]} 
        minSize={300} 
        gutterSize={10} 
        style={{ display: 'flex', flex: 1, height: '100%', overflow: 'hidden' }}
        className="split-container"
      >
        {/* Left Panel: Description */}
        <div className="glass-panel" style={{ height: '100%', overflowY: 'auto' }}>
          <h1 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>{problem.title}</h1>
          <div style={{ marginBottom: '16px' }}>
             <span style={{ 
                fontSize: '12px', 
                padding: '4px 8px', 
                borderRadius: '4px',
                background: problem.difficulty === 'Easy' ? 'rgba(16, 185, 129, 0.1)' : 
                            problem.difficulty === 'Medium' ? 'rgba(245, 158, 11, 0.1)' : 
                            'rgba(239, 68, 68, 0.1)',
                color: problem.difficulty === 'Easy' ? '#10b981' : 
                       problem.difficulty === 'Medium' ? '#f59e0b' : 
                       '#ef4444'
              }}>
                {problem.difficulty}
              </span>
          </div>
          
          <div className="markdown-body" style={{ color: 'var(--text-muted)' }}>
            <ReactMarkdown>{problem.description || ''}</ReactMarkdown>
          </div>

          {problem.examples && (
            <div style={{ marginTop: '24px' }}>
              <h3 style={{ marginBottom: '12px' }}>Examples:</h3>
              {JSON.parse(problem.examples).map((ex, i) => (
                <div key={i} style={{ background: 'var(--bg-color)', padding: '12px', borderRadius: '8px', marginBottom: '12px', border: '1px solid var(--border-color)' }}>
                  <p><strong>Input:</strong> <span style={{fontFamily: 'monospace'}}>{ex.input}</span></p>
                  <p><strong>Output:</strong> <span style={{fontFamily: 'monospace'}}>{ex.output}</span></p>
                </div>
              ))}
            </div>
          )}

          {problem.constraints && (
            <div style={{ marginTop: '24px' }}>
              <h3 style={{ marginBottom: '12px' }}>Constraints:</h3>
              <div className="markdown-body" style={{ background: 'var(--bg-color)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                <ReactMarkdown>{problem.constraints}</ReactMarkdown>
              </div>
            </div>
          )}

          {problem.test_cases && (
            <div style={{ marginTop: '24px', marginBottom: '24px' }}>
              <h3 style={{ marginBottom: '12px' }}>Test Cases (Auto-Graded):</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {JSON.parse(problem.test_cases).map((tc, i) => (
                  <div key={i} style={{ background: 'var(--bg-color-light)', padding: '12px', borderRadius: '6px', borderLeft: '3px solid var(--primary-color)' }}>
                    <div style={{ fontSize: '13px', fontFamily: 'monospace', color: 'var(--text-color)' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Input:</span> {JSON.stringify(tc.input)}
                    </div>
                    <div style={{ fontSize: '13px', fontFamily: 'monospace', color: 'var(--text-color)', marginTop: '4px' }}>
                      <span style={{ color: 'var(--text-muted)' }}>Expected:</span> {JSON.stringify(tc.expected)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Panel: Code & Terminal */}
        <Split 
          direction="vertical" 
          sizes={[70, 30]} 
          minSize={100}
          gutterSize={10}
          style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
        >
          {/* Editor */}
          <div style={{ border: '1px solid var(--border-color)', borderRadius: '8px', overflow: 'hidden' }}>
            <Editor
              height="100%"
              language={LANGUAGES[language]}
              theme="vs-dark"
              value={code}
              onChange={(value) => setCode(value)}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                fontFamily: 'monospace'
              }}
            />
          </div>
          
          {/* Terminal */}
          <div className="glass-panel" style={{ overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <LayoutGrid size={14} /> Terminal Output
            </div>
            <pre style={{ 
              flex: 1, 
              background: '#1e1e1e', 
              padding: '12px', 
              borderRadius: '4px',
              color: error ? '#ef4444' : '#10b981',
              fontFamily: 'monospace',
              fontSize: '13px',
              whiteSpace: 'pre-wrap',
              margin: 0
            }}>
              {output || 'Run code to see output...'}
            </pre>
          </div>
        </Split>
      </Split>
    </div>
  );
};

export default Workspace;
