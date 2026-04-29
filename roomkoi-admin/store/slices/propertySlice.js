import { createSlice } from '@reduxjs/toolkit';

// localStorage থেকে ডাটা লোড করার ফাংশন
const loadSavedData = () => {
  if (typeof window !== 'undefined') {
    const savedData = localStorage.getItem('property_management_data');
    return savedData ? JSON.parse(savedData) : [];
  }
  return [];
};

const initialState = {
  list: loadSavedData(),
};

const propertySlice = createSlice({
  name: 'properties',
  initialState,
  reducers: {
    addProperty: (state, action) => {
      state.list.push({
        id: Date.now().toString(),
        rooms: [],
        expenses: [],
        ...action.payload
      });
      localStorage.setItem('property_management_data', JSON.stringify(state.list));
    },
    updateProperty: (state, action) => {
      const index = state.list.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state.list[index] = action.payload;
        localStorage.setItem('property_management_data', JSON.stringify(state.list));
      }
    },
    deleteProperty: (state, action) => {
      state.list = state.list.filter(p => p.id !== action.payload);
      localStorage.setItem('property_management_data', JSON.stringify(state.list));
    },
    // Room Actions
    addRoomToProperty: (state, action) => {
      const { propId, room } = action.payload;
      const property = state.list.find(p => p.id === propId);
      if (property) {
        property.rooms.push({
          id: Date.now().toString(),
          isBooked: false,
          rent: 0,
          ...room
        });
        localStorage.setItem('property_management_data', JSON.stringify(state.list));
      }
    },
    updateRoom: (state, action) => {
      const { propId, roomId, updates } = action.payload;
      const property = state.list.find(p => p.id === propId);
      if (property) {
        const roomIndex = property.rooms.findIndex(r => r.id === roomId);
        if (roomIndex !== -1) {
          property.rooms[roomIndex] = { ...property.rooms[roomIndex], ...updates };
          localStorage.setItem('property_management_data', JSON.stringify(state.list));
        }
      }
    },
    deleteRoom: (state, action) => {
        const { propId, roomId } = action.payload;
        const property = state.list.find(p => p.id === propId);
        if (property) {
          property.rooms = property.rooms.filter(r => r.id !== roomId);
          localStorage.setItem('property_management_data', JSON.stringify(state.list));
        }
    },
    // Expense Actions
    addExpense: (state, action) => {
      const { propId, expense } = action.payload;
      const property = state.list.find(p => p.id === propId);
      if (property) {
        property.expenses.push({ id: Date.now(), ...expense });
        localStorage.setItem('property_management_data', JSON.stringify(state.list));
      }
    },
    deleteExpense: (state, action) => {
      const { propId, expId } = action.payload;
      const property = state.list.find(p => p.id === propId);
      if (property) {
        property.expenses = property.expenses.filter(e => e.id !== expId);
        localStorage.setItem('property_management_data', JSON.stringify(state.list));
      }
    }
  }
});

export const { 
  addProperty, updateProperty, deleteProperty, 
  addRoomToProperty, updateRoom, deleteRoom,
  addExpense, deleteExpense 
} = propertySlice.actions;

export default propertySlice.reducer;