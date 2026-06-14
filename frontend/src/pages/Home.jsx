import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/posts');
        setPosts(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching posts:", error);
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading) {
    return <div className="container flex justify-center mt-8"><div className="animate-fade-in" style={{fontWeight: '600'}}>Loading incredible stories...</div></div>;
  }

  return (
    <div className="container" style={{ paddingBottom: '4rem' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '4rem', marginTop: '3rem', fontSize: '3rem', color: 'var(--text-primary)', letterSpacing: '-1.5px' }}>
        Discover The Extraordinary
      </h1>
      
      {posts.length === 0 ? (
        <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '1.1rem' }}>No stories yet. Be the first to write one!</div>
      ) : (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', 
          gap: '2.5rem' 
        }}>
          {posts.map((post, i) => (
            <Link to={`/post/${post._id}`} key={post._id} className="neu-card neu-card-interactive animate-fade-in" style={{ animationDelay: `${i * 0.1}s`, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              {post.coverImage ? (
                <div style={{ height: '220px', width: '100%', overflow: 'hidden' }}>
                  <img src={post.coverImage} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ) : (
                <div style={{ height: '220px', width: '100%', backgroundColor: '#cbd5e1' }} />
              )}
              <div style={{ padding: '1.75rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ marginBottom: '0.75rem', fontSize: '1.35rem', lineHeight: '1.3' }}>{post.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem', flex: 1, lineHeight: '1.6' }}>
                  {post.content.substring(0, 120)}...
                </p>
                <div className="flex justify-between items-center" style={{ marginTop: 'auto' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '500' }}>By {post.author?.username || 'Unknown'}</span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--accent-primary)', fontWeight: '600' }}>Read more →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
