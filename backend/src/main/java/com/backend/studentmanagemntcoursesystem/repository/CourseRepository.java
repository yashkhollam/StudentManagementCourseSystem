package com.backend.studentmanagemntcoursesystem.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.backend.studentmanagemntcoursesystem.entity.Course;

 
public interface CourseRepository extends JpaRepository<Course, Long> {
}
