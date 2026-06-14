import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const CreateEditPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const isEdit = !!id;

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit) {
      const fetchPost = async () => {
        try {
          const { data } = await axios.get(`http://localhost:5000/api/posts/${id}`);
          if (data.author._id !== user._id) {
            navigate('/');
          } else {
            setTitle(data.title);
            setContent(data.content);
            setCoverImage(data.coverImage || '');
          }
        } catch (err) {
          setError('Failed to load post');
        }
      };
      fetchPost();
    }
  }, [id, isEdit, user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const postData = { title, content, coverImage };

      if (isEdit) {
        await axios.put(`http://localhost:5000/api/posts/${id}`, postData, config);
        navigate(`/post/${id}`);
      } else {
        const { data } = await axios.post('http://localhost:5000/api/posts', postData, config);
        navigate(`/post/${data._id}`);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div className="container flex justify-center" style={{ marginTop: '3rem', paddingBottom: '4rem' }}>
      <div className="neu-card animate-fade-in" style={{ width: '100%', maxWidth: '800px', padding: '3rem' }}>
        <h2 style={{ marginBottom: '2rem', fontSize: '2.25rem', textAlign: 'center' }}>
          {isEdit ? 'Edit Your Story' : 'Draft a New Story'}
        </h2>
        {error && <div style={{ color: 'var(--danger)', marginBottom: '1.5rem', textAlign: 'center', fontWeight: '500' }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: '2rem' }}>
            <label className="form-label">Title</label>
            <input 
              type="text" 
              className="neu-input" 
              placeholder="A Catchy Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              style={{ fontSize: '1.5rem', fontWeight: '600', padding: '1.25rem' }}
            />
          </div>
          <div className="form-group" style={{ marginBottom: '2rem' }}>
            <label className="form-label">Cover Image URL (Optional)</label>
            <input 
              type="text" 
              className="neu-input" 
              placeholder="https://example.com/image.jpg"
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
            />
          </div>
          {coverImage && (
            <div className="neu-card" style={{ marginBottom: '2rem', overflow: 'hidden', maxHeight: '300px', padding: '0.5rem' }}>
              <img src={coverImage} alt="Cover Preview" style={{ width: '100%', objectFit: 'cover', borderRadius: '14px' }} />
            </div>
          )}
          <div className="form-group" style={{ marginBottom: '3rem' }}>
            <label className="form-label">Content</label>
            <textarea 
              className="neu-input" 
              placeholder="Tell your story..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              style={{ minHeight: '400px', resize: 'vertical', lineHeight: '1.8' }}
            />
          </div>
          <div className="flex justify-between items-center">
            <button type="button" className="neu-btn" onClick={() => navigate(-1)}>Cancel</button>
            <button type="submit" className="neu-btn neu-btn-primary" style={{ padding: '1rem 2rem' }}>
              {isEdit ? 'Save Changes' : 'Publish Story'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateEditPost;
