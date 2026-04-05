import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Eye, EyeOff, ArrowUpRight, ArrowDownRight, Wallet } from 'lucide-react';
import { togglePrivacy } from '../redux/slices/financeSlice';
import { Line, Doughnut } from 'react-chartjs-2';

const Overview = () => {
  const { netWorth, privacyMask, transactions, currency } = useSelector((state) => state.finance);
  const dispatch = useDispatch();

  const formatCurrency = (amount) => {
    if (privacyMask) return '****';
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: currency }).format(amount);
  };

  const lineChartData = {
    labels: ['1st', '5th', '10th', '15th', '20th', '25th', '30th'],
    datasets: [
      {
        label: 'Income',
        data: [0, 3500, 3500, 3500, 3500, 3500, 3500],
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Expenses',
        data: [120, 150, 450, 800, 950, 1200, 1340],
        borderColor: '#ef4444',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        fill: true,
        tension: 0.4,
      }
    ]
  };

  const doughnutData = {
    labels: ['Housing', 'Food', 'Transport', 'Shopping'],
    datasets: [{
      data: [35, 25, 20, 20],
      backgroundColor: ['#6366f1', '#10b981', '#f59e0b', '#ef4444'],
      borderWidth: 0,
      hoverOffset: 4
    }]
  };

  return (
    <div className="animate-fade-in flex-col gap-6" style={{ display: 'flex' }}>
      <header className="flex justify-between items-center">
        <div>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>Dashboard</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Welcome back! Here's your financial summary.</p>
        </div>
      </header>

      {/* Top Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
        {/* Total Balance */}
        <div className="glass-panel" style={{ padding: '1.5rem', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(139, 92, 246, 0.1))', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
          <div className="flex justify-between items-center" style={{ marginBottom: '1rem' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Total Net Worth</span>
            <button onClick={() => dispatch(togglePrivacy())} className="btn-icon-only" style={{ color: 'var(--text-secondary)' }}>
              {privacyMask ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          <h3 style={{ fontSize: '2.5rem', fontWeight: '700' }} className="text-gradient">{formatCurrency(netWorth)}</h3>
          <div className="flex items-center gap-2" style={{ marginTop: '1rem', color: 'var(--success)' }}>
            <ArrowUpRight size={16} />
            <span style={{ fontSize: '0.875rem' }}>+2.4% this month</span>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="glass-panel flex-col justify-center" style={{ padding: '1.5rem' }}>
          <div className="flex items-center gap-4">
            <div style={{ padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: 'var(--radius-md)' }}>
              <ArrowUpRight size={24} color="var(--success)" />
            </div>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Total Income</p>
              <h4 style={{ fontSize: '1.5rem' }}>{formatCurrency(3500)}</h4>
            </div>
          </div>
        </div>

        <div className="glass-panel flex-col justify-center" style={{ padding: '1.5rem' }}>
          <div className="flex items-center gap-4">
            <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: 'var(--radius-md)' }}>
              <ArrowDownRight size={24} color="var(--danger)" />
            </div>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Total Expenses</p>
              <h4 style={{ fontSize: '1.5rem' }}>{formatCurrency(1340)}</h4>
            </div>
          </div>
        </div>

        <div className="glass-panel flex-col justify-center" style={{ padding: '1.5rem' }}>
          <div className="flex items-center gap-4">
            <div style={{ padding: '1rem', background: 'rgba(245, 158, 11, 0.1)', borderRadius: 'var(--radius-md)' }}>
              <Wallet size={24} color="var(--warning)" />
            </div>
            <div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Total Savings</p>
              <h4 style={{ fontSize: '1.5rem' }}>{formatCurrency(2160)}</h4>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Spending Trend</h3>
          <div style={{ height: '300px' }}>
            <Line data={lineChartData} options={{ responsive: true, maintainAspectRatio: false, scales: { y: { grid: { color: 'rgba(255,255,255,0.05)' } }, x: { grid: { color: 'rgba(255,255,255,0.05)' } } } }} />
          </div>
        </div>
        
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Category Distribution</h3>
          <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
            <Doughnut data={doughnutData} options={{ cutout: '75%', responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: 'white', padding: 20 } } } }} />
            <div style={{ position: 'absolute', top: '40%', textAlign: 'center' }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>100%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
          <h3>Recent Activity</h3>
          <a href="/transactions" style={{ color: 'var(--accent-primary)', fontSize: '0.875rem', fontWeight: '500' }}>View All →</a>
        </div>
        <div className="flex-col gap-4">
          {transactions.slice(0, 5).map(tx => (
            <div key={tx.id} className="flex justify-between items-center" style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: 'var(--radius-md)' }}>
              <div className="flex items-center gap-4">
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: tx.type === 'income' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  {tx.type === 'income' ? <ArrowUpRight color="var(--success)" size={20} /> : <ArrowDownRight color="var(--danger)" size={20} />}
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: '1rem' }}>{tx.vendor}</h4>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{tx.category} • {tx.date}</span>
                </div>
              </div>
              <div style={{ fontWeight: '600', color: tx.type === 'income' ? 'var(--success)' : 'white' }}>
                {tx.type === 'income' ? '+' : ''}{formatCurrency(tx.amount)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Overview;
