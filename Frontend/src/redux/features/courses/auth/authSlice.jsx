import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../../api/axiosInstance.jsx";

// Registration API
export const registerUser = createAsyncThunk(
    "auth/registerUser",
    async (userData, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.post(
                "/api/auth/register",
                userData
            );

            return response.data;

        } catch (error) {
            return rejectWithValue(error.response?.data);
        }
    }
);



// Login API
export const loginUser = createAsyncThunk(
    "auth/loginUser",
    async (loginData, { rejectWithValue }) => {

        try {
            const response = await axiosInstance.post(
                "/api/auth/login",
                loginData
            );

            return response.data;

        } catch (error) {

            const data = error.response?.data;

            if (data?.message || data?.Message) {
                return rejectWithValue(
                    data.message || data.Message
                );
            }

            if (data && typeof data === "object") {
                return rejectWithValue(
                    Object.values(data).join(", ")
                );
            }

            return rejectWithValue("Invalid email or password");
        }
    }
);


//get me api
// Get Current Logged-in User API
export const getCurrentUser = createAsyncThunk(
    "auth/getCurrentUser",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.get("/api/auth/me");

            return response.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data || "User not authenticated"
            );
        }
    }
);


// Logout API
export const logoutUser = createAsyncThunk(
    "auth/logoutUser",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.post("/api/auth/logout");
            return response.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data || "Logout failed"
            );
        }
    }
);



// Initial State
const initialState = {
    user: null,
    loading: false,
    checkingAuth: false,
    error: null,
    successMessage: null,
    isAuthenticated: false
};

// Auth Slice
const authSlice = createSlice({

    name: "auth",

    initialState,

    reducers: {
        clearAuthMessages: (state) => {
            state.error = null;
            state.successMessage = null;
        }
    },

    extraReducers: (builder) => {

        builder

            // Pending
            .addCase(registerUser.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.successMessage = null;
            })

            // Success
            .addCase(registerUser.fulfilled, (state, action) => {
                state.loading = false;
                state.successMessage = action.payload.message;
            })

            // Error
            .addCase(registerUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Login Pending
.addCase(loginUser.pending, (state) => {
    state.loading = true;
    state.error = null;
})

// Login Success
.addCase(loginUser.fulfilled, (state, action) => {
    state.loading = false;
    state.isAuthenticated = true;
    state.successMessage = action.payload.Message;
})

// Login Failed
.addCase(loginUser.rejected, (state, action) => {
    state.loading = false;
    state.error = action.payload;
})

// Get Current User Pending
.addCase(getCurrentUser.pending, (state) => {
    state.checkingAuth = true;
})

// Get Current User Success
.addCase(getCurrentUser.fulfilled, (state, action) => {
    state.checkingAuth = false;
    state.user = action.payload;
    state.isAuthenticated = true;
})

// Get Current User Failed
.addCase(getCurrentUser.rejected, (state) => {
    state.checkingAuth = false;
    state.user = null;
    state.isAuthenticated = false;
})



// Logout Pending
.addCase(logoutUser.pending, (state) => {
    state.loading = true;
    state.error = null;
})

// Logout Success
.addCase(logoutUser.fulfilled, (state) => {
    state.loading = false;
    state.user = null;
    state.isAuthenticated = false;
    state.successMessage = "Logout successfully";
})

// Logout Failed
.addCase(logoutUser.rejected, (state, action) => {
    state.loading = false;
    state.error = action.payload;
})
            

    }
});

export const { clearAuthMessages } = authSlice.actions;

export default authSlice.reducer;