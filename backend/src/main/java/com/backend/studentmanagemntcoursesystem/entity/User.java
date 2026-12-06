package com.backend.studentmanagemntcoursesystem.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;

@Entity
@Getter 
@Setter 
@NoArgsConstructor 
 @Table (name="users")
public class User {
  
@Id 
@GeneratedValue(strategy = GenerationType.IDENTITY)  
private Long id;        
private String name;
private String email;
private String password;
public enum Role{USER,ADMIN};
@Enumerated(EnumType.STRING) 
private Role role=Role.USER;
private LocalDateTime createdAt;

@PrePersist
public void onCreate() {
    this.createdAt = LocalDateTime.now();
}
}
