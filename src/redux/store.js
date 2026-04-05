import { configureStore } from '@reduxjs/toolkit';
import financeReducer from './slices/financeSlice';
import authReducer from './slices/authSlice';

const loadState = () => {
  try {
    const serializedState = localStorage.getItem('fintrack_state');
    if (serializedState === null) {
      return undefined;
    }
    const state = JSON.parse(serializedState);
    // Backward compatibility schema check
    if (!state.finance || !state.finance.currency || !state.auth || !state.auth.theme) {
      return undefined; 
    }
    if (!state.auth.role) {
      state.auth.role = 'admin';
    }
    return state;
  } catch (err) {
    return undefined;
  }
};

const saveState = (state) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem('fintrack_state', serializedState);
  } catch {
    // ignore write errors
  }
};

const preloadedState = loadState();

export const store = configureStore({
  reducer: {
    finance: financeReducer,
    auth: authReducer,
  },
  preloadedState,
});

store.subscribe(() => {
  saveState({
    finance: store.getState().finance,
    auth: store.getState().auth,
  });
});
