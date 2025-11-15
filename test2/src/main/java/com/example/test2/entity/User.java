package com.example.test2.entity;

import java.time.LocalDate;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Entity
@Table(name = "users")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor

public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Username không được để trống") 
    @Column(nullable = false, unique = true)
    private String username;
    private String fullname;
    private String email;
    @NotBlank(message = "Password không được để trống") 
    @Column(nullable = false)
    private String password;
    private String role;
    private String address;
    private String phoneNumber;

    private String status;
    private String avatar;
    private LocalDate dateOfBirth;
    private LocalDate createdAt;
    private LocalDate updatedAt;

}
