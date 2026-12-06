package com.backend.studentmanagemntcoursesystem.service;

import com.backend.studentmanagemntcoursesystem.entity.Enrollment;
import com.backend.studentmanagemntcoursesystem.entity.User;
import com.backend.studentmanagemntcoursesystem.entity.Course;

import com.backend.studentmanagemntcoursesystem.repository.EnrollmentRepository;
import com.backend.studentmanagemntcoursesystem.repository.UserRepository;
import com.backend.studentmanagemntcoursesystem.repository.CourseRepository;

import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.EnrollmentDTO.EnrollmentRespDTO;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.backend.studentmanagemntcoursesystem.exception.AlreadyEnrolledException;


@Service
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;
    private final UserRepository userRepository;
    private final CourseRepository courseRepository;

    public EnrollmentService(
            EnrollmentRepository enrollmentRepository,
            UserRepository userRepository,
            CourseRepository courseRepository) {

        this.enrollmentRepository = enrollmentRepository;
        this.userRepository = userRepository;
        this.courseRepository = courseRepository;
    }

    @Transactional
    public EnrollmentRespDTO enrollStudent(String email, Long courseId) {

        // Find user
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Find course
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new RuntimeException("Course not found"));

        // Check existing enrollment
        boolean alreadyEnrolled = enrollmentRepository
                .existsByUserIdAndCourseId(user.getId(), course.getId());

      if (alreadyEnrolled) {
    throw new AlreadyEnrolledException(
        "You are already enrolled in this course"
    );
}
        // Create enrollment
        Enrollment enrollment = new Enrollment();
        enrollment.setUser(user);
        enrollment.setCourse(course);

        Enrollment savedEnrollment = enrollmentRepository.save(enrollment);

        // Convert Entity into DTO
        EnrollmentRespDTO response = new EnrollmentRespDTO();

        response.setEnrollmentId(savedEnrollment.getId());
        response.setCourseId(course.getId());
        response.setCourseTitle(course.getTitle());
        response.setEnrolledAt(savedEnrollment.getEnrolledAt());
        response.setMessage("Enrolled successfully");

        return response;
    }


 @Transactional(readOnly = true)
public List<EnrollmentRespDTO> getMyEnrollments(String email) {

    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    List<Enrollment> enrollments =
            enrollmentRepository.findByUserId(user.getId());

    return enrollments.stream().map(enrollment -> {

        EnrollmentRespDTO response = new EnrollmentRespDTO();

        response.setEnrollmentId(enrollment.getId());
        response.setCourseId(enrollment.getCourse().getId());
        response.setCourseTitle(enrollment.getCourse().getTitle());
        response.setEnrolledAt(enrollment.getEnrolledAt());
        response.setMessage("Enrollment found");

        return response;

    }).toList();
}   


}