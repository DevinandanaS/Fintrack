import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  netWorth: 14250.75,
  privacyMask: false,
  transactions: [
    { id: 1, date: '2026-04-05', vendor: 'Starbucks', category: 'Food', amount: -5.40, type: 'expense' },
    { id: 2, date: '2026-04-04', vendor: 'Employer Inc', category: 'Salary', amount: 3500.00, type: 'income' },
    { id: 3, date: '2026-04-03', vendor: 'Amazon', category: 'Shopping', amount: -45.99, type: 'expense' },
    { id: 4, date: '2026-04-02', vendor: 'Uber', category: 'Transport', amount: -15.00, type: 'expense' },
    { id: 5, date: '2026-04-01', vendor: 'Whole Foods', category: 'Groceries', amount: -120.50, type: 'expense' },
  ],
  budgets: [
    { category: 'Food', limit: 500, spent: 340 },
    { category: 'Shopping', limit: 300, spent: 280 },
    { category: 'Transport', limit: 150, spent: 45 },
  ],
  accounts: [
    { id: 'acc1', name: 'Chase Checking', type: 'bank', balance: 4500.25, lastSync: '10 mins ago', color: '#1B4A9E' },
    { id: 'acc2', name: 'Amex Platinum', type: 'credit', balance: -1250.00, lastSync: '2 hours ago', color: '#8b5cf6' },
    { id: 'acc3', name: 'Cash Wallet', type: 'manual', balance: 350.00, lastSync: 'Just now', color: '#10b981' }
  ],
  currency: 'USD'
};

export const financeSlice = createSlice({
  name: 'finance',
  initialState,
  reducers: {
    setCurrency: (state, action) => {
      state.currency = action.payload;
    },
    togglePrivacy: (state) => {
      state.privacyMask = !state.privacyMask;
    },
    addTransaction: (state, action) => {
      state.transactions.unshift(action.payload);
      if (action.payload.type === 'expense') {
        state.netWorth += action.payload.amount; // Since amount is negative
      } else {
        state.netWorth += action.payload.amount;
      }
    },
    addAccount: (state, action) => {
      state.accounts.push(action.payload);
    }
  },
});

export const { togglePrivacy, addTransaction, addAccount, setCurrency } = financeSlice.actions;

export default financeSlice.reducer;
