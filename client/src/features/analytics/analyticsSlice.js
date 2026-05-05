import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL,
  prepareHeaders: (headers) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

export const analyticsApi = createApi({
  reducerPath: 'analyticsApi',
  baseQuery,
  endpoints: (builder) => ({
    getAnalytics: builder.query({
      query: () => '/analytics',
    }),
  }),
});

export const { useGetAnalyticsQuery } = analyticsApi;

export default analyticsApi.reducer;