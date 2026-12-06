import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../api/axiosInstance.jsx";

// Get All Courses
export const getAllCourses = createAsyncThunk(
    "courses/getAllCourses",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.get("/api/courses");
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to fetch courses"
            );
        }
    }
);

// Get Course By ID
export const getCourseById = createAsyncThunk(
    "courses/getCourseById",
    async (id, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.get(`/api/courses/${id}`);
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to fetch course"
            );
        }
    }
);

// Get My Enrolled Courses
export const getMyCourses = createAsyncThunk(
    "courses/getMyCourses",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.get("/api/enrollments");
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data || "Failed to fetch enrolled courses"
            );
        }
    }
);

// Enroll In Course
export const enrollCourse = createAsyncThunk(
    "courses/enrollCourse",
    async (courseId, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.post(
                `/api/courses/${courseId}/enroll`
            );

            console.log("ENROLLMENT SUCCESS:", response.data);
            return response.data;

        } catch (error) {
            console.log("STATUS:", error.response?.status);
            console.log("BACKEND ERROR:", error.response?.data);

            return rejectWithValue(
                error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||
                "Enrollment failed"
            );
        }
    }
);

// Add Course (Admin)
export const addCourse = createAsyncThunk(
    "courses/addCourse",
    async (courseData, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.post(
                "/api/admin/courses",
                courseData
            );
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to add course"
            );
        }
    }
);

// Update Course (Admin)
export const updateCourse = createAsyncThunk(
    "courses/updateCourse",
    async ({ id, courseData }, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.put(
                `/api/admin/courses/${id}`,
                courseData
            );
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to update course"
            );
        }
    }
);

// Delete Course (Admin)
export const deleteCourse = createAsyncThunk(
    "courses/deleteCourse",
    async (id, { rejectWithValue }) => {
        try {
            const response = await axiosInstance.delete(
                `/api/admin/courses/${id}`
            );

            return { id, message: response.data };
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to delete course"
            );
        }
    }
);

// Initial State
const initialState = {
    courses: [],
    selectedCourse: null,
    myCourses: [],

    addCourseLoading: false,
    addCourseError: null,
    addCourseSuccess: false,

    myCoursesLoading: false,
    loading: false,
    error: null,

    updateCourseLoading: false,
    updateCourseError: null,
    updateCourseSuccess: false,

    deleteCourseLoading: false,
    deleteCourseError: null,
    deleteCourseSuccess: false,
};

// Course Slice
const courseSlice = createSlice({
    name: "courses",
    initialState,

    reducers: {},

    extraReducers: (builder) => {
        builder

            // Get All Courses
            .addCase(getAllCourses.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(getAllCourses.fulfilled, (state, action) => {
                state.loading = false;
                state.courses = action.payload;
            })

            .addCase(getAllCourses.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Get Course By ID
            .addCase(getCourseById.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.selectedCourse = null;
            })

            .addCase(getCourseById.fulfilled, (state, action) => {
                state.loading = false;
                state.selectedCourse = action.payload;
            })

            .addCase(getCourseById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Get My Courses
            .addCase(getMyCourses.pending, (state) => {
                state.myCoursesLoading = true;
            })

            .addCase(getMyCourses.fulfilled, (state, action) => {
                state.myCoursesLoading = false;
                state.myCourses = action.payload;
            })

            .addCase(getMyCourses.rejected, (state) => {
                state.myCoursesLoading = false;
                state.myCourses = [];
            })

            // Enroll Course
            .addCase(enrollCourse.pending, (state) => {
                state.enrollmentLoading = true;
                state.enrollmentError = null;
                state.enrollmentSuccess = null;
            })

            .addCase(enrollCourse.fulfilled, (state, action) => {
                state.enrollmentLoading = false;
                state.enrollmentSuccess = action.payload.message;
            })

            .addCase(enrollCourse.rejected, (state, action) => {
                state.enrollmentLoading = false;
                state.enrollmentError = action.payload;
            })

            // Add Course
            .addCase(addCourse.pending, (state) => {
                state.addCourseLoading = true;
                state.addCourseError = null;
                state.addCourseSuccess = false;
            })

            .addCase(addCourse.fulfilled, (state) => {
                state.addCourseLoading = false;
                state.addCourseSuccess = true;
            })

            .addCase(addCourse.rejected, (state, action) => {
                state.addCourseLoading = false;
                state.addCourseError = action.payload;
            })

            // Update Course
            .addCase(updateCourse.pending, (state) => {
                state.updateCourseLoading = true;
                state.updateCourseError = null;
                state.updateCourseSuccess = false;
            })

            .addCase(updateCourse.fulfilled, (state) => {
                state.updateCourseLoading = false;
                state.updateCourseSuccess = true;
            })

            .addCase(updateCourse.rejected, (state, action) => {
                state.updateCourseLoading = false;
                state.updateCourseError = action.payload;
            })

            // Delete Course
            .addCase(deleteCourse.pending, (state) => {
                state.deleteCourseLoading = true;
                state.deleteCourseError = null;
                state.deleteCourseSuccess = false;
            })

            .addCase(deleteCourse.fulfilled, (state, action) => {
                state.deleteCourseLoading = false;
                state.deleteCourseSuccess = true;

                state.courses = state.courses.filter(
                    (course) => course.id !== action.payload.id
                );
            })

            .addCase(deleteCourse.rejected, (state, action) => {
                state.deleteCourseLoading = false;
                state.deleteCourseError = action.payload;
            });
    }
});

export default courseSlice.reducer;