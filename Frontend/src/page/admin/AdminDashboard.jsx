import React from 'react';
import { Link } from 'react-router-dom';
import { FaBook, FaUsers, FaGraduationCap, FaPlus } from 'react-icons/fa';

const AdminDashboard = () => {
    const stats = [
        {
            title: 'Total Courses',
            value: '--',
            icon: <FaBook />,
            color: 'primary'
        },
        {
            title: 'Total Students',
            value: '--',
            icon: <FaUsers />,
            color: 'success'
        },
        {
            title: 'Total Enrollments',
            value: '--',
            icon: <FaGraduationCap />,
            color: 'warning'
        }
    ];

    return (
        <div className="container-fluid p-4">

            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h3 className="fw-bold mb-1">Dashboard</h3>
                    <p className="text-muted mb-0">
                        Welcome to your admin dashboard
                    </p>
                </div>

                <Link to="/admin/courses" className="btn btn-primary">
                    <FaPlus className="me-2" />
                    Manage Courses
                </Link>
            </div>

            {/* Statistics Cards */}
            <div className="row g-4 mb-4">
                {stats.map((item, index) => (
                    <div className="col-md-4" key={index}>
                        <div className="card border-0 shadow-sm h-100">
                            <div className="card-body d-flex justify-content-between align-items-center">
                                <div>
                                    <p className="text-muted mb-2">
                                        {item.title}
                                    </p>

                                    <h3 className="fw-bold mb-0">
                                        {item.value}
                                    </h3>
                                </div>

                                <div className={`bg-${item.color} bg-opacity-10 text-${item.color} rounded-3 p-3 fs-4`}>
                                    {item.icon}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                    <h5 className="fw-bold mb-3">Quick Actions</h5>

                    <div className="row g-3">
                        <div className="col-md-6">
                            <Link
                                to="/admin/courses"
                                className="btn btn-outline-primary w-100 py-3"
                            >
                                <FaBook className="me-2" />
                                View All Courses
                            </Link>
                        </div>

                        <div className="col-md-6">
                            <Link
                                to="/admin/courses"
                                className="btn btn-outline-success w-100 py-3"
                            >
                                <FaPlus className="me-2" />
                                Add New Course
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default AdminDashboard;