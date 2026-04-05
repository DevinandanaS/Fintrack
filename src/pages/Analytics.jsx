import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { Bar } from 'react-chartjs-2';
import { Calendar, Download, TrendingUp, TrendingDown, Lightbulb, PieChart } from 'lucide-react';

const HeatmapCell = ({ intensity }) => {
  const colors = [
    'rgba(255,255,255,0.05)',
    'var(--accent-primary)',
    'var(--accent-secondary)',
    '#a855f7',
    '#d946ef'
  ];
  return (
    <div style={{
      width: '14px',
      height: '14px',
      borderRadius: '3px',
      background: intensity > 0 ? colors[intensity] : 'rgba(255,255,255,0.05)',
      opacity: intensity > 0 ? 0.4 + (intensity * 0.15) : 1
    }} />
  );
};

const Analytics = () => {
  const { transactions, currency } = useSelector((state) => state.finance);
  const { role } = useSelector((state) => state.auth);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: currency }).format(amount);
  };

  // Compute Insights dynamically
  const insights = useMemo(() => {
    if (!transactions || transactions.length === 0) return null;

    const expenses = transactions.filter(tx => tx.type === 'expense');
    const incomes = transactions.filter(tx => tx.type === 'income');
    
    // Categorical breakdown
    const categoryTotals = {};
    expenses.forEach(tx => {
      categoryTotals[tx.category] = (categoryTotals[tx.category] || 0) + Math.abs(tx.amount);
    });
    
    let topCategory = 'None';
    let topAmount = 0;
    Object.keys(categoryTotals).forEach(cat => {
      if (categoryTotals[cat] > topAmount) {
        topAmount = categoryTotals[cat];
        topCategory = cat;
      }
    });

    const totalExpense = expenses.reduce((acc, curr) => acc + Math.abs(curr.amount), 0);
    const topPercent = totalExpense > 0 ? Math.round((topAmount / totalExpense) * 100) : 0;

    // Simulate Last Month logic securely falling back to mock reference since dummy dataset implies single month
    const mockLastMonthExpense = 1200; 
    const isSpendingDown = totalExpense <= mockLastMonthExpense;
    const spendingDelta = Math.abs(totalExpense - mockLastMonthExpense);
    const spendingDeltaPct = Math.round((spendingDelta / mockLastMonthExpense) * 100);

    return {
      topCategory,
      topAmount,
      topPercent,
      totalExpense,
      mockLastMonthExpense,
      isSpendingDown,
      spendingDelta,
      spendingDeltaPct
    };
  }, [transactions]);

  const barData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Net Worth Growth',
        data: [10000, 10500, 11200, 11000, 12500, 13100, 14000, 13800, 14500, 15200, 16000, 17500],
        backgroundColor: 'rgba(99, 102, 241, 0.5)',
        borderColor: '#6366f1',
        borderWidth: 1,
        borderRadius: 4
      }
    ]
  };

  const heatmapDays = Array.from({ length: 90 }, () => Math.floor(Math.random() * 5));

  if (!insights) {
    return (
      <div className="flex-col items-center justify-center h-full gap-4 text-center" style={{ minHeight: '60vh', color: 'var(--text-secondary)' }}>
        <PieChart size={48} opacity={0.5} />
        <h2>Not Enough Data</h2>
        <p>Please log some transactions first to generate actionable insights.</p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in flex-col gap-6" style={{ display: 'flex' }}>
      <header className="flex justify-between items-center">
        <div>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>Insights & Analytics</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Deep dive into your financial habits and trends.</p>
        </div>
      </header>

      {/* AI Smart Insights */}
      <div className="glass-panel" style={{ padding: '1.5rem', background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(99, 102, 241, 0.05))', borderLeft: '4px solid var(--success)' }}>
        <div className="flex items-center gap-3" style={{ marginBottom: '0.5rem' }}>
          <Lightbulb size={24} color="var(--success)" />
          <h3 style={{ margin: 0 }}>Smart Observation</h3>
        </div>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-primary)', lineHeight: '1.5' }}>
          You are currently spending <strong>{insights.topPercent}%</strong> of your entire outgoing budget precisely on <strong>{insights.topCategory}</strong>. 
          {insights.topPercent > 40 ? ' This indicates highly concentrated expenditure heavily leaning towards one category. Consider setting a strict limit in Budgeting tracking.' : ' Your spending is healthily diversified across categories!'}
        </p>
      </div>

      {/* Comparisons */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
        <div className="glass-panel flex-col gap-2" style={{ padding: '1.5rem' }}>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Highest Spending Category</p>
          <div className="flex items-end gap-4" style={{ marginBottom: '0.5rem' }}>
            <h3 style={{ fontSize: '2rem', margin: 0 }}>{insights.topCategory}</h3>
            <span style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }}>({formatCurrency(insights.topAmount)})</span>
          </div>
          <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: 'var(--radius-full)' }}>
            <div style={{ width: `${insights.topPercent}%`, height: '100%', background: 'var(--danger)', borderRadius: 'var(--radius-full)' }} />
          </div>
        </div>

        <div className="glass-panel flex-col gap-2" style={{ padding: '1.5rem' }}>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Monthly Comparison (Vs. Mock Last Month)</p>
          <div className="flex items-end gap-4">
            <h3 style={{ fontSize: '2rem', margin: 0 }}>{formatCurrency(insights.totalExpense)}</h3>
            <div className="flex items-center gap-1" style={{ color: insights.isSpendingDown ? 'var(--success)' : 'var(--danger)', marginBottom: '0.5rem' }}>
              {insights.isSpendingDown ? <TrendingDown size={18} /> : <TrendingUp size={18} />}
              <span>{insights.spendingDeltaPct}% {insights.isSpendingDown ? 'Decrease' : 'Increase'}</span>
            </div>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            {insights.isSpendingDown ? 'Great job! You spent less this month.' : 'Watch out, your outgoing expenses grew.'}
          </p>
        </div>
      </div>

      {/* Middle Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
        
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Yearly Growth (Net Worth)</h3>
          <div style={{ height: '300px' }}>
            <Bar data={barData} options={{ responsive: true, maintainAspectRatio: false, scales: { y: { grid: { color: 'rgba(255,255,255,0.05)' } }, x: { grid: { color: 'rgba(255,255,255,0.05)' } } } }} />
          </div>
        </div>

        <div className="glass-panel flex-col" style={{ padding: '1.5rem' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Generate Report</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '0.875rem' }}>Export a detailed, tax-ready PDF report of your statements.</p>
          
          <div className="flex-col gap-4">
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Select Month</label>
              <select className="input-field" style={{ appearance: 'none', background: 'var(--bg-glass)' }}>
                <option>April 2026</option>
                <option>March 2026</option>
                <option>February 2026</option>
              </select>
            </div>
            <button 
              className={role === 'admin' ? 'btn-primary' : 'btn-secondary'} 
              style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginTop: '1rem', opacity: role === 'admin' ? 1 : 0.6 }}
              disabled={role !== 'admin'}
            >
              <Download size={18} /> {role === 'admin' ? 'Download PDF' : 'Admins Only'}
            </button>
          </div>
        </div>
      </div>

      {/* Heatmap */}
      <div className="glass-panel" style={{ padding: '1.5rem', overflowX: 'auto' }}>
        <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
          <h3>Spending Heatmap</h3>
          <div className="flex items-center gap-2 text-sm text-secondary" style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            <Calendar size={16} /> Last 90 Days
          </div>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(14px, 1fr))', gap: '4px', maxWidth: '800px' }}>
          {heatmapDays.map((intensity, idx) => (
             <HeatmapCell key={idx} intensity={intensity} />
          ))}
        </div>
        <div className="flex items-center gap-2" style={{ marginTop: '1rem', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
          <span>Less</span>
          <div className="flex gap-1">
            <HeatmapCell intensity={0} />
            <HeatmapCell intensity={1} />
            <HeatmapCell intensity={2} />
            <HeatmapCell intensity={3} />
            <HeatmapCell intensity={4} />
          </div>
          <span>More Spending</span>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
