import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../redux/slices/authSlice';
import { TrendingUp, Mail, Lock, Loader2 } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const dispatch = useDispatch();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    setLoading(true);
    
    // Mock API Integration for login
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      if (email === 'user@example.com' && password === 'password') {
        dispatch(login({ email, name: 'John Doe' }));
      } else {
        // Just accept any login for demo purposes, or enforce specific?
        // Let's accept any login to make it easy to test
        dispatch(login({ email, name: email.split('@')[0] }));
      }
    } catch (err) {
      setError('An error occurred during login.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center h-full w-full" style={{ minHeight: '100vh', background: 'var(--bg-dark)' }}>
      <div className="glass-panel animate-fade-in" style={{ padding: '3rem', width: '100%', maxWidth: '420px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div className="flex-col items-center justify-center text-center gap-4">
          <div style={{
            background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
            padding: '1rem',
            borderRadius: '16px',
            display: 'inline-flex',
            boxShadow: 'var(--shadow-glow)',
            marginBottom: '1rem'
          }}>
            <TrendingUp size={32} color="white" />
          </div>
          <h1 style={{ fontSize: '2rem' }} className="text-gradient">FinTrack</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Sign in to manage your finances.</p>
        </div>

        <form onSubmit={handleLogin} className="flex-col gap-4">
          {error && (
            <div style={{ padding: '0.75rem', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', borderRadius: 'var(--radius-md)', fontSize: '0.875rem', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
              {error}
            </div>
          )}

          <div style={{ position: 'relative' }}>
            <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input 
              type="email" 
              placeholder="Email ID (e.g., test@test.com)" 
              className="input-field" 
              style={{ paddingLeft: '2.75rem' }}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div style={{ position: 'relative' }}>
            <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input 
              type="password" 
              placeholder="Password" 
              className="input-field" 
              style={{ paddingLeft: '2.75rem' }}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button 
            type="submit" 
            className="btn-primary w-full flex justify-center items-center gap-2" 
            style={{ marginTop: '1rem', height: '48px' }}
            disabled={loading}
          >
            {loading ? <Loader2 size={18} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} /> : 'Login to Dashboard'}
          </button>
        </form>

        <div style={{ textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Tip: You can use any email and password for this demo.
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Login;
