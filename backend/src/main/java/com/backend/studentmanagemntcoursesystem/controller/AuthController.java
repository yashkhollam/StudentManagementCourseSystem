package com.backend.studentmanagemntcoursesystem.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.userAuthDTO.userLoginDTO.userLoginReqDTO;
import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.userAuthDTO.userLoginDTO.userLoginRespDTO;
import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.userAuthDTO.userRegisterDTO.userRegisterReqDTO;
import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.userAuthDTO.userRegisterDTO.userRegisterRespDTO;
import com.backend.studentmanagemntcoursesystem.service.AuthService;

import jakarta.validation.Valid;

import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.security.core.Authentication;
import com.backend.studentmanagemntcoursesystem.DTO.courseDTO.userAuthDTO.userProfileRespDTO;



@RestController 
@RequestMapping("api/auth") 
public class AuthController {
     
    AuthService authService;

public AuthController( AuthService authService){
    this.authService=authService;
}

 @PostMapping("/register")
 public ResponseEntity<userRegisterRespDTO>  userRegistration(@Valid  @RequestBody userRegisterReqDTO user) {

      userRegisterRespDTO result=authService.userResgistrationService(user);


      if(result.getMessage().equals("User already exists")){
        return  ResponseEntity.status(409)
                              .body(result);
      }
    
     return ResponseEntity.status(201)
                           .body(result);
 }
    
@PostMapping("/login")
public ResponseEntity<userLoginRespDTO> userLogin(@Valid
        @RequestBody userLoginReqDTO loginReqDTO) {

    userLoginRespDTO result = authService.userLoginService(loginReqDTO);

//     ResponseCookie cookie = ResponseCookie.from("token", result.getToken())
//             .httpOnly(true)
//             .secure(true)
//             .path("/")
//             .maxAge(60 * 60)
//             .sameSite("None")
//             .build();

ResponseCookie cookie = ResponseCookie.from("token", result.getToken())
        .httpOnly(true)
        .secure(true)
        .sameSite("None")
        .path("/")
        .maxAge(60 * 60)
        .build();

    return ResponseEntity.ok()
            .header(HttpHeaders.SET_COOKIE, cookie.toString())
            .body(result);
}
 

@GetMapping("/me")
public ResponseEntity<userProfileRespDTO> getCurrentUser(
        Authentication authentication) {

    userProfileRespDTO response =
            authService.getCurrentUserService(authentication.getName());

    return ResponseEntity.ok(response);
}


@PostMapping("/logout")
public ResponseEntity<?> userLogout() {

//     ResponseCookie cookie = ResponseCookie.from("token", "")
//             .httpOnly(true)
//             .secure(false)
//             .path("/")
//             .maxAge(0)
//             .sameSite("Lax")
//             .build();

//prod
ResponseCookie cookie = ResponseCookie.from("token", "")
        .httpOnly(true)
        .secure(true)
        .sameSite("None")
        .path("/")
        .maxAge(0)
        .build();

    return ResponseEntity.ok()
            .header(HttpHeaders.SET_COOKIE, cookie.toString())
            .body("Logout successfully");
}


}
