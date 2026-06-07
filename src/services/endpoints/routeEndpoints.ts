import apiClient from "@/services/api/apiClient";
import type { ApiResponse, Route, FleetVehicle, PaginatedResponse } from "@/types";

// ─── Routes Endpoints ─────────────────────────────────────────────────────────
export const routeEndpoints = {
  getAll: (params?: { page?: number; limit?: number }) =>
    apiClient.get<PaginatedResponse<Route>>("/routes", { params }),

  getById: (id: string) => apiClient.get<ApiResponse<Route>>(`/routes/${id}`),

  getFleet: () => apiClient.get<ApiResponse<FleetVehicle[]>>("/fleet"),

  submitBooking: (data: {
    from: string;
    to: string;
    journeyType: string;
    date: string;
    vehicleId?: string;
  }) => apiClient.post<ApiResponse<{ bookingId: string }>>("/bookings", data),
};
