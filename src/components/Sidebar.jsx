import React from 'react';
import { NavLink } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../redux/slices/authSlice';
import { LayoutDashboard, Receipt, PieChart, Wallet, BarChart3, TrendingUp, LogOut } from 'lucide-react';

const Sidebar = () => {
  const dispatch = useDispatch();

  const navItems = [
    { name: 'Overview', path: '/overview', icon: <LayoutDashboard size={20} /> },
    { name: 'Transactions', path: '/transactions', icon: <Receipt size={20} /> },
    { name: 'Budgeting', path: '/budgeting', icon: <PieChart size={20} /> },
    { name: 'Accounts', path: '/accounts', icon: <Wallet size={20} /> },
    { name: 'Analytics', path: '/analytics', icon: <BarChart3 size={20} /> },
  ];

  return (
    <aside style={{
      width: '260px',
      background: 'var(--bg-glass)',
      backdropFilter: 'blur(10px)',
      borderRight: '1px solid var(--border-glass)',
      display: 'flex',
      flexDirection: 'column',
      padding: '2rem 1.5rem',
    }}>
      <div className="flex items-center gap-4" style={{ marginBottom: '3rem' }}>
        <div style={{
          background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
          padding: '0.5rem',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'var(--shadow-glow)'
        }}>
          <TrendingUp size={24} color="white" />
        </div>
        <h1 style={{ fontSize: '1.5rem', margin: 0 }} className="text-gradient">FinTrack</h1>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '1rem 1.25rem',
              borderRadius: 'var(--radius-md)',
              color: isActive ? 'white' : 'var(--text-secondary)',
              background: isActive ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
              border: isActive ? '1px solid rgba(99, 102, 241, 0.3)' : '1px solid transparent',
              fontWeight: isActive ? '600' : '500',
              transition: 'all 0.2s ease',
            })}
          >
            {item.icon}
            {item.name}
          </NavLink>
        ))}
      </nav>
      
      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <button 
          onClick={() => dispatch(logout())}
          className="flex items-center gap-2"
          style={{ padding: '0.75rem', color: 'var(--text-secondary)', borderRadius: 'var(--radius-md)', transition: 'all 0.2s ease' }}
          onMouseOver={(e) => { e.currentTarget.style.color = 'var(--danger)'; e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)' }}
          onMouseOut={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.background = 'transparent' }}
        >
          <LogOut size={18} /> Logout
        </button>
        <div style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          <p>Premium Plan</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
