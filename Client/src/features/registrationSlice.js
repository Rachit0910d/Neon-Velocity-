import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  cancelTournamentRegistration,
  getMyRegistrations,
  registerForTournament,
} from "../api/tournamentApi";

// register for a tournament
export const registerTournament = createAsyncThunk(
  "registration/regsiter",
  async (tournamentId, { rejectWithValue }) => {
    try {
      return await registerForTournament(tournamentId);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Regsitration failed",
      );
    }
  },
);

// to fetch all the registrations
export const fetchMyRegistrations = createAsyncThunk(
  "regsitration/fetchMyRegistrations",
  async (_, { rejectWithValue }) => {
    try {
      return await getMyRegistrations();
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch registrations",
      );
    }
  },
);

// to cancel a particular registration
export const cancelRegistration = createAsyncThunk(
  "registration/cancel",
  async (tournamentId, { rejectWithValue }) => {
    try {
      return await cancelTournamentRegistration(tournamentId);
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Cancellation failed",
      );
    }
  },
);

// initial state
const initialState = {
  registrations: [],
  loading: false,
  actionLoading: false,
  error: null,
  successMessage: null,
};

const registrationSlice = createSlice({
  name: "registration",
  initialState,
  reducers: {
    clearRegistrationMessages: (state) => {
      ((state.error = null), (state.successMessage = null));
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(registerTournament.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(registerTournament.fulfilled, (state, action) => {
        state.actionLoading = false;
        state.successMessage =
          action.payload.message || "Registration Successful";
      })
      .addCase(registerTournament.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload;
      })
      .addCase(fetchMyRegistrations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMyRegistrations.fulfilled, (state, action) => {
        state.loading = false;
        state.registrations = action.payload.data || [];
      })
      .addCase(fetchMyRegistrations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(cancelRegistration.pending, (state) => {
        state.actionLoading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(cancelRegistration.fulfilled, (state, action) => {
        state.actionLoading = false;

        const cancelledId = action.payload.data.registration._id;
        state.registrations = state.registrations.map((item) =>
          item._id === cancelledId
            ? { ...item, status: "Cancelled" }
            : item,
        );

        state.successMessage = action.payload.message || "Registration cancelled successfully";
      })
      .addCase(cancelRegistration.rejected, (state, action) => {
        state.actionLoading = false;
        state.error = action.payload;
      })
  },
});

export const {clearRegistrationMessages} = registrationSlice.actions;

export default registrationSlice.reducer;
