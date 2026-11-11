import {configureStore} from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice.js";
import organizerAuthReducer from "../features/auth/organizerAuthSlice.js";
import registrationReducer from "../features/registrationSlice.js";

export const store = configureStore({
    reducer :{ 
        auth: authReducer,
        organizerAuth: organizerAuthReducer,
        registration: registrationReducer
    }
});