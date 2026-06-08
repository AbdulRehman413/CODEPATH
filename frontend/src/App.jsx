import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { Layers, Activity, User, BookOpen, Bot, Briefcase, HelpCircle, LogOut } from 'lucide-react';
import Home from './pages/Home';
import Roadmap from './pages/Roadmap';
import Visualizer from './pages/Visualizer';
import FAQ from './pages/FAQ';
import Jobs from './pages/Jobs';
import Profile from './pages/Profile';
import Auth from './pages/Auth';
import Workspace from './pages/Workspace';
import AIAssistant from './pages/AIAssistant';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import { AuthContext } from './context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { token } = useContext(AuthContext);
  const location = useLocation();

  if (!token) {
    return <Navigate to="/auth" state={{ from: location.pathname }} replace />;
  }

  return children;
};

function App() {
  const { token, user, logout } = useContext(AuthContext);

  return (
    <Router>
      <div className="app-container">
        <header className="app-header">
          <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
            <Link to="/" className="brand">
              <Layers size={24} color="#8b5cf6" />
              CODEPATH
            </Link>
            <nav className="nav-links">
              <Link to="/roadmap" className="nav-link"><Activity size={18} style={{display:'inline', verticalAlign:'middle', marginRight:'4px'}}/> Roadmap</Link>
              <Link to="/visualizer" className="nav-link"><Layers size={18} style={{display:'inline', verticalAlign:'middle', marginRight:'4px'}}/> Visualizer</Link>
              <Link to="/blog" className="nav-link"><BookOpen size={18} style={{display:'inline', verticalAlign:'middle', marginRight:'4px'}}/> Blog</Link>
              <Link to="/ai" className="nav-link"><Bot size={18} style={{display:'inline', verticalAlign:'middle', marginRight:'4px'}}/> AI Assistant</Link>
              <Link to="/jobs" className="nav-link"><Briefcase size={18} style={{display:'inline', verticalAlign:'middle', marginRight:'4px'}}/> Job Ready</Link>
              <Link to="/faq" className="nav-link"><HelpCircle size={18} style={{display:'inline', verticalAlign:'middle', marginRight:'4px'}}/> FAQ</Link>
              {token ? (
                <>
                  <Link to="/profile" className="nav-link"><User size={18} style={{display:'inline', verticalAlign:'middle', marginRight:'4px'}}/> {user ? user.username : 'Profile'}</Link>
                  <button onClick={logout} className="nav-link" style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', padding: 0 }}>
                    <LogOut size={18} style={{display:'inline', verticalAlign:'middle', marginRight:'4px'}}/> Logout
                  </button>
                </>
              ) : (
                <Link to="/auth" className="nav-link"><User size={18} style={{display:'inline', verticalAlign:'middle', marginRight:'4px'}}/> Login</Link>
              )}
            </nav>
          </div>
        </header>

        <main className="container" style={{ padding: '40px 24px', minHeight: 'calc(100vh - 70px)' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/roadmap" element={<ProtectedRoute><Roadmap /></ProtectedRoute>} />
            <Route path="/visualizer" element={<ProtectedRoute><Visualizer /></ProtectedRoute>} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogPost />} />
            <Route path="/ai" element={<AIAssistant />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
            <Route path="/auth" element={!token ? <Auth /> : <Navigate to="/profile" />} />
            <Route path="/workspace/:id" element={<Workspace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
