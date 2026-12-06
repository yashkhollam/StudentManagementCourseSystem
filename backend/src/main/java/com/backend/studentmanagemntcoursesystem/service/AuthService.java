package com.backend.studentmanagemntcoursesystem.service;

import java.beans.Encoder;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.userAuthDTO.userLoginDTO.userLoginReqDTO;
import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.userAuthDTO.userLoginDTO.userLoginRespDTO;
import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.userAuthDTO.userRegisterDTO.userRegisterReqDTO;
import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.userAuthDTO.userRegisterDTO.userRegisterRespDTO;
import com.backend.studentmanagemntcoursesystem.entity.User;
import com.backend.studentmanagemntcoursesystem.repository.UserRepository;
import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.userAuthDTO.userProfileRespDTO;


@Service 
public class AuthService {
    

   UserRepository userRepository;
   PasswordEncoder passwordEncoder;
   JwtService jwtService;
   
   AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService){
      this.userRepository=userRepository;
      this.passwordEncoder=passwordEncoder;
      this.jwtService=jwtService;
   }


   public userRegisterRespDTO userResgistrationService(userRegisterReqDTO userReqDTO){
     
     boolean isUserExist=userRepository.existsByEmail(userReqDTO.getEmail());
    
    userRegisterRespDTO userrespo=new userRegisterRespDTO();
    
    

    if(isUserExist){
       userrespo.setMessage("User already exists");
       return userrespo;
    }

    User user=new User();
       
      String hashPassword=passwordEncoder.encode(userReqDTO.getPassword()) ;
       user.setName(userReqDTO.getName());
        user.setEmail(userReqDTO.getEmail());
         user.setPassword(hashPassword);

    userRepository.save(user);
    
    userrespo.setMessage("User Register Succssfully");

    return  userrespo;
   }
 
   
   public userLoginRespDTO userLoginService(userLoginReqDTO loginReqDTO){
     
     User user=userRepository.findByEmail(loginReqDTO.getEmail()).orElseThrow(()->new RuntimeException("User not found"));
       
     if(!passwordEncoder.matches(loginReqDTO.getPassword(), user.getPassword())){
      throw new RuntimeException("Invalid emailor password");
     }

   String token=jwtService.generateToken(user);



     userLoginRespDTO response=new userLoginRespDTO();
     response.setMessage("Login Successfully");
     response.setToken(token);
         
      return  response;

    }



    public userProfileRespDTO getCurrentUserService(String email) {

    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    userProfileRespDTO response = new userProfileRespDTO();

    response.setId(user.getId());
    response.setName(user.getName());
    response.setEmail(user.getEmail());
    response.setRole(user.getRole().name());

    return response;
}
}
