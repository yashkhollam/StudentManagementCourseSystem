package com.backend.studentmanagemntcoursesystem.DTO.courseDTO.courseUpdateDTO;

import lombok.Getter;
import lombok.Setter;

import jakarta.validation.constraints.*;

@Getter
@Setter
public class courseUpdateReqDTO {

    @Size(min = 3, max = 100, message = "Title must be 3-100 characters")
    private String title;

    @Size(min = 2, message = "Category is too short")
    private String category;

    @Size(min = 3, message = "Instructor name is too short")
    private String instructor;

    @Positive(message = "Duration must be positive")
    private Integer duration;

    @Size(min = 2, message = "Level is too short")
    private String level;

    @PositiveOrZero(message = "Price cannot be negative")
    private Integer price;

    @Size(min = 10, max = 1000, message = "Description must be 10-1000 characters")
    private String description;
}