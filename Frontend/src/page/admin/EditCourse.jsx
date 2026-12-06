import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';

import {
    getCourseById,
    updateCourse,
    getAllCourses
} from '../../redux/features/courses/courseSlice';

const EditCourse = () => {

    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { selectedCourse, loading, error, updateCourseLoading, updateCourseError } =
        useSelector((state) => state.courses);

    const [formData, setFormData] = useState({
        title: '',
        category: '',
        instructor: '',
        duration: '',
        level: '',
        price: '',
        description: ''
    });

    useEffect(() => {
        dispatch(getCourseById(id));
    }, [dispatch, id]);

    useEffect(() => {
        if (selectedCourse) {
            setFormData({
                title: selectedCourse.title || '',
                category: selectedCourse.category || '',
                instructor: selectedCourse.instructor || '',
                duration: selectedCourse.duration || '',
                level: selectedCourse.level || '',
                price: selectedCourse.price ?? '',
                description: selectedCourse.description || ''
            });
        }
    }, [selectedCourse]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const courseData = {
            ...formData,
            duration: Number(formData.duration),
            price: Number(formData.price)
        };

        const result = await dispatch(
            updateCourse({ id, courseData })
        );

        if (updateCourse.fulfilled.match(result)) {
            await dispatch(getAllCourses());
            navigate('/admin/courses');
        }
    };

    if (loading) {
        return <p className="text-center mt-5">Loading course...</p>;
    }

    if (error) {
        return <p className="text-danger text-center mt-5">{error}</p>;
    }

    return (
        <div className="container-fluid p-4">

            <h3 className="fw-bold mb-4">Edit Course</h3>

            <div className="card border-0 shadow-sm">
                <div className="card-body p-4">

                    {updateCourseError && (
                        <div className="alert alert-danger">
                            {updateCourseError}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="row g-3">

                            {[
                                { name: 'title', label: 'Course Title', type: 'text' },
                                { name: 'category', label: 'Category', type: 'text' },
                                { name: 'instructor', label: 'Instructor', type: 'text' },
                                { name: 'duration', label: 'Duration (hours)', type: 'number' },
                                { name: 'price', label: 'Price', type: 'number' }
                            ].map((field) => (
                                <div className="col-md-6" key={field.name}>
                                    <label className="form-label">
                                        {field.label}
                                    </label>

                                    <input
                                        type={field.type}
                                        name={field.name}
                                        className="form-control"
                                        value={formData[field.name]}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            ))}

                            <div className="col-md-6">
                                <label className="form-label">Level</label>

                                <select
                                    name="level"
                                    className="form-select"
                                    value={formData.level}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select Level</option>
                                    <option value="Beginner">Beginner</option>
                                    <option value="Intermediate">Intermediate</option>
                                    <option value="Advanced">Advanced</option>
                                </select>
                            </div>

                            <div className="col-12">
                                <label className="form-label">Description</label>

                                <textarea
                                    name="description"
                                    className="form-control"
                                    rows="4"
                                    value={formData.description}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                        </div>

                        <div className="mt-4">
                            <button
    type="submit"
    className="btn btn-primary px-4"
    disabled={updateCourseLoading}
>
    {updateCourseLoading ? 'Updating...' : 'Update Course'}
</button>

                            <button
                                type="button"
                                className="btn btn-secondary ms-2"
                                onClick={() => navigate('/admin/courses')}
                            >
                                Cancel
                            </button>
                        </div>

                    </form>

                </div>
            </div>

        </div>
    );
};

export default EditCourse;