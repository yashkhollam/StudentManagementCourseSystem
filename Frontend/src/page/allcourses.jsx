import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';

import CourseCard from '../components/CourseCard.jsx';
import { getAllCourses } from '../redux/features/courses/courseSlice.jsx';

import '../css/allcourses.css';

const AllCourses = () => {

    const dispatch = useDispatch();
    const location = useLocation();
    const navigate = useNavigate();

    const { courses, loading, error } = useSelector(
        (state) => state.courses
    );

    const courseList = Array.isArray(courses) ? courses : [];

    // Get selected category from homepage
    const selectedCategory = location.state?.selectedCategory || "";

    useEffect(() => {
        dispatch(getAllCourses());
    }, [dispatch]);

    // Filter courses by selected category
    const filteredCourses = selectedCategory
        ? courseList.filter(
            (course) =>
                course.category?.toLowerCase() ===
                selectedCategory.toLowerCase()
        )
        : courseList;

    // Clear category filter
    const handleClearFilter = () => {
        navigate('/allcourses', { replace: true });
    };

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
                    {filteredCourses.length} Courses Available
                </span>

                {/* Selected Category */}
                {selectedCategory && (

                    <div className="selected-category-filter">

                        <span>
                            Category: <strong>{selectedCategory}</strong>
                        </span>

                        <button
                            onClick={handleClearFilter}
                            className="btn btn-sm btn-outline-primary ms-2"
                        >
                            Clear Filter ✕
                        </button>

                    </div>

                )}

            </div>

            {loading && <p>Loading courses...</p>}

            {error && <p>{error}</p>}

            {!loading && !error && (

                <div className="all_courses_container">

                    {filteredCourses.length > 0 ? (

                        filteredCourses.map((course) => (

                            <CourseCard
                                key={course.id}
                                course={course}
                            />

                        ))

                    ) : (

                        <p>
                            No courses available
                            {selectedCategory
                                ? ` in ${selectedCategory} category.`
                                : "."}
                        </p>

                    )}

                </div>

            )}

        </section>

    );
};

export default AllCourses;