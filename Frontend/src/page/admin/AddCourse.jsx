import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addCourse, getAllCourses } from '../../redux/features/courses/courseSlice';
import { useNavigate } from 'react-router-dom';

const AddCourse = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { addCourseLoading, addCourseError } = useSelector(
        (state) => state.courses
    );

    const [success, setSuccess] = useState('');

    const [formData, setFormData] = useState({
        title: '',
        category: '',
        instructor: '',
        duration: '',
        level: '',
        price: '',
        description: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSuccess('');

        const courseData = {
            ...formData,
            duration: Number(formData.duration),
            price: Number(formData.price)
        };

        const result = await dispatch(addCourse(courseData));

        if (addCourse.fulfilled.match(result)) {
            setSuccess('Course added successfully!');

            await dispatch(getAllCourses());

            setTimeout(() => {
                navigate('/admin/courses');
            }, 1000);
        }
    };

    return (
        <div className="container-fluid p-4">

            <h3 className="fw-bold mb-4">Add New Course</h3>

            <div className="card border-0 shadow-sm">
                <div className="card-body p-4">

                    {success && (
                        <div className="alert alert-success">
                            {success}
                        </div>
                    )}

                    {addCourseError && (
                        <div className="alert alert-danger">
                            {addCourseError}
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
                                        min={field.type === 'number' ? '0' : undefined}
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
                                disabled={addCourseLoading}
                            >
                                {addCourseLoading ? 'Adding...' : 'Add Course'}
                            </button>
                        </div>

                    </form>

                </div>
            </div>

        </div>
    );
};

export default AddCourse;