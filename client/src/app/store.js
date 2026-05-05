import { configureStore } from '@reduxjs/toolkit';
import { analyticsApi } from '../features/analytics/analyticsSlice';
import authReducer from '../features/auth/authSlice';
import { tasksApi } from '../features/tasks/tasksSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [tasksApi.reducerPath]: tasksApi.reducer,
    [analyticsApi.reducerPath]: analyticsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(tasksApi.middleware, analyticsApi.middleware),
});