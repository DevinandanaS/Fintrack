import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Search, Download, Plus, ArrowUpRight, ArrowDownRight, ArrowUpDown } from 'lucide-react';

const Transactions = () => {
  const { transactions, currency } = useSelector((state) => state.finance);
  const { role } = useSelector((state) => state.auth);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('date-desc');

  let processedData = transactions.filter(tx => {
    const matchesSearch = tx.vendor.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          tx.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || tx.type === filterType;
    return matchesSearch && matchesType;
  });

  processedData.sort((a, b) => {
    if (sortBy === 'date-desc') return new Date(b.date) - new Date(a.date);
    if (sortBy === 'date-asc') return new Date(a.date) - new Date(b.date);
    if (sortBy === 'amount-desc') return Math.abs(b.amount) - Math.abs(a.amount);
    if (sortBy === 'amount-asc') return Math.abs(a.amount) - Math.abs(b.amount);
    return 0;
  });

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: currency }).format(amount);
  };

  const handleExportCSV = () => {
    if (processedData.length === 0) {
      alert('No data to export!');
      return;
    }
    
    let csvContent = "Date,Vendor / Description,Category,Type,Amount\n";
    processedData.forEach(tx => {
      const vendor = `"${tx.vendor.replace(/"/g, '""')}"`;
      const cat = `"${tx.category}"`;
      const typeStr = tx.type === 'income' ? 'Income' : 'Expense';
      const sign = tx.type === 'income' ? '' : '-';
      csvContent += `${tx.date},${vendor},${cat},${typeStr},${sign}${Math.abs(tx.amount)}\n`;
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `transactions_export.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="animate-fade-in flex-col gap-6" style={{ display: 'flex', position: 'relative', minHeight: '100%' }}>
      <header className="flex justify-between items-center">
        <div>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>Transactions</h2>
          <p style={{ color: 'var(--text-secondary)' }}>View and manage your recent ledger.</p>
        </div>
        <div className="flex gap-4">
          <button className="btn-secondary flex items-center gap-2" onClick={handleExportCSV}>
            <Download size={18} /> Export CSV
          </button>
          {role === 'admin' && (
            <button className="btn-primary flex items-center gap-2">
              <Plus size={18} /> Add Entry
            </button>
          )}
        </div>
      </header>

      {/* Toolbar */}
      <div className="glass-panel flex justify-between items-center gap-4" style={{ padding: '1rem 1.5rem', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: '200px' }}>
          <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input 
            type="text" 
            placeholder="Search by vendor or category..." 
            className="input-field"
            style={{ paddingLeft: '2.5rem' }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-4 items-center">
          <div className="flex items-center gap-2">
            <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Type:</span>
            <select className="input-field" style={{ padding: '0.5rem', width: 'auto' }} value={filterType} onChange={(e) => setFilterType(e.target.value)}>
              <option value="all">All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Sort:</span>
            <select className="input-field" style={{ padding: '0.5rem', width: 'auto' }} value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="amount-desc">Amount (High-Low)</option>
              <option value="amount-asc">Amount (Low-High)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="glass-panel" style={{ overflow: 'hidden', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '700px' }}>
          <thead>
            <tr style={{ background: 'rgba(255,255,255,0.05)', borderBottom: '1px solid var(--border-glass)' }}>
              <th style={{ padding: '1rem 1.5rem', fontWeight: '500', color: 'var(--text-secondary)' }}>Date</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: '500', color: 'var(--text-secondary)' }}>Vendor / Description</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: '500', color: 'var(--text-secondary)' }}>Category</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: '500', color: 'var(--text-secondary)' }}>Type</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: '500', color: 'var(--text-secondary)', textAlign: 'right' }}>Amount</th>
              <th style={{ padding: '1rem 1.5rem', fontWeight: '500', color: 'var(--text-secondary)', textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {processedData.map(tx => (
              <tr key={tx.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', transition: 'background 0.2s', ':hover': { backgroundColor: 'rgba(255,255,255,0.02)' } }}>
                <td style={{ padding: '1rem 1.5rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>{tx.date}</td>
                <td style={{ padding: '1rem 1.5rem', fontWeight: '500' }}>{tx.vendor}</td>
                <td style={{ padding: '1rem 1.5rem' }}>
                  <span style={{ padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', background: 'rgba(99, 102, 241, 0.1)', color: '#a5b4fc', fontSize: '0.875rem' }}>
                    {tx.category}
                  </span>
                </td>
                <td style={{ padding: '1rem 1.5rem', textTransform: 'capitalize' }}>
                  <div className="flex items-center gap-1" style={{ color: tx.type === 'income' ? 'var(--success)' : 'var(--danger)' }}>
                    {tx.type === 'income' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                    {tx.type}
                  </div>
                </td>
                <td style={{ padding: '1rem 1.5rem', textAlign: 'right', fontWeight: '600', color: tx.type === 'income' ? 'var(--success)' : 'var(--text-primary)' }}>
                  {tx.type === 'income' ? '+' : '-'}{formatCurrency(Math.abs(tx.amount))}
                </td>
                <td style={{ padding: '1rem 1.5rem', textAlign: 'center' }}>
                  {role === 'admin' ? (
                    <button style={{ color: 'var(--accent-primary)', fontSize: '0.875rem', fontWeight: '500' }}>Edit</button>
                  ) : (
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>-</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {processedData.length === 0 && (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
            No transactions found.
          </div>
        )}
      </div>

    </div>
  );
};

export default Transactions;
