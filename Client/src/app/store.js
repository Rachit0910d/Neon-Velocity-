import {configureStore} from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice.js";
import organizerAuthReducer from "../features/auth/organizerAuthSlice.js";

export const store = configureStore({
    reducer :{ 
        auth: authReducer,
        organizerAuth: organizerAuthReducer
    }
});