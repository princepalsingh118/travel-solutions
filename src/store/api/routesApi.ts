import { baseApi } from "@/store/api/baseApi";
import type { Route, FleetVehicle, ApiResponse, PaginatedResponse } from "@/types";

export const routesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // ── Get all routes ──────────────────────────────────────────────────────
    getRoutes: builder.query<PaginatedResponse<Route>, { page?: number; limit?: number }>({
      query: ({ page = 1, limit = 10 } = {}) =>
        `/routes?page=${page}&limit=${limit}`,
      providesTags: ["Routes"],
    }),

    // ── Get route by ID ─────────────────────────────────────────────────────
    getRouteById: builder.query<ApiResponse<Route>, string>({
      query: (id) => `/routes/${id}`,
      providesTags: (_, __, id) => [{ type: "Routes", id }],
    }),

    // ── Get fleet vehicles ──────────────────────────────────────────────────
    getFleet: builder.query<ApiResponse<FleetVehicle[]>, void>({
      query: () => "/fleet",
      providesTags: ["Fleet"],
    }),

    // ── Submit booking ──────────────────────────────────────────────────────
    submitBooking: builder.mutation<
      ApiResponse<{ bookingId: string }>,
      { from: string; to: string; journeyType: string; date: string; vehicleId?: string }
    >({
      query: (body) => ({
        url: "/bookings",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Bookings"],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetRoutesQuery,
  useGetRouteByIdQuery,
  useGetFleetQuery,
  useSubmitBookingMutation,
} = routesApi;
