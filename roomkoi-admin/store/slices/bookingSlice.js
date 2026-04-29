import { createSlice } from '@reduxjs/toolkit';

// LocalStorage থেকে ডাটা লোড করার ফাংশন
const loadBookings = () => {
  if (typeof window !== 'undefined') {
    const saved = localStorage.getItem('basapro_bookings');
    return saved ? JSON.parse(saved) : [];
  }
  return [];
};

const bookingSlice = createSlice({
  name: 'bookings',
  initialState: { 
    list: loadBookings() 
  },
  reducers: {
    // ১. নতুন বুকিং যোগ করা
    addBooking: (state, action) => {
      state.list.unshift(action.payload);
      if (typeof window !== 'undefined') {
        localStorage.setItem('basapro_bookings', JSON.stringify(state.list));
      }
    },

    // ২. শুধুমাত্র স্ট্যাটাস আপডেট করা (Verifying -> Confirmed করার জন্য এটিই যথেষ্ট)
    updateBookingStatus: (state, action) => {
      const { id, status } = action.payload;
      const index = state.list.findIndex(b => b.id === id);
      if (index !== -1) {
        state.list[index].status = status;
        // LocalStorage আপডেট নিশ্চিত করা
        if (typeof window !== 'undefined') {
          localStorage.setItem('basapro_bookings', JSON.stringify(state.list));
        }
      }
    },

    // ৩. সম্পূর্ণ বুকিং অবজেক্ট আপডেট করা (ভবিষ্যতে কাজে লাগবে)
    updateBooking: (state, action) => {
      const index = state.list.findIndex(b => b.id === action.payload.id);
      if (index !== -1) {
        state.list[index] = { ...state.list[index], ...action.payload };
        if (typeof window !== 'undefined') {
          localStorage.setItem('basapro_bookings', JSON.stringify(state.list));
        }
      }
    },

    // ৪. বুকিং ডিলিট করা
    deleteBooking: (state, action) => {
      state.list = state.list.filter(b => b.id !== action.payload);
      if (typeof window !== 'undefined') {
        localStorage.setItem('basapro_bookings', JSON.stringify(state.list));
      }
    }
  }
});

// অ্যাকশনগুলো এক্সপোর্ট করা
export const { 
  addBooking, 
  updateBookingStatus, 
  updateBooking, 
  deleteBooking 
} = bookingSlice.actions;

export default bookingSlice.reducer;