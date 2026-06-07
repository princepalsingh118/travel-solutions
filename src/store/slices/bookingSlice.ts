import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { BookingFormData } from "@/types";

interface BookingState {
  formData: Partial<BookingFormData>;
  step: number;
  isLoading: boolean;
  error: string | null;
  bookingId: string | null;
}

const initialState: BookingState = {
  formData: {},
  step: 1,
  isLoading: false,
  error: null,
  bookingId: null,
};

export const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setFormData: (state, action: PayloadAction<Partial<BookingFormData>>) => {
      state.formData = { ...state.formData, ...action.payload };
    },
    setStep: (state, action: PayloadAction<number>) => {
      state.step = action.payload;
    },
    setBookingId: (state, action: PayloadAction<string>) => {
      state.bookingId = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    resetBooking: () => initialState,
  },
});

export const { setFormData, setStep, setBookingId, setError, resetBooking } =
  bookingSlice.actions;

export default bookingSlice.reducer;
