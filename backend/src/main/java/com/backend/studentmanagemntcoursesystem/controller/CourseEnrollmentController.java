package com.backend.studentmanagemntcoursesystem.controller;

import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.EnrollmentDTO.EnrollmentRespDTO;
import com.backend.studentmanagemntcoursesystem.service.EnrollmentService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/courses")
public class CourseEnrollmentController {

    private final EnrollmentService enrollmentService;

    public CourseEnrollmentController(EnrollmentService enrollmentService) {
        this.enrollmentService = enrollmentService;
    }

    @PostMapping("/{courseId}/enroll")
    public ResponseEntity<EnrollmentRespDTO> enrollCourse(
            @PathVariable Long courseId,
            Authentication authentication) {

        String email = authentication.getName();

        EnrollmentRespDTO response =
                enrollmentService.enrollStudent(email, courseId);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}