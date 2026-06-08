import React, { useState, useEffect, useContext } from 'react';
import { User, Activity, Settings, Loader } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Profile = () => {
  const { user, token } = useContext(AuthContext);
  const [solvedCount, setSolvedCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSolved = async () => {
      try {
        const res = await fetch('http://127.0.0.1:8000/users/me/solved', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setSolvedCount(data.length);
        }
      } catch (err) {
        console.error('Failed to fetch solved problems', err);
      } finally {
        setIsLoading(false);
      }
    };
    if (token) {
      fetchSolved();
    }
  }, [token]);

  if (!user || isLoading) {
    return <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}><Loader className="spin-icon" size={32} color="var(--primary-color)" /></div>;
  }

  return (
    <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '32px' }}>
        <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary-color), var(--accent-color))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <User size={40} color="white" />
        </div>
        <div>
          <h2 style={{ fontSize: '24px', marginBottom: '4px', textTransform: 'capitalize' }}>{user.username}</h2>
          <p style={{ color: 'var(--text-muted)' }}>{user.email}</p>
        </div>
        <div style={{ marginLeft: 'auto' }}>
          <button className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Settings size={16} /> Edit Profile
          </button>
        </div>
      </div>

      <h3 style={{ marginBottom: '16px' }}>Statistics</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
        <div className="glass-panel" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '36px', fontWeight: 700, color: 'var(--success-color)' }}>{solvedCount}</div>
          <div style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '8px' }}>Problems Solved</div>
        </div>
        <div className="glass-panel" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '36px', fontWeight: 700, color: '#f59e0b' }}>1 <Activity size={24} style={{ display: 'inline', color: '#f59e0b' }} /></div>
          <div style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '8px' }}>Day Streak</div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
