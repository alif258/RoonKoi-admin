import { configureStore } from '@reduxjs/toolkit';
import bookingsReducer from './slices/bookingSlice';
import tenantsReducer from './slices/tenantSlice';
import propertyReducer from './slices/propertySlice';
import verificationReducer from './slices/verificationSlice';
// ভবিষ্যতে অন্য স্লাইসগুলো এখানে ইমপোর্ট করবেন
// import propertyReducer from './slices/propertySlice';

export const store = configureStore({
  reducer: {
    bookings: bookingsReducer,
    tenants: tenantsReducer,
    properties: propertyReducer,
    verifications: verificationReducer,
  },
});

// TypeScript ব্যবহার করলে নিচের লাইনগুলো কাজে লাগে (ঐচ্ছিক)
// export type RootState = ReturnType<typeof store.getState>;
// export type AppDispatch = typeof store.dispatch;