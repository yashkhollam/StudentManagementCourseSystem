import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
    FaGraduationCap,
    FaUser,
    FaEnvelope,
    FaLock
} from "react-icons/fa";

import {
    registerUser,
    clearAuthMessages
} from "../redux/features/courses/auth/authSlice.jsx";

import "../css/register.css";

const Register = () => {

    const dispatch = useDispatch();

    const { loading, successMessage } = useSelector(
        (state) => state.auth
    );

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [backendErrors, setBackendErrors] = useState({});

    // Clear messages when component unmounts
    useEffect(() => {
        return () => {
            dispatch(clearAuthMessages());
        };
    }, [dispatch]);

    // Handle input changes
    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });

        // Clear the corresponding backend error while typing
        setBackendErrors((prev) => ({
            ...prev,
            [name]: "",
            general: ""
        }));
    };

    // Handle registration
    const handleSubmit = async (e) => {

        e.preventDefault();

        setBackendErrors({});
        dispatch(clearAuthMessages());

        // Confirm password validation
        if (formData.password !== formData.confirmPassword) {

            setBackendErrors({
                confirmPassword: "Passwords do not match"
            });

            return;
        }

        // Prepare request data
        const userData = {
            name: formData.name,
            email: formData.email,
            password: formData.password
        };

        try {

            await dispatch(registerUser(userData)).unwrap();

            // Clear form after successful registration
            setFormData({
                name: "",
                email: "",
                password: "",
                confirmPassword: ""
            });

        } catch (error) {

            console.log("REGISTRATION ERROR:", error);

            // Backend field validation errors
            if (typeof error === "object" && error !== null) {

                if (
                    error.name ||
                    error.email ||
                    error.password
                ) {
                    setBackendErrors(error);
                }

                // Duplicate email or other general error
                else if (error.message) {

                    setBackendErrors({
                        general: error.message
                    });

                }

                else {

                    setBackendErrors({
                        general: "Registration failed. Please try again."
                    });

                }

            } else {

                setBackendErrors({
                    general: error || "Registration failed. Please try again."
                });

            }
        }
    };

    return (

        <section className="register-section">

            <div className="register-container">

                {/* Left Side */}

                <div className="register-left">

                    <div className="register-brand">
                        <FaGraduationCap />
                        <h2>CourseHub</h2>
                    </div>

                    <div className="register-left-content">

                        <h1>Start Your Learning Journey Today!</h1>

                        <p>
                            Join our learning community, explore new skills
                            and take the next step towards your career.
                        </p>

                        <div className="register-benefits">
                            <div>✓ Explore quality courses</div>
                            <div>✓ Learn at your own pace</div>
                            <div>✓ Track your learning progress</div>
                        </div>

                    </div>

                </div>

                {/* Right Side */}

                <div className="register-right">

                    <div className="register-form-wrapper">

                        <h2>Create Your Account</h2>

                        <p className="register-subtitle">
                            Enter your details to get started.
                        </p>

                        {/* General Backend Error */}

                        {backendErrors.general && (

                            <div className="register-error">
                                {backendErrors.general}
                            </div>

                        )}

                        {/* Success Message */}

                        {successMessage && (

                            <div className="register-success">

                                {successMessage}

                                <br />

                                <Link to="/login">
                                    Login to your account
                                </Link>

                            </div>

                        )}

                        <form onSubmit={handleSubmit}>

                            {/* Name */}

                            <div className="register-input-group">

                                <label>Full Name</label>

                                <div className="register-input">

                                    <FaUser />

                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Enter your full name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        minLength={3}
                                        maxLength={50}
                                        required
                                    />

                                </div>

                                {backendErrors.name && (

                                    <small className="validation-error">
                                        {backendErrors.name}
                                    </small>

                                )}

                            </div>

                            {/* Email */}

                            <div className="register-input-group">

                                <label>Email Address</label>

                                <div className="register-input">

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

                                {backendErrors.email && (

                                    <small className="validation-error">
                                        {backendErrors.email}
                                    </small>

                                )}

                            </div>

                            {/* Password */}

                            <div className="register-input-group">

                                <label>Password</label>

                                <div className="register-input">

                                    <FaLock />

                                    <input
                                        type="password"
                                        name="password"
                                        placeholder="Create a password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        minLength={8}
                                        maxLength={20}
                                        required
                                    />

                                </div>

                                {backendErrors.password && (

                                    <small className="validation-error">
                                        {backendErrors.password}
                                    </small>

                                )}

                            </div>

                            {/* Confirm Password */}

                            <div className="register-input-group">

                                <label>Confirm Password</label>

                                <div className="register-input">

                                    <FaLock />

                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        placeholder="Confirm your password"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                {backendErrors.confirmPassword && (

                                    <small className="validation-error">
                                        {backendErrors.confirmPassword}
                                    </small>

                                )}

                            </div>

                            {/* Submit Button */}

                            <button
                                type="submit"
                                className="register-submit-btn"
                                disabled={loading}
                            >

                                {loading ? "Registering..." : "Create Account"}

                            </button>

                        </form>

                        <p className="register-login-text">

                            Already have an account?

                            <Link to="/login"> Login</Link>

                        </p>

                    </div>

                </div>

            </div>

        </section>

    );

};

export default Register;