package com.backend.studentmanagemntcoursesystem.controller;

import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.EnrollmentDTO.EnrollmentRespDTO;
import com.backend.studentmanagemntcoursesystem.service.EnrollmentService;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/enrollments")
public class EnrollmentController {

    private final EnrollmentService enrollmentService;

    public EnrollmentController(EnrollmentService enrollmentService) {
        this.enrollmentService = enrollmentService;
    }

    // Enroll logged-in student in a course
    @PostMapping("/{courseId}")
    public ResponseEntity<EnrollmentRespDTO> enrollStudent(
            @PathVariable Long courseId,
            Authentication authentication) {

        String email = authentication.getName();

        EnrollmentRespDTO response =
                enrollmentService.enrollStudent(email, courseId);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }


 @GetMapping({"", "/my"})
public ResponseEntity<List<EnrollmentRespDTO>> getMyEnrollments(
        Authentication authentication) {

    String email = authentication.getName();

    List<EnrollmentRespDTO> response =
            enrollmentService.getMyEnrollments(email);

    return ResponseEntity.ok(response);
}

}