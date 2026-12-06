import { configureStore } from "@reduxjs/toolkit";
import courseReducer from "../redux/features/courses/courseSlice.jsx";
import authReducer from "../redux/features/courses/auth/authSlice.jsx";

export const store = configureStore({
    reducer: {
        courses: courseReducer,
         auth: authReducer
    }
});