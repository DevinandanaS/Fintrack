import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Sun, Moon, User, ChevronDown } from 'lucide-react';
import { toggleTheme, setRole } from '../redux/slices/authSlice';
import { setCurrency } from '../redux/slices/financeSlice';

const Header = () => {
  const dispatch = useDispatch();
  const { theme, user, role } = useSelector(state => state.auth);
  const { currency } = useSelector(state => state.finance);
  const [profileOpen, setProfileOpen] = useState(false);

  const currencies = ['USD', 'EUR', 'GBP', 'INR', 'JPY', 'CAD', 'AUD'];

  return (
    <header className="flex justify-between items-center" style={{ padding: '1rem 2rem', borderBottom: '1px solid var(--border-glass)', background: 'var(--bg-glass)', backdropFilter: 'blur(10px)', position: 'sticky', top: 0, zIndex: 50 }}>
      <div>
        {/* Placeholder for left side if needed, e.g. mobile menu toggle */}
      </div>

      <div className="flex items-center gap-4">
        {/* Role Selector */}
        <select 
          className="input-field" 
          style={{ padding: '0.5rem 1rem', width: 'auto', background: 'transparent' }}
          value={role || 'admin'}
          onChange={(e) => dispatch(setRole(e.target.value))}
        >
          <option value="admin" style={{ color: 'black' }}>Admin View</option>
          <option value="viewer" style={{ color: 'black' }}>Viewer View</option>
        </select>

        {/* Currency Selector */}
        <select 
          className="input-field" 
          style={{ padding: '0.5rem 1rem', width: 'auto', background: 'transparent' }}
          value={currency}
          onChange={(e) => dispatch(setCurrency(e.target.value))}
        >
          {currencies.map(cur => (
            <option key={cur} value={cur} style={{ color: 'black' }}>{cur}</option>
          ))}
        </select>

        {/* Theme Toggle */}
        <button 
          onClick={() => dispatch(toggleTheme())}
          className="btn-icon-only"
          style={{ width: '40px', height: '40px', background: 'rgba(255,255,255,0.05)' }}
        >
          {theme === 'dark' ? <Sun size={20} color="var(--warning)" /> : <Moon size={20} color="var(--accent-primary)" />}
        </button>

        {/* Profile Dropdown */}
        <div style={{ position: 'relative' }}>
          <button 
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2"
            style={{ padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-full)', transition: 'all 0.2s', border: '1px solid var(--border-glass)' }}
          >
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <User size={16} color="white" />
            </div>
            <span style={{ fontWeight: '500', display: 'none' }} className="sm-show">{user?.name || 'User'}</span>
            <ChevronDown size={16} color="var(--text-secondary)" />
          </button>

          {profileOpen && (
            <div className="glass-panel animate-fade-in" style={{ position: 'absolute', top: 'calc(100% + 0.5rem)', right: 0, minWidth: '220px', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <p style={{ fontWeight: '600', marginBottom: '0.25rem' }}>{user?.name || 'John Doe'}</p>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1rem', wordBreak: 'break-all' }}>{user?.email || 'user@example.com'}</p>
              <hr style={{ border: 'none', borderTop: '1px solid var(--border-glass)', margin: '0.5rem 0' }} />
              <button style={{ textAlign: 'left', padding: '0.5rem', borderRadius: 'var(--radius-sm)', transition: 'background 0.2s' }} onMouseOver={e=>e.currentTarget.style.background='rgba(255,255,255,0.05)'} onMouseOut={e=>e.currentTarget.style.background='transparent'}>
                Profile Settings
              </button>
            </div>
          )}
        </div>
      </div>
      
      {/* Mobile nav visibility utility helper */}
      <style>{`
        @media (min-width: 640px) { .sm-show { display: inline !important; } }
      `}</style>
    </header>
  );
};

export default Header;
