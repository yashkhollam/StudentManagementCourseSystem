import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import { getMyCourses } from '../redux/features/courses/courseSlice.jsx';

import {
    FaBookOpen,
    FaCalendarAlt,
    FaArrowRight,
    FaGraduationCap
} from 'react-icons/fa';

import '../css/myCourses.css';

const MyCourses = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { myCourses, myCoursesLoading } = useSelector(
        (state) => state.courses
    );

    const { user } = useSelector((state) => state.auth);

    useEffect(() => {
        dispatch(getMyCourses());
    }, [dispatch]);

    const formatDate = (date) => {
        if (!date) return 'Date unavailable';

        return new Date(date).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    return (

        <section className="my_courses_section">

            {/* Heading */}
            <div className="my_courses_heading">

                <div>
                    <span className="my_courses_label">
                        STUDENT DASHBOARD
                    </span>

                    <h2>
                        My <span>Learning</span>
                    </h2>

                    <p>
                        Welcome back, {user?.name || 'Student'}!
                        Continue your learning journey.
                    </p>
                </div>

            </div>


            {/* Statistics */}
            <div className="my_courses_stats">

                <div className="my_courses_stat_card">

                    <div className="my_courses_stat_icon">
                        <FaBookOpen />
                    </div>

                    <div>
                        <h3>{myCourses.length}</h3>
                        <p>Enrolled Courses</p>
                    </div>

                </div>

            </div>


            {/* Courses Heading */}
            <div className="my_courses_title">

                <div>
                    <h3>Your Enrolled Courses</h3>
                    <p>All your learning resources in one place.</p>
                </div>

                <span>{myCourses.length} Courses</span>

            </div>


            {/* Loading */}
            {myCoursesLoading && (

                <div className="my_courses_loading">
                    <div className="spinner-border text-primary"></div>
                    <p>Loading your courses...</p>
                </div>

            )}


            {/* Course Cards */}
            {!myCoursesLoading && (

                <div className="my_courses_container">

                    {myCourses.length > 0 ? (

                        myCourses.map((enrollment) => (

                            <div
                                className="my_course_card"
                                key={enrollment.enrollmentId}
                            >

                                <div className="my_course_card_top">

                                    <div className="my_course_icon">
                                        <FaGraduationCap />
                                    </div>

                                    <span className="my_course_badge">
                                        Enrolled
                                    </span>

                                </div>


                                <div className="my_course_content">

                                    <span className="my_course_id">
                                        COURSE #{enrollment.courseId}
                                    </span>

                                    <h4>
                                        {enrollment.courseTitle}
                                    </h4>

                                    <div className="my_course_date">

                                        <FaCalendarAlt />

                                        <span>
                                            Enrolled on {formatDate(enrollment.enrolledAt)}
                                        </span>

                                    </div>

                                </div>


                                <div className="my_course_footer">

                                    <span>Ready to learn?</span>

                                    <button
                                        onClick={() =>
                                            navigate(`/courses/${enrollment.courseId}`)
                                        }
                                    >
                                        View Course
                                        <FaArrowRight />
                                    </button>

                                </div>

                            </div>

                        ))

                    ) : (

                        <div className="no_my_courses">

                            <div className="no_courses_icon">
                                <FaBookOpen />
                            </div>

                            <h4>No Courses Enrolled Yet</h4>

                            <p>
                                You haven't enrolled in any courses.
                                Explore our courses and start learning today!
                            </p>

                            <button
                                onClick={() => navigate('/courses')}
                            >
                                Explore Courses
                                <FaArrowRight />
                            </button>

                        </div>

                    )}

                </div>

            )}

        </section>

    );
};

export default MyCourses;