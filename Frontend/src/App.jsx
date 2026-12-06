import React from "react";
import Navbar from "./components/navbar";
import HomePage from "./components/homePage.jsx";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Allcourses from "./page/allcourses.jsx";
import Layout from "./components/layout";
import HowItWorks from "./page/howitworks";
import AllCategories from "./page/Allcategory";
import CourseDetails from "./page/courseDetails";
import Register from "./page/register.jsx";
import Login from "./page/login.jsx";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getCurrentUser } from "./redux/features/courses/auth/authSlice.jsx";
import ProtectedRoute from "./components/ProtectedRoute";
import MyCourses from "./page/myCourses.jsx";

import AdminRoute from "./components/AdminRoute.jsx";
import AdminLayout from "./components/AdminLayout";
import AdminDashboard from "./page/admin/AdminDashboard.jsx";
import ManageCourses from "./page/admin/ManageCourses.jsx";
import AddCourse from "./page/admin/AddCourse.jsx";
import EditCourse from "./page/admin/EditCourse.jsx";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getCurrentUser());
  }, [dispatch]);

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        // Public routes
        { path: "/", element: <HomePage /> },
        { path: "/allcourses", element: <Allcourses /> },
        { path: "/allcategory", element: <AllCategories /> },
        { path: "/demoVideos", element: "" },
        { path: "/courseCategories", element: "" },
        { path: "/howitworks", element: <HowItWorks /> },
        { path: "/courses/:id", element: <CourseDetails /> },
        { path: "/register", element: <Register /> },
        { path: "/login", element: <Login /> },

        // Protected routes
        {
          element: <ProtectedRoute />,
          children: [{ path: "/my-courses", element: <MyCourses /> }],
        },

        {
          element: <AdminRoute />,
          children: [
            {
              path: "/admin",
              element: <AdminLayout />,
              children: [
                {
                  path: "dashboard",
                  element: <AdminDashboard />,
                },
                {
                  path: "courses",
                  element: <ManageCourses />,
                },
                {
                  path: "add-course",
                  element: <AddCourse />,
                },
                {
                  path: "edit-course/:id",
                  element: <EditCourse />,
                },
              ],
            },
          ],
        },
      ],
    },
  ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
