import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import { blogs } from '../data/blogs';

const BlogPost = () => {
  const { id } = useParams();
  const blog = blogs.find(b => b.id === id);

  if (!blog) {
    return (
      <div style={{ textAlign: 'center', marginTop: '100px' }}>
        <h2>Blog post not found</h2>
        <Link to="/blog" className="btn btn-primary" style={{ display: 'inline-block', marginTop: '20px' }}>Back to Blogs</Link>
      </div>
    );
  }

  // Format content to respect newlines
  const formattedContent = blog.content.split('\n\n').map((paragraph, idx) => (
    <p key={idx} style={{ marginBottom: '24px', lineHeight: '1.8', fontSize: '1.1rem', color: 'var(--text-color)' }}>
      {paragraph}
    </p>
  ));

  return (
    <div className="animate-fade-in container" style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '80px' }}>
      <Link to="/blog" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', textDecoration: 'none', marginBottom: '32px', fontWeight: 500, transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--primary-color)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}>
        <ArrowLeft size={20} /> Back to Blogs
      </Link>
      
      <div className="glass-panel" style={{ padding: '40px' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '24px', lineHeight: 1.2 }}>
          {blog.title}
        </h1>
        
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '40px', paddingBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary-color), var(--accent-color))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <User size={16} color="white" />
            </div>
            <strong style={{ color: 'var(--text-color)' }}>{blog.author}</strong>
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Calendar size={18} /> {blog.date}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Clock size={18} /> {blog.readTime}</span>
        </div>
        
        <div style={{ color: 'var(--text-color)', fontSize: '1.1rem' }}>
          {formattedContent}
        </div>
      </div>
    </div>
  );
};

export default BlogPost;
