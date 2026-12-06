import React, { useEffect,useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getAllCourses,deleteCourse } from '../../redux/features/courses/courseSlice';
import { FaPlus, FaEdit, FaTrash, FaSearch } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const ManageCourses = () => {

    const dispatch = useDispatch();

    const { courses, loading, error } = useSelector(
        (state) => state.courses
    );

    useEffect(() => {
        dispatch(getAllCourses());
    }, [dispatch]);

    const navigate = useNavigate();
const [searchTerm, setSearchTerm] = useState("");

const filteredCourses = courses.filter((course) => {
    const search = searchTerm.toLowerCase();

    return (
        course.title?.toLowerCase().includes(search) ||
        course.instructor?.toLowerCase().includes(search) ||
        course.category?.toLowerCase().includes(search)
    );
});

const handleDeleteCourse = async (id) => {

    const confirmDelete = window.confirm(
        "Are you sure you want to delete this course?"
    );

    if (!confirmDelete) return;

    const result = await dispatch(deleteCourse(id));

    if (deleteCourse.fulfilled.match(result)) {
        alert("Course deleted successfully!");
    } else {
        alert(result.payload || "Failed to delete course");
    }
};



    return (
        <div className="container-fluid p-4">

            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h3 className="fw-bold mb-1">Manage Courses</h3>
                    <p className="text-muted mb-0">
                        Add, update and manage your courses.
                    </p>
                </div>

               <button
    className="btn btn-primary"
    onClick={() => navigate('/admin/add-course')}
>
    <FaPlus className="me-2" />
    Add Course
</button>
            </div>

            {/* Search */}
            <div className="card border-0 shadow-sm mb-4">
                <div className="card-body">
                    <div className="input-group">
                        <span className="input-group-text bg-white">
                            <FaSearch />
                        </span>

                        <input
    type="text"
    className="form-control"
    placeholder="Search courses..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
/>
                    </div>
                </div>
            </div>

            {/* Courses Table */}
            <div className="card border-0 shadow-sm">
                <div className="card-body">

                    <h5 className="fw-bold mb-3">
                        All Courses ({filteredCourses.length})
                    </h5>

                    {loading ? (
                        <p className="text-center py-4">
                            Loading courses...
                        </p>
                    ) : error ? (
                        <p className="text-danger text-center py-4">
                            {error}
                        </p>
                    ) : courses.length === 0 ? (
                        <p className="text-center text-muted py-4">
                            No courses found.
                        </p>
                    ) : (

                        <div className="table-responsive">
                            <table className="table align-middle">

                                <thead className="table-light">
                                    <tr>
                                        <th>ID</th>
                                        <th>Course Title</th>
                                        <th>Category</th>
                                        <th>Instructor</th>
                                       
                                        <th>Level</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>

                              <tbody>
    {filteredCourses.map((course) => (
        <tr key={course.id}>
            <td>{course.id}</td>
            <td className="fw-semibold">{course.title}</td>
            <td>{course.category}</td>
            <td>{course.instructor}</td>
            <td>
                <span className="badge bg-info">
                    {course.level}
                </span>
            </td>
            <td>
                <button
                    className="btn btn-sm btn-outline-primary me-2"
                    onClick={() => navigate(`/admin/edit-course/${course.id}`)}
                >
                    <FaEdit />
                </button>

                <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDeleteCourse(course.id)}
                >
                    <FaTrash />
                </button>
            </td>
        </tr>
    ))}

    {filteredCourses.length === 0 && (
        <tr>
            <td colSpan="6" className="text-center py-4">
                No courses found.
            </td>
        </tr>
    )}
</tbody>

                            </table>
                        </div>

                    )}

                </div>
            </div>

        </div>
    );
};

export default ManageCourses;