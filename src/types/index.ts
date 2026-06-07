// ─── Route Types ────────────────────────────────────────────────────────────
export interface Route {
  id: string;
  from: string;
  to: string;
  price: number;
  image: string;
  imageAlt: string;
  journeyType: "One Way" | "Round Trip";
  popular?: boolean;
}

// ─── Fleet Types ─────────────────────────────────────────────────────────────
export interface FleetVehicle {
  id: string;
  name: string;
  seats: string;
  acType: string;
  pricePerKm: number;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

// ─── Testimonial Types ───────────────────────────────────────────────────────
export interface Testimonial {
  id: string;
  name: string;
  location: string;
  initials: string;
  rating: number;
  review: string;
}

// ─── FAQ Types ────────────────────────────────────────────────────────────────
export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

// ─── Stats Types ──────────────────────────────────────────────────────────────
export interface Stat {
  id: string;
  icon: string;
  value: string;
  label: string;
}

// ─── Feature/Trust Types ─────────────────────────────────────────────────────
export interface Feature {
  id: string;
  icon: string;
  title: string;
  description: string;
}

// ─── Gallery Types ────────────────────────────────────────────────────────────
export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
}

// ─── Booking Form Types ───────────────────────────────────────────────────────
export interface BookingFormData {
  from: string;
  to: string;
  journeyType: "One Way" | "Round Trip";
  date: string;
}

// ─── API Response Types ───────────────────────────────────────────────────────
export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
  statusCode: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// ─── Error Types ──────────────────────────────────────────────────────────────
export interface ApiError {
  message: string;
  statusCode: number;
  errors?: Record<string, string[]>;
}
