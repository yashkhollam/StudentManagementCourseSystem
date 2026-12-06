
import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import {
    getCourseById,
    enrollCourse,
    getMyCourses
} from '../redux/features/courses/courseSlice.jsx';

import '../css/courseDetails.css';

import {
    FaClock,
    FaGraduationCap,
    FaArrowLeft
} from 'react-icons/fa';

const CourseDetails = () => {

    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const {
        selectedCourse,
        loading,
        error,
        myCourses,
        myCoursesLoading,
        enrollmentLoading,
        enrollmentError
    } = useSelector((state) => state.courses);

    const { isAuthenticated } = useSelector(
        (state) => state.auth
    );

    // Fetch enrolled courses
    useEffect(() => {
        if (isAuthenticated) {
            dispatch(getMyCourses());
        }
    }, [dispatch, isAuthenticated]);

    // Fetch course details
    useEffect(() => {
        dispatch(getCourseById(id));
    }, [dispatch, id]);

    // Loading condition
    if (loading || (isAuthenticated && myCoursesLoading)) {
        return (
            <h3 className="text-center mt-5">
                Loading course...
            </h3>
        );
    }

    // Error condition
    if (error) {
        return (
            <div className="course-not-found">
                <h2>{error}</h2>

                <button onClick={() => navigate('/allcourses')}>
                    Browse Courses
                </button>
            </div>
        );
    }

    if (!selectedCourse) {
        return (
            <h3 className="text-center mt-5">
                Loading course...
            </h3>
        );
    }

    const course = selectedCourse;

    // Check existing enrollment
    const isAlreadyEnrolled = myCourses.some(
        (enrollment) =>
            String(enrollment.courseId) === String(id)
    );

    // Enroll student
    const handleEnroll = async () => {

        if (!isAuthenticated) {
            navigate('/login');
            return;
        }

        try {
            await dispatch(enrollCourse(id)).unwrap();

            await dispatch(getMyCourses()).unwrap();

            navigate('/my-courses');

        } catch (error) {
            console.error('Enrollment failed:', error);
        }
    };

    return (

        <section className="course-details-section">

            <div className="container">

                <button
                    className="course-back-btn"
                    onClick={() => navigate('/allcourses')}
                >
                    <FaArrowLeft /> Back to Courses
                </button>

                <div className="course-details-header">

                    <div className="row align-items-center g-4">

                        <div className="col-12">

                            <span className="course-details-category">
                                {course.category}
                            </span>

                            <h1>{course.title}</h1>

                            <p>{course.description}</p>

                            <div className="course-details-meta">

                                <span>
                                    <FaClock /> {course.duration} Hours
                                </span>

                                <span>
                                    <FaGraduationCap /> {course.level}
                                </span>

                            </div>

                            <p className="course-details-instructor">
                                Created by <strong>{course.instructor}</strong>
                            </p>

                            {/* Enrollment Action */}

                            <div className="course-enrollment-action">

                                {!isAuthenticated ? (

                                    <button
                                        className="enroll-now-btn"
                                        onClick={handleEnroll}
                                    >
                                        Enroll Now
                                    </button>

                                ) : myCoursesLoading ? (

                                    <button
                                        className="enroll-now-btn"
                                        disabled
                                    >
                                        Checking enrollment...
                                    </button>

                                ) : isAlreadyEnrolled ? (

                                    <>
                                        <p className="text-success">
                                            You are already enrolled in this course!
                                        </p>

                                        <button
                                            className="enroll-now-btn"
                                            disabled
                                        >
                                            Already Enrolled
                                        </button>
                                    </>

                                ) : (

                                    <>
                                        {enrollmentError && (
                                            <p className="text-danger">
                                                {typeof enrollmentError === 'string'
                                                    ? enrollmentError
                                                    : 'Unable to enroll in this course.'}
                                            </p>
                                        )}

                                        <button
                                            className="enroll-now-btn"
                                            onClick={handleEnroll}
                                            disabled={enrollmentLoading}
                                        >
                                            {enrollmentLoading
                                                ? 'Enrolling...'
                                                : 'Enroll Now'}
                                        </button>
                                    </>

                                )}

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>

    );

};

export default CourseDetails;
