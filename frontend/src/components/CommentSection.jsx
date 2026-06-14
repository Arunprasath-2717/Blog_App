import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const CommentSection = ({ postId }) => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchComments = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/comments/post/${postId}`);
        setComments(data);
      } catch (err) {
        console.error('Failed to load comments');
      }
    };
    fetchComments();
  }, [postId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const { data } = await axios.post('http://localhost:5000/api/comments', { content: newComment, postId }, config);
      setComments([data, ...comments]);
      setNewComment('');
    } catch (err) {
      console.error('Failed to post comment');
    }
  };

  const handleDelete = async (commentId) => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      await axios.delete(`http://localhost:5000/api/comments/${commentId}`, config);
      setComments(comments.filter(c => c._id !== commentId));
    } catch (err) {
      console.error('Failed to delete comment');
    }
  };

  return (
    <div style={{ marginTop: '4rem', paddingTop: '3rem', borderTop: '2px solid rgba(163, 177, 198, 0.3)' }}>
      <h3 style={{ marginBottom: '2rem', fontSize: '1.5rem', color: 'var(--text-primary)' }}>Responses ({comments.length})</h3>
      
      {user ? (
        <form onSubmit={handleSubmit} style={{ marginBottom: '3rem' }}>
          <div className="flex gap-4">
            <input 
              type="text" 
              className="neu-input" 
              placeholder="What are your thoughts?"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              style={{ flex: 1 }}
            />
            <button type="submit" className="neu-btn neu-btn-primary">Respond</button>
          </div>
        </form>
      ) : (
        <div className="neu-card" style={{ padding: '1.5rem', marginBottom: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
          Please log in to leave a response.
        </div>
      )}

      <div className="flex flex-col gap-6">
        {comments.map((comment, i) => (
          <div key={comment._id} className="neu-card animate-fade-in" style={{ padding: '2rem', animationDelay: `${i * 0.1}s` }}>
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-3">
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-primary)', fontWeight: 'bold', fontSize: '1.1rem', boxShadow: 'inset 2px 2px 5px rgba(163, 177, 198, 0.5), inset -2px -2px 5px rgba(255, 255, 255, 0.5)' }}>
                  {comment.author?.username?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div style={{ fontWeight: '600', color: 'var(--text-primary)', fontSize: '0.95rem' }}>{comment.author?.username}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {new Date(comment.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </div>
                </div>
              </div>
              {user && user._id === comment.author?._id && (
                <button 
                  onClick={() => handleDelete(comment._id)} 
                  className="neu-btn neu-btn-danger" 
                  style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                >
                  Delete
                </button>
              )}
            </div>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7' }}>{comment.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommentSection;
