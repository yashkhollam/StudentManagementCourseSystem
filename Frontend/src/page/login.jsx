import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
    FaGraduationCap,
    FaEnvelope,
    FaLock,
    FaEye,
    FaEyeSlash
} from "react-icons/fa";

import {
    getCurrentUser,
    loginUser,
    clearAuthMessages
} from "../redux/features/courses/auth/authSlice.jsx";

import "../css/login.css";

const Login = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { loading, error } = useSelector(
        (state) => state.auth
    );

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [loginError, setLoginError] = useState("");

    // Handle input changes
    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    // Handle Login
    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoginError("");
        dispatch(clearAuthMessages());

        try {

            // Step 1: Login API
            await dispatch(loginUser(formData)).unwrap();

            // Step 2: Fetch logged-in user details
            const user = await dispatch(getCurrentUser()).unwrap();

            console.log("Logged-in User:", user);

            // Step 3: Redirect based on role
            if (user.role === "ADMIN") {
                navigate("/");
            } else {
                navigate("/");
            }

        } catch (error) {

            console.error("Login Error:", error);

            setLoginError(
                typeof error === "string"
                    ? error
                    : "Login failed. Please check your credentials and try again."
            );

        }

    };

    return (

        <section className="login-section">

            <div className="login-container">

                {/* Left Side */}

                <div className="login-left">

                    <div className="login-brand">
                        <FaGraduationCap />
                        <h2>CourseHub</h2>
                    </div>

                    <div className="login-left-content">

                        <h1>Welcome Back!</h1>

                        <p>
                            Continue your learning journey.
                            Sign in to explore courses and track your progress.
                        </p>

                        <div className="login-benefits">
                            <div>✓ Access your enrolled courses</div>
                            <div>✓ Track your learning progress</div>
                            <div>✓ Discover new opportunities</div>
                        </div>

                    </div>

                </div>

                {/* Right Side */}

                <div className="login-right">

                    <div className="login-form-wrapper">

                        <h2>Welcome Back</h2>

                        <p className="login-subtitle">
                            Login to your account to continue.
                        </p>

                        {/* Error Message */}

                        {(loginError || error) && (

                            <div className="login-error">
                                {loginError || (
                                    typeof error === "string"
                                        ? error
                                        : "Something went wrong."
                                )}
                            </div>

                        )}

                        <form onSubmit={handleSubmit}>

                            {/* Email */}

                            <div className="login-input-group">

                                <label>Email Address</label>

                                <div className="login-input">

                                    <FaEnvelope />

                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Enter your email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                            </div>

                            {/* Password */}

                            <div className="login-input-group">

                                <label>Password</label>

                                <div className="login-input">

                                    <FaLock />

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        placeholder="Enter your password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="login-password-toggle"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? <FaEyeSlash /> : <FaEye />}
                                    </button>

                                </div>

                            </div>

                            {/* Submit Button */}

                            <button
                                type="submit"
                                className="login-submit-btn"
                                disabled={loading}
                            >
                                {loading ? "Logging in..." : "Login"}
                            </button>

                        </form>

                        <p className="login-register-text">
                            Don't have an account?
                            <Link to="/register"> Register</Link>
                        </p>

                    </div>

                </div>

            </div>

        </section>

    );

};

export default Login;