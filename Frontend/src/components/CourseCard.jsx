import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaClock, FaArrowRight } from 'react-icons/fa6';

const CourseCard = ({ course }) => {

    const navigate = useNavigate();

    return (

        <div className="all_course_card">

            <div className="all_course_content">

                <span className="course_category">
                    {course.category}
                </span>

                <div className="course_instructor">
                    By {course.instructor}
                </div>

                <h5>{course.title}</h5>

                <p className="course_description">
                    {course.description}
                </p>

                <div className="course_info">

                    <span>
                        <FaClock /> {course.duration} Hours
                    </span>

                    <span>
                        {course.level}
                    </span>

                </div>

                <hr />

                <div className="course_card_bottom">

                  

                    <button
                        className="view_course_btn"
                        onClick={() => navigate(`/courses/${course.id}`)}
                    >
                        View Course <FaArrowRight />
                    </button>

                </div>

            </div>

        </div>

    );
};

export default CourseCard;