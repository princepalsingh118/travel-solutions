import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface UIState {
  isMobileMenuOpen: boolean;
  activeModal: string | null;
  isPageLoading: boolean;
}

const initialState: UIState = {
  isMobileMenuOpen: false,
  activeModal: null,
  isPageLoading: false,
};

export const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleMobileMenu: (state) => {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    closeMobileMenu: (state) => {
      state.isMobileMenuOpen = false;
    },
    openModal: (state, action: PayloadAction<string>) => {
      state.activeModal = action.payload;
    },
    closeModal: (state) => {
      state.activeModal = null;
    },
    setPageLoading: (state, action: PayloadAction<boolean>) => {
      state.isPageLoading = action.payload;
    },
  },
});

export const {
  toggleMobileMenu,
  closeMobileMenu,
  openModal,
  closeModal,
  setPageLoading,
} = uiSlice.actions;

export default uiSlice.reducer;
