import React, { useState } from 'react';
import SortingVisualizer from '../components/Visualizers/SortingVisualizer';
import ArrayVisualizer from '../components/Visualizers/ArrayVisualizer';
import StackQueueVisualizer from '../components/Visualizers/StackQueueVisualizer';
import LinkedListVisualizer from '../components/Visualizers/LinkedListVisualizer';
import TreeVisualizer from '../components/Visualizers/TreeVisualizer';
import GraphVisualizer from '../components/Visualizers/GraphVisualizer';

const Visualizer = () => {
  const [activeTab, setActiveTab] = useState('sorting');

  const tabs = [
    { id: 'sorting', label: 'Sorting' },
    { id: 'arrays', label: 'Arrays' },
    { id: 'stack_queue', label: 'Stack/Queue' },
    { id: 'linkedlist', label: 'Linked List' },
    { id: 'trees', label: 'Trees' },
    { id: 'graphs', label: 'Graphs' },
  ];

  const renderActiveVisualizer = () => {
    switch (activeTab) {
      case 'sorting':
        return <SortingVisualizer />;
      case 'arrays':
        return <ArrayVisualizer />;
      case 'stack_queue':
        return <StackQueueVisualizer />;
      case 'linkedlist':
        return <LinkedListVisualizer />;
      case 'trees':
        return <TreeVisualizer />;
      case 'graphs':
        return <GraphVisualizer />;
      default:
        return (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '400px', color: 'var(--text-muted)' }}>
            <p>Visualizer for {tabs.find(t => t.id === activeTab)?.label} is coming soon in the next update!</p>
          </div>
        );
    }
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="glass-panel" style={{ padding: '16px 24px', display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: 'none',
              background: activeTab === tab.id ? 'var(--primary-color)' : 'transparent',
              color: activeTab === tab.id ? '#fff' : 'var(--text-muted)',
              cursor: 'pointer',
              fontWeight: 500,
              transition: 'all 0.2s',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="glass-panel" style={{ minHeight: '500px' }}>
        {renderActiveVisualizer()}
      </div>
    </div>
  );
};

export default Visualizer;
