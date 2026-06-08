import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Calendar, Clock, User } from 'lucide-react';
import { blogs } from '../data/blogs';

const Blog = () => {
  return (
    <div className="animate-fade-in container" style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '60px' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px', marginTop: '20px' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '60px', height: '60px', borderRadius: '16px', background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(139, 92, 246, 0.2))', marginBottom: '20px', border: '1px solid rgba(139, 92, 246, 0.3)' }}>
          <BookOpen size={32} color="var(--primary-color)" />
        </div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '16px' }}>DSA Blog</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
          Insights, guides, and thoughts on mastering Data Structures and Algorithms.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {blogs.map(blog => (
          <Link to={`/blog/${blog.id}`} key={blog.id} style={{ textDecoration: 'none' }}>
            <div className="glass-panel" style={{ padding: '24px', transition: 'all 0.3s ease', cursor: 'pointer' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '12px', color: 'var(--text-color)' }}>
                {blog.title}
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '16px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><User size={16} /> {blog.author}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Calendar size={16} /> {blog.date}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Clock size={16} /> {blog.readTime}</span>
              </div>
              <p style={{ color: 'var(--text-muted)', margin: 0, lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {blog.content}
              </p>
              <div style={{ marginTop: '16px', color: 'var(--primary-hover)', fontWeight: 600, fontSize: '0.95rem' }}>
                Read Article &rarr;
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Blog;
