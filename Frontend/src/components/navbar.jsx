import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { FaGraduationCap, FaBars, FaTimes } from "react-icons/fa";
import "../css/navbar.css";
import { logoutUser } from "../redux/features/courses/auth/authSlice";

const Navbar = () => {

    const [menuOpen, setMenuOpen] = useState(false);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { user, isAuthenticated, checkingAuth } = useSelector(
        (state) => state.auth
    );

    const closeMenu = () => setMenuOpen(false);

 
    const handleLogout = async () => {
    try {
        await dispatch(logoutUser()).unwrap();

        closeMenu();
        navigate("/");

    } catch (error) {
        console.error("Logout failed:", error);
    }
};

    return (
        <nav className="main-navbar">

            <div className="navbar-container">

                {/* Logo */}
                <Link to="/" className="navbar-logo" onClick={closeMenu}>
                    <FaGraduationCap />
                    <span>CourseHub</span>
                </Link>

                {/* Mobile Menu Button */}
                <button
                    className="navbar-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? <FaTimes /> : <FaBars />}
                </button>

                {/* Navigation Links */}
                <div className={`navbar-content ${menuOpen ? "active" : ""}`}>

                    <div className="navbar-links">

                        <NavLink to="/" onClick={closeMenu}>
                            Home
                        </NavLink>

                        {!checkingAuth && isAuthenticated && user?.role === "USER" && (
                            <NavLink to="/my-courses" onClick={closeMenu}>
                                My Courses
                            </NavLink>
                        )}

                        {!checkingAuth && isAuthenticated && user?.role === "ADMIN" && (
                            <>
                                {/* <NavLink to="/admin/dashboard" onClick={closeMenu}>
                                    Dashboard
                                </NavLink> */}

                                <NavLink to="/admin/courses" onClick={closeMenu}>
                                    Manage Courses
                                </NavLink>

                                {/* <NavLink to="/admin/students" onClick={closeMenu}>
                                    Manage Students
                                </NavLink> */}
                            </>
                        )}

                        {!isAuthenticated && (
                            <>
                                <NavLink to="/allcourses" onClick={closeMenu}>
                                    All Courses
                                </NavLink>

                                <a href="#about" onClick={closeMenu}>
                                    About Us
                                </a>
                            </>
                        )}

                    </div>

                    {/* Authentication Buttons */}
                    <div className="navbar-auth">

                        {!checkingAuth && !isAuthenticated && (
                            <>
                                <Link
                                    to="/login"
                                    className="navbar-login"
                                    onClick={closeMenu}
                                >
                                    Login
                                </Link>

                                <Link
                                    to="/register"
                                    className="navbar-register"
                                    onClick={closeMenu}
                                >
                                    Get Started
                                </Link>
                            </>
                        )}

                        {!checkingAuth && isAuthenticated && (
                            <>
                                <span className="navbar-user">
                                    Hello, {user?.name} 👋
                                </span>

                                <button
                                    className="navbar-logout"
                                    onClick={handleLogout}
                                >
                                    Logout
                                </button>
                            </>
                        )}

                    </div>

                </div>

            </div>

        </nav>
    );
};

export default Navbar;