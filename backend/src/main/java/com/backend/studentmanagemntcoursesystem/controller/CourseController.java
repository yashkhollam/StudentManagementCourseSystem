package com.backend.studentmanagemntcoursesystem.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.CourseRequestDTO;
import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.CourseResponseDTO;
import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.getCourseByIdResDTO;
import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.courseUpdateDTO.courseUpdateReqDTO;
import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.courseUpdateDTO.courseUpdateRespDTO;
import com.backend.studentmanagemntcoursesystem.entity.Course;
import com.backend.studentmanagemntcoursesystem.service.CourseService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/courses")
public class CourseController {

    private final CourseService courseService;

    public CourseController(CourseService courseService) {
        this.courseService = courseService;
    }

    // Create Course - Existing endpoint
    @PostMapping("/createcourse")
    public ResponseEntity<CourseResponseDTO> createcourse(
            @Valid @RequestBody CourseRequestDTO courseRequestDTO) {

        CourseResponseDTO response =
                courseService.createCourseService(courseRequestDTO);

        return ResponseEntity.status(201).body(response);
    }

    // Get All Courses - SRS + Existing endpoint
    @GetMapping({"", "/", "/getallcourse"})
    public ResponseEntity<List<Course>> getAllCourses() {

        List<Course> response = courseService.getAllCourseService();

        return ResponseEntity.ok(response);
    }

    // Get Course By ID - SRS + Existing endpoint
    @GetMapping({"/{id}", "/course/{id}"})
    public ResponseEntity<getCourseByIdResDTO> getCourseById(
            @PathVariable Long id) {

        getCourseByIdResDTO response =
                courseService.getCourseByIdService(id);

        return ResponseEntity.ok(response);
    }

    // Existing PATCH endpoint
    @PatchMapping("/update/{id}")
    public ResponseEntity<courseUpdateRespDTO> updateCourseController(
            @PathVariable Long id,
            @Valid @RequestBody courseUpdateReqDTO courseReq) {

        courseUpdateRespDTO response =
                courseService.updateCourseService(id, courseReq);

        if (response == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(response);
    }

    // Existing DELETE endpoint
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteCourse(
            @PathVariable Long id) {

        String response = courseService.deleteCourseService(id);

        return ResponseEntity.ok(response);
    }
}