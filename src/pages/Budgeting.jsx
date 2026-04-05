import React from 'react';
import { useSelector } from 'react-redux';
import { Sparkles, AlertTriangle } from 'lucide-react';

const CircularProgress = ({ size = 200, strokeWidth = 15, percentage, color }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle
        stroke="rgba(255,255,255,0.05)"
        fill="transparent"
        strokeWidth={strokeWidth}
        r={radius}
        cx={size / 2}
        cy={size / 2}
      />
      <circle
        stroke={color}
        fill="transparent"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference + ' ' + circumference}
        style={{ strokeDashoffset: offset, transition: 'stroke-dashoffset 1s ease-in-out' }}
        r={radius}
        cx={size / 2}
        cy={size / 2}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
    </svg>
  );
};

const Budgeting = () => {
  const { budgets, currency } = useSelector((state) => state.finance);
  
  const totalLimit = budgets.reduce((acc, b) => acc + b.limit, 0);
  const totalSpent = budgets.reduce((acc, b) => acc + b.spent, 0);
  const overallPercentage = Math.min((totalSpent / totalLimit) * 100, 100);

  const getStatusColor = (percentage) => {
    if (percentage >= 90) return 'var(--danger)';
    if (percentage >= 70) return 'var(--warning)';
    return 'var(--success)';
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: currency, maximumFractionDigits: 0 }).format(amount);
  };

  return (
    <div className="animate-fade-in flex-col gap-6" style={{ display: 'flex' }}>
      <header>
        <h2 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>Budgeting</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Track your limits and spending velocity.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1.5rem' }}>
        {/* Master Budget */}
        <div className="glass-panel flex-col items-center justify-center" style={{ padding: '2rem' }}>
          <h3>Master Budget</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Monthly Overview</p>
          
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <CircularProgress 
              size={240} 
              strokeWidth={18} 
              percentage={overallPercentage} 
              color={getStatusColor(overallPercentage)} 
            />
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{Math.round(overallPercentage)}%</div>
              <div style={{ color: 'var(--text-secondary)' }}>of limit spent</div>
            </div>
          </div>

          <div className="flex justify-between w-full" style={{ marginTop: '2rem' }}>
            <div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Spent</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{formatCurrency(totalSpent)}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Remaining</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{formatCurrency(totalLimit - totalSpent)}</div>
            </div>
          </div>
        </div>

        {/* Category & Forecast */}
        <div className="flex-col gap-6">
          {/* Forecast Widget */}
          <div className="glass-panel" style={{ padding: '1.5rem', background: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(139,92,246,0.1))', border: '1px solid rgba(139,92,246,0.2)' }}>
            <div className="flex items-center gap-3" style={{ marginBottom: '1rem' }}>
              <Sparkles size={20} color="#a5b4fc" />
              <h3 style={{ margin: 0 }} className="text-gradient">AI Forecast</h3>
            </div>
            <p style={{ fontSize: '1.1rem', lineHeight: '1.5' }}>
              Based on your current spending velocity, you will hit your Master Limit in <strong style={{ color: 'var(--warning)' }}>5 days</strong>. We recommend cutting back on <strong>Shopping</strong> to stay on track.
            </p>
          </div>

          {/* Category Cards */}
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Category Limits</h3>
            <div className="flex-col gap-6">
              {budgets.map((budget, idx) => {
                const pct = Math.min((budget.spent / budget.limit) * 100, 100);
                const color = getStatusColor(pct);
                return (
                  <div key={idx}>
                    <div className="flex justify-between items-center" style={{ marginBottom: '0.5rem' }}>
                      <span style={{ fontWeight: '500' }}>{budget.category}</span>
                      <span style={{ color: 'var(--text-secondary)' }}>{formatCurrency(budget.spent)} / {formatCurrency(budget.limit)}</span>
                    </div>
                    <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
                      <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 'var(--radius-full)', transition: 'width 1s ease' }} />
                    </div>
                    {pct >= 90 && (
                      <div className="flex items-center gap-2" style={{ marginTop: '0.5rem', color: 'var(--danger)', fontSize: '0.875rem' }}>
                        <AlertTriangle size={14} /> Critical: Nearing limit!
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Budgeting;
