import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = () => {

    const { isAuthenticated, checkingAuth } = useSelector(
        (state) => state.auth
    );

    // Wait until authentication check completes
    if (checkingAuth) {
        return <p>Checking authentication...</p>;
    }

    // Redirect if user is not logged in
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;