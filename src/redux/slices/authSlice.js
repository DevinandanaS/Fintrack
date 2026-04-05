import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: false,
  user: null,
  theme: 'dark', // 'dark' or 'light'
  role: 'admin', // 'admin' or 'viewer'
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      state.isAuthenticated = true;
      state.user = action.payload;
      state.role = 'admin'; // reset role or acquire from payload
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
    },
    toggleTheme: (state) => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
    },
    setRole: (state, action) => {
      state.role = action.payload;
    }
  },
});

export const { login, logout, toggleTheme, setRole } = authSlice.actions;

export default authSlice.reducer;
