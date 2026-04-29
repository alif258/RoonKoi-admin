import { createSlice } from '@reduxjs/toolkit';

const loadTenants = () => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('tenants_data');
    return saved ? JSON.parse(saved) : [];
  }
  return [];
};

const tenantsSlice = createSlice({
  name: 'tenants',
  initialState: {
    list: loadTenants(),
  },
  reducers: {
    addTenant: (state, action) => {
      state.list.unshift(action.payload);
      localStorage.setItem('tenants_data', JSON.stringify(state.list));
    },
    removeTenant: (state, action) => {
      state.list = state.list.filter(t => t.id !== action.payload);
      localStorage.setItem('tenants_data', JSON.stringify(state.list));
    }
  }
});

export const { addTenant, removeTenant } = tenantsSlice.actions;
export default tenantsSlice.reducer;