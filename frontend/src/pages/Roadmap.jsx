import React, { useState, useEffect } from 'react';
import { ChevronRight, CheckCircle2, Circle, Code2, Database, ArrowRightLeft, AlignEndHorizontal, Search, Link2, ListOrdered, Network, Share2, BrainCircuit, Undo2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Xarrow, { useXarrow, Xwrapper } from 'react-xarrows';
import _Xarrow from 'react-xarrows';

const XarrowComponent = _Xarrow.default || _Xarrow;
const XwrapperComponent = _Xarrow.Xwrapper || React.Fragment;
const useXarrowHook = _Xarrow.useXarrow || (() => () => {});

const Roadmap = () => {
  const [topics, setTopics] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);

  const updateXarrow = useXarrowHook();

  useEffect(() => {
    fetch('http://localhost:8000/topics')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setTopics(data);
          if(data.length > 0) handleTopicClick(data[0]);
        }
        setLoading(false);
      })
      .catch(err => setLoading(false));
  }, []);

  const handleTopicClick = (topic) => {
    setSelectedTopic(topic);
    fetch(`http://localhost:8000/topics/${topic.id}/problems`)
      .then(res => res.json())
      .then(data => setProblems(data))
      .catch(err => console.error("Error fetching problems:", err));
  };

  const getTopic = (name) => topics.find(t => t.name === name);

  if (loading) return <div className="animate-fade-in">Loading roadmap...</div>;

  return (
    <div className="animate-fade-in" style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1fr) 1fr', gap: '32px' }} onScroll={updateXarrow}>
      <div className="glass-panel" style={{ height: 'fit-content', overflowX: 'auto', padding: '40px' }}>
        <h2 style={{ marginBottom: '40px', fontSize: '1.25rem', color: 'var(--text-color)', textAlign: 'center' }}>CODEPATH Roadmap</h2>
        
        <XwrapperComponent>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '60px' }}>
            
            {/* Row 1 */}
            <div style={{ display: 'flex', gap: '40px' }}>
              <TopicNode topic={getTopic("Arrays & Hashmaps")} isSelected={selectedTopic?.name === "Arrays & Hashmaps"} onClick={() => handleTopicClick(getTopic("Arrays & Hashmaps"))} />
            </div>

            {/* Row 2 */}
            <div style={{ display: 'flex', gap: '80px' }}>
              <TopicNode topic={getTopic("Two Pointers")} isSelected={selectedTopic?.name === "Two Pointers"} onClick={() => handleTopicClick(getTopic("Two Pointers"))} />
              <TopicNode topic={getTopic("Stacks & Queues")} isSelected={selectedTopic?.name === "Stacks & Queues"} onClick={() => handleTopicClick(getTopic("Stacks & Queues"))} />
            </div>

            {/* Row 3 */}
            <div style={{ display: 'flex', gap: '40px' }}>
              <TopicNode topic={getTopic("Binary Search")} isSelected={selectedTopic?.name === "Binary Search"} onClick={() => handleTopicClick(getTopic("Binary Search"))} />
              <TopicNode topic={getTopic("Linked Lists")} isSelected={selectedTopic?.name === "Linked Lists"} onClick={() => handleTopicClick(getTopic("Linked Lists"))} />
              <TopicNode topic={getTopic("Sorting")} isSelected={selectedTopic?.name === "Sorting"} onClick={() => handleTopicClick(getTopic("Sorting"))} />
            </div>

            {/* Row 4 */}
            <div style={{ display: 'flex', gap: '80px' }}>
               <TopicNode topic={getTopic("Trees")} isSelected={selectedTopic?.name === "Trees"} onClick={() => handleTopicClick(getTopic("Trees"))} />
               <TopicNode topic={getTopic("Graphs")} isSelected={selectedTopic?.name === "Graphs"} onClick={() => handleTopicClick(getTopic("Graphs"))} />
            </div>

            {/* Row 5 */}
            <div style={{ display: 'flex', gap: '80px' }}>
               <TopicNode topic={getTopic("Dynamic Programming")} isSelected={selectedTopic?.name === "Dynamic Programming"} onClick={() => handleTopicClick(getTopic("Dynamic Programming"))} />
               <TopicNode topic={getTopic("Backtracking")} isSelected={selectedTopic?.name === "Backtracking"} onClick={() => handleTopicClick(getTopic("Backtracking"))} />
            </div>

            {/* Arrows */}
            {getTopic("Arrays & Hashmaps") && getTopic("Two Pointers") && <XarrowComponent start={`topic-${getTopic("Arrays & Hashmaps").id}`} end={`topic-${getTopic("Two Pointers").id}`} color="rgba(139, 92, 246, 0.5)" strokeWidth={3} dashness={{ strokeLen: 10, nonStrokeLen: 15, animation: -2 }} path="smooth" />}
            {getTopic("Arrays & Hashmaps") && getTopic("Stacks & Queues") && <XarrowComponent start={`topic-${getTopic("Arrays & Hashmaps").id}`} end={`topic-${getTopic("Stacks & Queues").id}`} color="rgba(139, 92, 246, 0.5)" strokeWidth={3} dashness={{ strokeLen: 10, nonStrokeLen: 15, animation: -2 }} path="smooth" />}
            
            {getTopic("Two Pointers") && getTopic("Binary Search") && <XarrowComponent start={`topic-${getTopic("Two Pointers").id}`} end={`topic-${getTopic("Binary Search").id}`} color="rgba(139, 92, 246, 0.5)" strokeWidth={3} dashness={{ strokeLen: 10, nonStrokeLen: 15, animation: -2 }} path="smooth" />}
            {getTopic("Two Pointers") && getTopic("Linked Lists") && <XarrowComponent start={`topic-${getTopic("Two Pointers").id}`} end={`topic-${getTopic("Linked Lists").id}`} color="rgba(139, 92, 246, 0.5)" strokeWidth={3} dashness={{ strokeLen: 10, nonStrokeLen: 15, animation: -2 }} path="smooth" />}
            {getTopic("Stacks & Queues") && getTopic("Sorting") && <XarrowComponent start={`topic-${getTopic("Stacks & Queues").id}`} end={`topic-${getTopic("Sorting").id}`} color="rgba(139, 92, 246, 0.5)" strokeWidth={3} dashness={{ strokeLen: 10, nonStrokeLen: 15, animation: -2 }} path="smooth" />}
            
            {getTopic("Binary Search") && getTopic("Trees") && <XarrowComponent start={`topic-${getTopic("Binary Search").id}`} end={`topic-${getTopic("Trees").id}`} color="rgba(139, 92, 246, 0.5)" strokeWidth={3} dashness={{ strokeLen: 10, nonStrokeLen: 15, animation: -2 }} path="smooth" />}
            {getTopic("Linked Lists") && getTopic("Trees") && <XarrowComponent start={`topic-${getTopic("Linked Lists").id}`} end={`topic-${getTopic("Trees").id}`} color="rgba(139, 92, 246, 0.5)" strokeWidth={3} dashness={{ strokeLen: 10, nonStrokeLen: 15, animation: -2 }} path="smooth" />}
            {getTopic("Sorting") && getTopic("Graphs") && <XarrowComponent start={`topic-${getTopic("Sorting").id}`} end={`topic-${getTopic("Graphs").id}`} color="rgba(139, 92, 246, 0.5)" strokeWidth={3} dashness={{ strokeLen: 10, nonStrokeLen: 15, animation: -2 }} path="smooth" />}
            
            {getTopic("Trees") && getTopic("Dynamic Programming") && <XarrowComponent start={`topic-${getTopic("Trees").id}`} end={`topic-${getTopic("Dynamic Programming").id}`} color="rgba(139, 92, 246, 0.5)" strokeWidth={3} dashness={{ strokeLen: 10, nonStrokeLen: 15, animation: -2 }} path="smooth" />}
            {getTopic("Graphs") && getTopic("Backtracking") && <XarrowComponent start={`topic-${getTopic("Graphs").id}`} end={`topic-${getTopic("Backtracking").id}`} color="rgba(139, 92, 246, 0.5)" strokeWidth={3} dashness={{ strokeLen: 10, nonStrokeLen: 15, animation: -2 }} path="smooth" />}

          </div>
        </XwrapperComponent>
      </div>

      {/* Problem List */}
      <div className="glass-panel">
        {selectedTopic ? (
          <>
            <h2 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ color: 'var(--primary-color)' }}>{selectedTopic.name}</span> Problems
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {problems.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>No problems added yet.</p>
              ) : (
                problems.map((problem) => (
                  <Link 
                    to={`/workspace/${problem.id}`}
                    key={problem.id}
                    style={{
                      padding: '16px',
                      background: 'var(--bg-color)',
                      borderRadius: '8px',
                      border: '1px solid var(--border-color)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      transition: 'all 0.2s',
                      textDecoration: 'none'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.borderColor = 'var(--primary-color)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.borderColor = 'var(--border-color)';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <Code2 size={20} color="var(--primary-color)" />
                      <span style={{ fontWeight: 500, color: 'var(--text-color)' }}>{problem.title}</span>
                    </div>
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
                  </Link>
                ))
              )}
            </div>
          </>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-muted)' }}>
            Select a topic to view problems
          </div>
        )}
      </div>
    </div>
  );
};

const getIcon = (name) => {
  switch(name) {
    case "Arrays & Hashmaps": return <Database size={18} />;
    case "Two Pointers": return <ArrowRightLeft size={18} />;
    case "Stacks & Queues": return <AlignEndHorizontal size={18} />;
    case "Binary Search": return <Search size={18} />;
    case "Linked Lists": return <Link2 size={18} />;
    case "Sorting": return <ListOrdered size={18} />;
    case "Trees": return <Network size={18} />;
    case "Graphs": return <Share2 size={18} />;
    case "Dynamic Programming": return <BrainCircuit size={18} />;
    case "Backtracking": return <Undo2 size={18} />;
    default: return <Circle size={18} />;
  }
};

const TopicNode = ({ topic, isSelected, onClick }) => {
  if (!topic) return null;
  return (
    <div 
      id={`topic-${topic.id}`}
      className="topic-node-hover"
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '14px 28px',
        background: isSelected ? 'linear-gradient(135deg, var(--primary-color), var(--accent-color))' : 'rgba(20, 25, 40, 0.8)',
        backdropFilter: 'blur(10px)',
        border: '1px solid',
        borderColor: isSelected ? 'transparent' : 'rgba(255, 255, 255, 0.15)',
        borderRadius: '30px',
        color: isSelected ? 'white' : 'var(--text-color)',
        cursor: 'pointer',
        fontWeight: 600,
        boxShadow: isSelected ? '0 0 25px rgba(139, 92, 246, 0.5)' : '0 4px 15px rgba(0,0,0,0.3)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        zIndex: 10
      }}
    >
      <span style={{ display: 'flex', alignItems: 'center', color: isSelected ? 'rgba(255,255,255,0.9)' : 'var(--primary-color)' }}>
        {getIcon(topic.name)}
      </span>
      {topic.name}
    </div>
  );
};

export default Roadmap;
