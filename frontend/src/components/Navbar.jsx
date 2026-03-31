import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isActive = (p) => location.pathname === p ? 'nav-link active' : 'nav-link';

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">EventFlow</Link>

      <div className="navbar-links">
        <Link to="/events" className={isActive('/events')}>Events</Link>
        {user && !isAdmin() && (
          <Link to="/my-bookings" className={isActive('/my-bookings')}>My Tickets</Link>
        )}
        {isAdmin() && (
          <Link to="/admin" className={isActive('/admin')}>
            Admin <span className="nav-badge">PRO</span>
          </Link>
        )}
        {!user && (
          <>
            <Link to="/login" className={isActive('/login')}>Login</Link>
            <Link to="/register" className="btn btn-primary btn-sm" style={{marginLeft:'.5rem'}}>
              Sign Up
            </Link>
          </>
        )}
      </div>

      {user && (
        <div className="nav-user">
          <div className="nav-avatar">{user.name?.charAt(0).toUpperCase()}</div>
          <span style={{color:'var(--text-primary)',fontWeight:500}}>{user.name}</span>
          <button className="btn-logout" onClick={handleLogout}>Logout</button>
        </div>
      )}
    </nav>
  );
};
export default Navbar;
