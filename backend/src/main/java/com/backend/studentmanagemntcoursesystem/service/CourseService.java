package com.backend.studentmanagemntcoursesystem.service;



import com.backend.studentmanagemntcoursesystem.repository.EnrollmentRepository;
import java.util.List;
import java.util.Optional;

import javax.management.RuntimeErrorException;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Service;

import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.CourseRequestDTO;
import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.CourseResponseDTO;
import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.getCourseByIdResDTO;
import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.courseUpdateDTO.courseUpdateReqDTO;
import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.courseUpdateDTO.courseUpdateRespDTO;
import com.backend.studentmanagemntcoursesystem.entity.Course;
import com.backend.studentmanagemntcoursesystem.repository.CourseRepository;


@Service 
public class CourseService {
  
    
private final EnrollmentRepository enrollmentRepository;
CourseRepository courseRepository;

 
public CourseService(CourseRepository courseRepository, EnrollmentRepository enrollmentRepository){
    this.courseRepository=courseRepository;
    this.enrollmentRepository = enrollmentRepository;
}



 public CourseResponseDTO  createCourseService(CourseRequestDTO courseRequestDTO){

    //Dto to entity
       Course course=new Course();


       course.setTitle(courseRequestDTO.getTitle());
        course.setCategory(courseRequestDTO.getCategory());
         course.setInstructor(courseRequestDTO.getInstructor());
           course.setDuration(courseRequestDTO.getDuration());
            course.setLevel(courseRequestDTO.getLevel());
             course.setTitle(courseRequestDTO.getTitle());
             course.setPrice(courseRequestDTO.getPrice());
              course.setDescription(courseRequestDTO.getDescription());


           Course courseResp =courseRepository.save(course);

          
            CourseResponseDTO courseResponseDTO=new CourseResponseDTO();


            courseResponseDTO.setTitle(courseResp.getTitle());
             courseResponseDTO.setTitle(courseResp.getTitle());
        courseResponseDTO.setCategory(courseResp.getCategory());
         courseResponseDTO.setInstructor(courseResp.getInstructor());
           courseResponseDTO.setDuration(courseResp.getDuration());
            courseResponseDTO.setLevel(courseResp.getLevel());
             courseResponseDTO.setTitle(courseResp.getTitle());
             courseResponseDTO.setPrice(courseResp.getPrice());
              courseResponseDTO.setDescription(courseResp.getDescription());


              return  courseResponseDTO;

 }

    public  List<Course> getAllCourseService(){

   List<Course> courseResp=courseRepository.findAll();

   return courseResp;

  }
 



   public getCourseByIdResDTO getCourseByIdService(Long id) {

    Optional<Course> response = courseRepository.findById(id);

    if (response.isPresent()) {

        Course course = response.get();

        getCourseByIdResDTO courseResp = new getCourseByIdResDTO();

        courseResp.setTitle(course.getTitle());
        courseResp.setCategory(course.getCategory());
        courseResp.setInstructor(course.getInstructor());
        courseResp.setDuration(course.getDuration());
        courseResp.setLevel(course.getLevel());
        courseResp.setPrice(course.getPrice());
        courseResp.setDescription(course.getDescription());

        return courseResp;

    } else {
        throw new RuntimeException("Course not found with ID: " + id);
    }
}



    public courseUpdateRespDTO updateCourseService(Long id ,courseUpdateReqDTO courseReq){
     
    Optional<Course> course=courseRepository.findById(id);

    if(course.isEmpty()){
        return  null;
    }
   
    Course courseEntity=course.get();
        
       if(courseReq.getTitle()!=null){
            courseEntity.setTitle(courseReq.getTitle());
       }

        if(courseReq.getCategory()!=null){
             courseEntity.setCategory(courseReq.getCategory());
       }

         if(courseReq.getInstructor()!=null){
            courseEntity.setInstructor(courseReq.getInstructor());
            
       }
        
         if(courseReq.getDuration()!=null){
                    courseEntity.setDuration(courseReq.getDuration());

       }
         if(courseReq.getLevel()!=null){
                   courseEntity.setLevel(courseReq.getLevel());

       }
         if(courseReq.getPrice()!=null){
                   courseEntity.setPrice(courseReq.getPrice());

       }
         if(courseReq.getDescription()!=null){
                courseEntity.setDescription(courseReq.getDescription());

            
       }
         
   

   Course updatedCourse=courseRepository.save(courseEntity);
   courseUpdateRespDTO responsepDTO=new courseUpdateRespDTO();


    
        responsepDTO.setTitle(updatedCourse.getTitle());
        responsepDTO.setCategory(updatedCourse.getCategory());
        responsepDTO.setInstructor(updatedCourse.getInstructor());
        responsepDTO.setDuration(updatedCourse.getDuration());
        responsepDTO.setLevel(updatedCourse.getLevel());
        responsepDTO.setPrice(updatedCourse.getPrice());
        responsepDTO.setDescription(updatedCourse.getDescription());


        return  responsepDTO;

}




public String deleteCourseService(Long id) {

    Optional<Course> existCourse = courseRepository.findById(id);

    if (existCourse.isEmpty()) {
        return "Course not found";
    }

    if (enrollmentRepository.existsByCourseId(id)) {
        return "Cannot delete this course because students are enrolled in it.";
    }

    courseRepository.deleteById(id);

    return "Course deleted successfully";
}


}
