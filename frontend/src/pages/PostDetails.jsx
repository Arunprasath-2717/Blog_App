import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import CommentSection from '../components/CommentSection';

const PostDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/posts/${id}`);
        setPost(data);
        setLoading(false);
      } catch (err) {
        setError('Post not found');
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        await axios.delete(`http://localhost:5000/api/posts/${id}`, config);
        navigate('/');
      } catch (err) {
        alert('Failed to delete post');
      }
    }
  };

  if (loading) return <div className="container mt-8 flex justify-center animate-fade-in"><div style={{fontWeight: '600'}}>Loading story...</div></div>;
  if (error) return <div className="container mt-8 flex justify-center"><div style={{color: 'var(--danger)', fontWeight: '600'}}>{error}</div></div>;

  return (
    <div className="container animate-fade-in" style={{ maxWidth: '850px', marginTop: '3rem', paddingBottom: '5rem' }}>
      <div className="neu-card" style={{ padding: '0.5rem', marginBottom: '3rem' }}>
        {post.coverImage ? (
          <div style={{ width: '100%', height: '450px', borderRadius: '16px', overflow: 'hidden' }}>
            <img src={post.coverImage} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        ) : (
          <div style={{ width: '100%', height: '200px', borderRadius: '16px', backgroundColor: '#cbd5e1' }} />
        )}
      </div>
      
      <div className="neu-card" style={{ padding: '4rem 3rem' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', lineHeight: '1.1', color: 'var(--text-primary)', letterSpacing: '-1px' }}>{post.title}</h1>
        
        <div className="flex justify-between items-center mb-8" style={{ paddingBottom: '2rem', borderBottom: '2px solid rgba(163, 177, 198, 0.3)' }}>
          <div className="flex items-center gap-4">
            <div style={{ width: '56px', height: '56px', borderRadius: '50%', backgroundColor: '#cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-primary)', fontWeight: 'bold', fontSize: '1.5rem', boxShadow: 'inset 3px 3px 6px rgba(163, 177, 198, 0.5), inset -3px -3px 6px rgba(255, 255, 255, 0.5)' }}>
              {post.author?.username?.charAt(0).toUpperCase()}
            </div>
            <div>
              <div style={{ fontWeight: '600', color: 'var(--text-primary)', fontSize: '1.1rem' }}>{post.author?.username}</div>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                {new Date(post.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </div>
            </div>
          </div>

          {user && user._id === post.author?._id && (
            <div className="flex gap-4">
              <Link to={`/edit/${post._id}`} className="neu-btn">Edit</Link>
              <button onClick={handleDelete} className="neu-btn neu-btn-danger">Delete</button>
            </div>
          )}
        </div>

        <div style={{ fontSize: '1.15rem', lineHeight: '1.9', color: 'var(--text-secondary)', whiteSpace: 'pre-wrap' }}>
          {post.content}
        </div>

        <CommentSection postId={post._id} />
      </div>
    </div>
  );
};

export default PostDetails;
