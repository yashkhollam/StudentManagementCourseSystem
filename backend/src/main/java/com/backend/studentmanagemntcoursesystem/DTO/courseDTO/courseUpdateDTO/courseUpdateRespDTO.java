package com.backend.studentmanagemntcoursesystem.DTO.courseDTO.courseUpdateDTO;


import lombok.Getter;
import lombok.Setter;


@Getter 
@Setter 
public class courseUpdateRespDTO {
    

      private String title;
     private String category;
     private String   instructor;
     
       
      private Integer  duration;
      private String    level;
      private Integer    price;
       private String   description;
}
