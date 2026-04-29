import { createSlice } from '@reduxjs/toolkit';

const loadVerifications = () => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('basapro_verifications');
    return saved ? JSON.parse(saved) : [];
  }
  return [];
};

const verificationSlice = createSlice({
  name: 'verifications',
  initialState: { list: loadVerifications() },
  reducers: {
    addToVerification: (state, action) => {
      state.list.unshift(action.payload);
      localStorage.setItem('basapro_verifications', JSON.stringify(state.list));
    },
    removeFromVerification: (state, action) => {
      state.list = state.list.filter(v => v.id !== action.payload);
      localStorage.setItem('basapro_verifications', JSON.stringify(state.list));
    }
  }
});

export const { addToVerification, removeFromVerification } = verificationSlice.actions;
export default verificationSlice.reducer;