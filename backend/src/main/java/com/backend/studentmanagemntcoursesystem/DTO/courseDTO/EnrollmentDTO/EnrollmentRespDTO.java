package com.backend.studentmanagemntcoursesystem.DTO.courseDTO.EnrollmentDTO;

import java.time.LocalDateTime;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class EnrollmentRespDTO {

    private Long enrollmentId;
    private Long courseId;
    private String courseTitle;
    private LocalDateTime enrolledAt;
    private String message;
}