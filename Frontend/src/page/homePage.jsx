import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAllCourses } from '../redux/features/courses/courseSlice.jsx';

import '../css/herosection.css';

import boyimg from '../../public/Happy Student Learning Online.png';

import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { PiCertificateBold } from "react-icons/pi";
import { FaRegFileCode, FaArrowRight } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

import Footer from '../components/footer.jsx';

function Hero() {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { courses, loading, error } = useSelector(
        (state) => state.courses
    );

    useEffect(() => {
        if (courses.length === 0) {
            dispatch(getAllCourses());
        }
    }, [dispatch, courses.length]);

    // Get unique categories from backend courses
    const categories = [
        ...new Set(
            courses
                .map((course) => course.category)
                .filter(Boolean)
        )
    ];

    return (
        <>
            {/* HERO SECTION */}

            <section className="hero-section">
                <div className="container">
                    <div className="row align-items-center">

                        <div className="col-12 col-lg-6">

                            <span className="hero-badge">
                                🚀 Learn • Practice • Build
                            </span>

                            <h1 className="hero-title mt-3">
                                Upgrade Your Skills,
                                <br />
                                Build <span>Your Future</span>
                            </h1>

                            <p className="hero-description">
                                Discover quality courses, learn from experienced
                                instructors and build skills that move your career forward.
                            </p>

                            <div className="d-flex flex-wrap gap-4 mt-4">

                                <span className="d-flex align-items-center gap-2">
                                    <IoMdCheckmarkCircleOutline className="heroicon" />
                                    <p className="p-0 m-0">Expert Instructors</p>
                                </span>

                                <span className="d-flex align-items-center gap-2">
                                    <PiCertificateBold className="heroicon" />
                                    <p className="p-0 m-0">Quality Courses</p>
                                </span>

                                <span className="d-flex align-items-center gap-2">
                                    <FaRegFileCode className="heroicon" />
                                    <p className="p-0 m-0">Practical Learning</p>
                                </span>

                            </div>

                        </div>

                        <div className="col-12 col-lg-6 text-center">

                            <img
                                src={boyimg}
                                alt="Student learning online"
                                className="hero-image"
                            />

                        </div>

                    </div>
                </div>
            </section>


            {/* EXPLORE BY CATEGORY */}

            <section className="category-section container">

                <div className="section-heading">
                    <div>
                        <span className="section-subtitle">DISCOVER YOUR INTEREST</span>
                        <h2>Explore by Category</h2>
                        <p>Find the right learning path for your goals.</p>
                    </div>

                   <button
    className="section-view-btn"
    onClick={() => navigate('/allcategory')}
>
    View All <FaArrowRight />
</button>
                </div>

                {loading ? (
                    <p className="text-center py-4">Loading categories...</p>
                ) : error ? (
                    <p className="text-danger text-center py-4">{error}</p>
                ) : categories.length === 0 ? (
                    <p className="text-center py-4">No categories available.</p>
                ) : (

                    <div className="category-grid">

                        {categories.slice(0, 3).map((category, index) => (

                           <div
    className="category-card"
    key={category}
    onClick={() =>
        navigate('/allcourses', {
            state: { selectedCategory: category }
        })
    }
>

                                <div className={`category-icon category-color-${index % 4}`}>
                                    {category.charAt(0).toUpperCase()}
                                </div>

                                <h5>{category}</h5>

                                <span>
                                    {courses.filter(
                                        (course) => course.category === category
                                    ).length} Courses
                                </span>

                                <FaArrowRight className="category-arrow" />

                            </div>

                        ))}

                    </div>
                )}

            </section>


            {/* FEATURED COURSES */}

            <section className="course-filter-section container">

                <div className="section-heading">
                    <div>
                        <span className="section-subtitle">START LEARNING TODAY</span>
                        <h2>Featured Courses</h2>
                        <p>Explore courses designed to help you grow.</p>
                    </div>

                    <button
                        className="section-view-btn"
                        onClick={() => navigate('/allcourses')}
                    >
                        All Courses <FaArrowRight />
                    </button>
                </div>

                {loading ? (
                    <p className="text-center py-4">Loading courses...</p>
                ) : error ? (
                    <p className="text-danger text-center py-4">{error}</p>
                ) : courses.length === 0 ? (
                    <p className="text-center py-4">No courses available.</p>
                ) : (

                    <div className="featured_course_container">

                        {courses.slice(0, 3).map((course) => (

                            <div
                                className="course_card"
                                key={course.id}
                                onClick={() => navigate(`/courses/${course.id}`)}
                            >

                                <div className="course-card-top">
                                    <span>{course.category}</span>
                                    <span>{course.level}</span>
                                </div>

                                <div className="featured_course_content">

                                    <h5>{course.title}</h5>

                                    <p>{course.description}</p>

                                    <div className="course-meta">
                                        <span>👨‍🏫 {course.instructor}</span>
                                        <span>⏱ {course.duration}</span>
                                    </div>

                                  <div className="course-card-bottom">
    <span>
        View Details <FaArrowRight />
    </span>
</div>

                                </div>

                            </div>

                        ))}

                    </div>
                )}

            </section>


            {/* WHY CHOOSE US */}

            <section className="why-section">

                <div className="container">

                    <div className="section-heading justify-content-center text-center">
                        <div>
                            <span className="section-subtitle">WHY STUDENTHUB?</span>
                            <h2>Learn Better. Grow Faster.</h2>
                            <p>Everything you need to move forward in your learning journey.</p>
                        </div>
                    </div>

                    <div className="why-grid">

                        <div className="why-card">
                            <div className="why-icon">🎯</div>
                            <h5>Learn Your Way</h5>
                            <p>Explore courses based on your interests and career goals.</p>
                        </div>

                        <div className="why-card">
                            <div className="why-icon">👨‍🏫</div>
                            <h5>Expert Instructors</h5>
                            <p>Learn important concepts from experienced instructors.</p>
                        </div>

                        <div className="why-card">
                            <div className="why-icon">💻</div>
                            <h5>Practical Learning</h5>
                            <p>Build your technical knowledge through focused learning.</p>
                        </div>

                        <div className="why-card">
                            <div className="why-icon">🚀</div>
                            <h5>Grow Your Career</h5>
                            <p>Take the next step towards your professional goals.</p>
                        </div>

                    </div>

                </div>

            </section>


            {/* CALL TO ACTION */}

            <section className="home-cta container">

                <div className="cta-content">
                    <span>YOUR NEXT CHAPTER STARTS HERE</span>

                    <h2>
                        Ready to Build Your Future?
                    </h2>

                    <p>
                        Explore courses, discover new skills and start learning today.
                    </p>

                    <button
                        className="btn btn-light"
                        onClick={() => navigate('/allcourses')}
                    >
                        Explore Courses <FaArrowRight className="ms-2" />
                    </button>
                </div>

            </section>


            <Footer />

        </>
    );
}

export default Hero;