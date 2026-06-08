import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Layers, Code2, Sparkles, GraduationCap, Trophy, Users, BookOpen } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description }) => (
  <div className="glass-panel" style={{ 
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'flex-start',
    gap: '16px',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease'
  }}
  onMouseOver={(e) => {
    e.currentTarget.style.transform = 'translateY(-5px)';
    e.currentTarget.style.boxShadow = '0 15px 35px rgba(139, 92, 246, 0.2)';
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.transform = 'translateY(0)';
    e.currentTarget.style.boxShadow = '0 8px 32px 0 rgba(0, 0, 0, 0.3), inset 0 0 0 1px rgba(255, 255, 255, 0.05)';
  }}>
    <div style={{ 
      padding: '12px', 
      background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(139, 92, 246, 0.2))',
      borderRadius: '12px',
      border: '1px solid rgba(255,255,255,0.1)'
    }}>
      <Icon size={28} color="var(--primary-color)" />
    </div>
    <h3 style={{ fontSize: '1.25rem', color: 'var(--text-color)', fontWeight: 'bold' }}>{title}</h3>
    <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{description}</p>
  </div>
);

const AchievementBadge = ({ text }) => (
  <div style={{
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 16px',
    background: 'rgba(236, 72, 153, 0.1)',
    border: '1px solid rgba(236, 72, 153, 0.3)',
    borderRadius: '20px',
    fontSize: '0.85rem',
    color: '#fbcfe8',
    fontWeight: '500'
  }}>
    <Trophy size={14} color="var(--secondary-accent)" />
    {text}
  </div>
);

const Home = () => {
  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '80px', paddingBottom: '60px' }}>
      
      {/* Hero Section */}
      <section style={{ 
        textAlign: 'center', 
        padding: '80px 20px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative'
      }}>
        {/* Decorative background glow */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, rgba(0,0,0,0) 70%)',
          zIndex: -1,
          pointerEvents: 'none'
        }}></div>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.2)', borderRadius: '20px', color: '#93c5fd', fontSize: '0.9rem', marginBottom: '24px', fontWeight: 600 }}>
          <Sparkles size={16} /> Welcome to the Ultimate Learning Platform
        </div>
        
        <h1 style={{ 
          fontSize: '4rem', 
          fontWeight: 800, 
          marginBottom: '24px',
          lineHeight: '1.1',
          letterSpacing: '-1px'
        }}>
          Master Data Structures<br/>
          <span style={{ 
            background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #ec4899 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>with CODEPATH</span>
        </h1>
        
        <p style={{ 
          fontSize: '1.25rem', 
          color: 'var(--text-muted)', 
          maxWidth: '650px', 
          margin: '0 auto 40px auto',
          lineHeight: '1.6'
        }}>
          Your definitive guide to cracking coding interviews. Visualize complex algorithms, follow an interactive roadmap, and write Python implementations from scratch.
        </p>
        
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
          <Link to="/roadmap" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '14px 32px' }}>
            <Activity size={20} style={{ marginRight: '8px' }} /> Start Roadmap
          </Link>
          <Link to="/visualizer" className="btn btn-outline" style={{ fontSize: '1.1rem', padding: '14px 32px' }}>
            <Layers size={20} style={{ marginRight: '8px' }} /> Try Visualizer
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '16px' }}>Everything you need to succeed</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>A complete ecosystem designed to make learning DSA intuitive and engaging.</p>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
          <FeatureCard 
            icon={Activity}
            title="Interactive Roadmap"
            description="Follow a meticulously structured, step-by-step curriculum. Track your progress from basic Arrays to advanced Dynamic Programming."
          />
          <FeatureCard 
            icon={Layers}
            title="Real-time Visualizer"
            description="Don't just read code—watch it run. Our visualizer breaks down sorting, trees, and graphs frame-by-frame with active line tracking."
          />
          <FeatureCard 
            icon={Code2}
            title="Base Code Implementations"
            description="Access beautifully syntax-highlighted Python boilerplate code for every data structure. Learn the raw theory behind the magic."
          />
        </div>
      </section>

      {/* About Developer Section */}
      <section className="glass-panel" style={{ 
        position: 'relative', 
        overflow: 'hidden',
        padding: '60px 40px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        marginTop: '20px'
      }}>
        {/* Background gradient accent */}
        <div style={{
          position: 'absolute',
          top: '-100px',
          right: '-100px',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.15) 0%, rgba(0,0,0,0) 70%)',
          zIndex: 0
        }}></div>

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ 
            width: '80px', 
            height: '80px', 
            borderRadius: '50%', 
            background: 'linear-gradient(135deg, var(--accent-color), var(--secondary-accent))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px auto',
            boxShadow: '0 0 30px rgba(236, 72, 153, 0.4)'
          }}>
            <GraduationCap size={40} color="white" />
          </div>
          
          <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '8px' }}>Abdul Rehman</h2>
          <p style={{ fontSize: '1.2rem', color: 'var(--primary-color)', fontWeight: 600, marginBottom: '24px' }}>Lead Developer & DSA Trainer</p>
          
          <p style={{ color: 'var(--text-color)', fontSize: '1.1rem', maxWidth: '800px', margin: '0 auto 40px auto', lineHeight: '1.8' }}>
            With over 2 years of dedicated teaching experience, I have successfully mentored over <span style={{ color: 'var(--accent-color)', fontWeight: 'bold' }}>250+ students</span>, helping them take their very first steps into the complex world of Data Structures and Algorithms. My goal is to make complex logic simple, visual, and accessible.
          </p>
          
          <div style={{ 
            display: 'flex', 
            flexWrap: 'wrap', 
            justifyContent: 'center', 
            gap: '16px',
            maxWidth: '900px',
            margin: '0 auto'
          }}>
            <AchievementBadge text="Harvard CS50x Puzzle Day Winner" />
            <AchievementBadge text="MITIT 149th Ranked Globally 2025" />
            <AchievementBadge text="Section Leader at Stanford CIP" />
            <AchievementBadge text="DSA Trainer at @icodeguru" />
            <AchievementBadge text="Teaching Assistant at @UOL" />
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
