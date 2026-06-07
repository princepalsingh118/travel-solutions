import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    prepareHeaders: (headers) => {
      // Future: inject auth token here
      // const token = (getState() as RootState).auth.token;
      // if (token) headers.set("Authorization", `Bearer ${token}`);
      headers.set("Content-Type", "application/json");
      return headers;
    },
  }),
  // Tag types for cache invalidation
  tagTypes: ["Routes", "Fleet", "Bookings", "Reviews", "User"],
  // Endpoints are injected from feature slices
  endpoints: () => ({}),
});
