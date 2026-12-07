package com.backend.studentmanagemntcoursesystem.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.CourseRequestDTO;
import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.CourseResponseDTO;
import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.courseUpdateDTO.courseUpdateReqDTO;
import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.courseUpdateDTO.courseUpdateRespDTO;
import com.backend.studentmanagemntcoursesystem.service.CourseService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/admin/courses")
public class AdminCourseController {

    private final CourseService courseService;

    public AdminCourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    // Create Course
    @PostMapping
    public ResponseEntity<CourseResponseDTO> createCourse(
            @Valid @RequestBody CourseRequestDTO courseRequestDTO) {

        CourseResponseDTO response =
                courseService.createCourseService(courseRequestDTO);

        return ResponseEntity.status(201).body(response);
    }

    // Update Course
    @PutMapping("/{id}")
    public ResponseEntity<courseUpdateRespDTO> updateCourse(
            @PathVariable Long id,
            @Valid @RequestBody courseUpdateReqDTO courseReq) {

        courseUpdateRespDTO response =
                courseService.updateCourseService(id, courseReq);

        if (response == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(response);
    }

    // Delete Course
   @DeleteMapping("/{id}")
public ResponseEntity<String> deleteCourse(@PathVariable Long id) {

    String response = courseService.deleteCourseService(id);

    if ("course not found".equalsIgnoreCase(response)) {
        return ResponseEntity.notFound().build();
    }

    if (response.startsWith("Cannot delete")) {
        return ResponseEntity.status(409).body(response);
    }

    return ResponseEntity.ok(response);
}
}