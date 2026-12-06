package com.backend.studentmanagemntcoursesystem.DTO.courseDTO.userAuthDTO;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

@Getter
@Setter
@NoArgsConstructor
public class userProfileRespDTO {

    private Long id;
    private String name;
    private String email;
    private String role;
}