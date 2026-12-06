import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import CourseCard from '../components/CourseCard.jsx';
import { getAllCourses } from '../redux/features/courses/courseSlice.jsx';

import '../css/allcourses.css';

const AllCourses = () => {

    const dispatch = useDispatch();

   const { courses, loading, error } = useSelector(
    (state) => state.courses
);

const courseList = Array.isArray(courses) ? courses : [];

    useEffect(() => {
        dispatch(getAllCourses());
    }, [dispatch]);

    return (

        <section className="all_courses_section">

            <div className="all_courses_heading">

                <h2>
                    Explore All <span>Courses</span>
                </h2>

                <p>
                    Discover the right course to upgrade your skills
                    and build your career in technology.
                </p>

                <span className="total_courses">
                    {courseList.length} Courses Available
                </span>

            </div>

            {loading && <p>Loading courses...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && (

                <div className="all_courses_container">

                    {courseList.length > 0 ? (

                       courseList.map((course) => (

                            <CourseCard
                                key={course.id}
                                course={course}
                            />

                        ))

                    ) : (

                        <p>No courses available.</p>

                    )}

                </div>

            )}

        </section>

    );
};

export default AllCourses;