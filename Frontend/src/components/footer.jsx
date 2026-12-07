import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { getAllCourses } from '../redux/features/courses/courseSlice.jsx';

import '../css/Footer.css';

import {
    FaGraduationCap,
    FaEnvelope,
    FaPhone,
    FaLocationDot
} from 'react-icons/fa6';

const Footer = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { courses } = useSelector((state) => state.courses);

    useEffect(() => {
        if (!courses || courses.length === 0) {
            dispatch(getAllCourses());
        }
    }, [dispatch, courses]);

    // Get unique categories from backend
    const categories = [
        ...new Set(
            (Array.isArray(courses) ? courses : [])
                .map((course) => course.category)
                .filter(Boolean)
        )
    ];

    const handleCategoryClick = (category) => {
        navigate('/allcourses', {
            state: { selectedCategory: category }
        });
    };

    return (
        <footer className="main_footer">

            <div className="footer_container">

                <div className="row g-4">

                    {/* BRAND */}

                    <div className="col-lg-4 col-md-6">

                        <div
                            className="footer_logo"
                            onClick={() => navigate('/')}
                        >
                            <FaGraduationCap />
                            <span>EduLearn</span>
                        </div>

                        <p className="footer_about">
                            Empowering students with quality education,
                            expert instructors and practical learning
                            experiences to build a successful future.
                        </p>

                    </div>


                    {/* QUICK LINKS */}

                    <div className="col-lg-2 col-md-6">

                        <h5 className="footer_heading">Quick Links</h5>

                        <ul className="footer_links">

                            <li onClick={() => navigate('/')}>
                                Home
                            </li>

                            <li onClick={() => navigate('/allcourses')}>
                                All Courses
                            </li>

                            <li onClick={() => navigate('/allcategory')}>
                                All Categories
                            </li>

                        </ul>

                    </div>


                    {/* CATEGORIES */}

                    <div className="col-lg-2 col-md-6">

                        <h5 className="footer_heading">Categories</h5>

                        <ul className="footer_links">

                            {categories.length > 0 ? (

                                categories.slice(0, 5).map((category) => (

                                    <li
                                        key={category}
                                        onClick={() => handleCategoryClick(category)}
                                    >
                                        {category}
                                    </li>

                                ))

                            ) : (

                                <li onClick={() => navigate('/allcategory')}>
                                    Explore Categories
                                </li>

                            )}

                        </ul>

                    </div>


                    {/* CONTACT */}

                    <div className="col-lg-4 col-md-6">

                        <h5 className="footer_heading">Get In Touch</h5>

                        <ul className="footer_contact">

                            <li>
                                <FaEnvelope />
                                <span>support@edulearn.com</span>
                            </li>

                            <li>
                                <FaPhone />
                                <span>+91 98765 43210</span>
                            </li>

                            <li>
                                <FaLocationDot />
                                <span>Pune, Maharashtra, India</span>
                            </li>

                        </ul>

                    </div>

                </div>

                <hr className="footer_divider" />

                <div className="footer_bottom">

                    <p>© 2026 EduLearn. All Rights Reserved.</p>

                </div>

            </div>

        </footer>
    );
};

export default Footer;