import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  organizer: null,
  isAuthenticated: false,
  loading: true,
};

const organizerAuthSlice = createSlice({
  name: "organizerAuth",
  initialState,

  reducers: {
    setOrganizer: (state, action) => {
      state.organizer = action.payload;
      state.isAuthenticated = true;
      state.loading = false;
    },

    clearOrganizer: (state) => {
      state.organizer = null;
      state.isAuthenticated = false;
      state.loading = false;
    },

    setOrganizerLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const { setOrganizer, clearOrganizer, setOrganizerLoading } =
  organizerAuthSlice.actions;

export default organizerAuthSlice.reducer;
