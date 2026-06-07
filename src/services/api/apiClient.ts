import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

// ─── Axios Instance ───────────────────────────────────────────────────────────
const apiClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// ─── Request Interceptor ──────────────────────────────────────────────────────
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Future: inject token from storage/redux
    // const token = localStorage.getItem("accessToken");
    // if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// ─── Response Interceptor ─────────────────────────────────────────────────────
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error) => {
    const originalRequest = error.config as AxiosRequestConfig & {
      _retry?: boolean;
    };

    // Token refresh placeholder
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      // Future: refresh token logic here
      // try {
      //   const newToken = await refreshAccessToken();
      //   axios.defaults.headers.common["Authorization"] = `Bearer ${newToken}`;
      //   return apiClient(originalRequest);
      // } catch (_err) {
      //   return Promise.reject(_err);
      // }
    }

    const message =
      error.response?.data?.message ||
      error.message ||
      "Network error. Please try again.";

    return Promise.reject(new Error(message));
  }
);

export default apiClient;
