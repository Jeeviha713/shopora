import { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import api from '../utils/api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const successMsg = location.state?.success;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await api.post('/auth/login', form);
      login(data.token, data.user);
      const role = data.user.role;
      if (role === 'admin') navigate('/admin/users');
      else if (role === 'owner') navigate('/owner/products');
      else navigate('/client/products');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fff0f7 0%, #f3e8ff 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20
    }}>
      <div style={{ width: '100%', maxWidth: 420 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            width: 52, height: 52, background: 'linear-gradient(135deg, var(--pink), var(--purple))',
            borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'white', fontSize: 22, fontWeight: 800, margin: '0 auto 12px',
            fontFamily: 'Syne, sans-serif'
          }}>S</div>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 28, fontWeight: 800, color: 'var(--dark)' }}>
            Welcome back
          </h2>
          <p style={{ color: 'var(--gray)', fontSize: 14, marginTop: 6 }}>Login to your Shopora account</p>
        </div>

        <div className="card" style={{ padding: 32 }}>
          {successMsg && <div className="alert alert-success">{successMsg}</div>}
          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email</label>
              <input className="form-control" type="email" placeholder="you@example.com"
                value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input className="form-control" type="password" placeholder="Your password"
                value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
            </div>
            <button className="btn btn-primary" type="submit" disabled={loading}
              style={{ width: '100%', justifyContent: 'center', padding: '12px', fontSize: 15, borderRadius: 10, marginTop: 4 }}>
              {loading ? 'Logging in...' : 'Login →'}
            </button>
          </form>

          <div style={{
            marginTop: 20, padding: '12px', background: 'var(--gray-light)',
            borderRadius: 8, fontSize: 12, color: 'var(--gray)', lineHeight: 1.8
          }}>
            <strong>Demo:</strong> admin@gmail.com / admin@123
          </div>

          <p style={{ textAlign: 'center', marginTop: 16, fontSize: 14, color: 'var(--gray)' }}>
            New here? <Link to="/register" style={{ color: 'var(--pink)', fontWeight: 600 }}>Create account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
