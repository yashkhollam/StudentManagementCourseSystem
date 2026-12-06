package com.backend.studentmanagemntcoursesystem.DTO.courseDTO;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter 
@Setter 
@NoArgsConstructor 
public class getCourseByIdResDTO {
    
    
      private String title;
     private String category;
     private String   instructor;
      
       
      private Integer  duration;
      private String    level;
      private Integer    price;
       private String   description;
}
