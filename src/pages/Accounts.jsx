import React from 'react';
import { useSelector } from 'react-redux';
import { Plus, CreditCard, Banknote, RefreshCw } from 'lucide-react';

const Accounts = () => {
  const { accounts, currency } = useSelector((state) => state.finance);
  const { role } = useSelector((state) => state.auth);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: currency }).format(amount);
  };

  return (
    <div className="animate-fade-in flex-col gap-6" style={{ display: 'flex' }}>
      <header className="flex justify-between items-center">
        <div>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>Accounts & Wallets</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Manage your bank connections and manual cash.</p>
        </div>
        {role === 'admin' && (
          <button className="btn-primary flex items-center gap-2">
            <Plus size={18} /> Link Account
          </button>
        )}
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {accounts.map(acc => (
          <div key={acc.id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
            {/* Decoration */}
            <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', background: acc.color, filter: 'blur(40px)', opacity: 0.3 }} />
            
            <div className="flex justify-between items-start" style={{ marginBottom: '2rem', position: 'relative', zIndex: 1 }}>
              <div style={{ background: 'rgba(255,255,255,0.1)', padding: '0.75rem', borderRadius: '12px' }}>
                {acc.type === 'manual' ? <Banknote size={24} color={acc.color} /> : <CreditCard size={24} color={acc.color} />}
              </div>
              <span style={{ background: 'rgba(0,0,0,0.3)', padding: '0.25rem 0.75rem', borderRadius: '12px', fontSize: '0.75rem', textTransform: 'capitalize' }}>
                {acc.type}
              </span>
            </div>
            
            <div style={{ position: 'relative', zIndex: 1 }}>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>{acc.name}</p>
              <h3 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>{formatCurrency(acc.balance)}</h3>
            </div>
            
            <div className="flex justify-between items-center" style={{ marginTop: 'auto', borderTop: '1px solid var(--border-glass)', paddingTop: '1rem', position: 'relative', zIndex: 1 }}>
              <div className="flex items-center gap-2" style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                <RefreshCw size={14} /> Synced: {acc.lastSync}
              </div>
              <button style={{ color: 'var(--accent-primary)', fontSize: '0.875rem', fontWeight: '500' }}>Manage</button>
            </div>
          </div>
        ))}

        {/* Add New Card Slot */}
        {role === 'admin' && (
          <div className="glass-panel flex-col items-center justify-center" style={{ padding: '2rem', borderStyle: 'dashed', cursor: 'pointer', transition: 'all 0.2s ease', ':hover': { background: 'rgba(255,255,255,0.05)' } }}>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
              <Plus size={32} color="var(--text-secondary)" />
            </div>
            <h3 style={{ color: 'var(--text-secondary)' }}>Add Wallet</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', textAlign: 'center', marginTop: '0.5rem' }}>Connect a bank or manual cash tracker</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Accounts;
