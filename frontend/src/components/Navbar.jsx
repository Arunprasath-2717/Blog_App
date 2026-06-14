import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-brand">
          Thira<span>Blog</span>
        </Link>
        <div className="navbar-nav">
          <Link to="/" className="neu-btn" style={{padding: '0.6rem 1.2rem'}}>Home</Link>
          {user ? (
            <>
              <Link to="/create" className="neu-btn neu-btn-primary" style={{padding: '0.6rem 1.2rem', display: 'flex', alignItems: 'center'}}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px' }}>
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                Write
              </Link>
              <span style={{color: 'var(--text-secondary)', fontWeight: '500'}}>Hi, {user.username}</span>
              <button onClick={handleLogout} className="neu-btn neu-btn-danger" style={{padding: '0.6rem 1.2rem'}}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="neu-btn" style={{padding: '0.6rem 1.2rem'}}>Login</Link>
              <Link to="/register" className="neu-btn neu-btn-primary" style={{padding: '0.6rem 1.2rem'}}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
