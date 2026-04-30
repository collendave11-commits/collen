// src/pages/LoginPage.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DB } from '../db/db';

export default function LoginPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('customer');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (tab === 'seller') {
      const cashiers = DB.get('cashiers');
      const user = cashiers.find(
        c => c.username === email && c.password_hash === password && c.status === 'active'
      );
      if (user) navigate('/seller');
      else setError('Invalid credentials. Try: seller / seller123');
    } else {
      if (email && password.length >= 4) navigate('/home');
      else setError('Please enter valid credentials.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">Petalia<em>.</em></div>
        <p className="auth-subtitle">Fresh flowers, delivered with love.</p>
        <div className="auth-tabs">
          <button
            className={`auth-tab ${tab === 'customer' ? 'active' : ''}`}
            onClick={() => setTab('customer')}
          >Customer</button>
          <button
            className={`auth-tab ${tab === 'seller' ? 'active' : ''}`}
            onClick={() => setTab('seller')}
          >Seller</button>
        </div>
        <div className="form-group">
          <label>Email / Username</label>
          <input
            type="text"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="hello@email.com"
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="••••••••"
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
          />
        </div>
        {error && <p className="error-msg">{error}</p>}
        <button className="btn btn-primary btn-full btn-lg" onClick={handleLogin}>
          Sign In
        </button>
        <div className="auth-divider mt-1"><span>new here?</span></div>
        <button className="btn btn-outline btn-full" onClick={() => navigate('/register')}>
          Create Account
        </button>
      </div>
    </div>
  );
}