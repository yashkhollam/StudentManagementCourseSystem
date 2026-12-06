import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

const AdminRoute = () => {

    const { user, isAuthenticated, checkingAuth } = useSelector(
        (state) => state.auth
    );

    if (checkingAuth) {
        return <p className="text-center mt-5">Checking authentication...</p>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (user?.role !== "ADMIN") {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
};

export default AdminRoute;