import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [form, setForm]       = useState({ email: '', password: '' });
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate  = useNavigate();

  const handleChange = (e) => { setForm({ ...form, [e.target.name]: e.target.value }); setError(''); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { setError('Please fill in all fields.'); return; }
    setLoading(true);
    try {
      const res = await authAPI.login(form);
      if (res.data.success) {
        login(res.data);
        navigate(res.data.role === 'ADMIN' ? '/admin' : '/events');
      } else {
        setError(res.data.message);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-icon">🔐</div>
          <h1 className="auth-title">Welcome Back!</h1>
          <p className="auth-sub">Sign in to your EventFlow account</p>
        </div>

        {error && <div className="alert alert-error">⚠️ {error}</div>}

        <div className="alert alert-info" style={{fontSize:'.8rem'}}>
          💡 <strong>Admin:</strong> admin@eventflow.com / admin123 &nbsp;|&nbsp;
          <strong>User:</strong> john@example.com / user123
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" name="email" className="form-input"
              placeholder="you@example.com" value={form.email} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" name="password" className="form-input"
              placeholder="••••••••" value={form.password} onChange={handleChange} />
          </div>
          <button type="submit" className="btn btn-primary btn-full" disabled={loading} style={{marginTop:'.5rem'}}>
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div className="auth-footer">
          Don't have an account? <Link to="/register">Create one free</Link>
        </div>
      </div>
    </div>
  );
};
export default Login;
