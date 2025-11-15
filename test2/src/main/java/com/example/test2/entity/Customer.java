package com.example.test2.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "customers")
public class Customer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String username; // PHẢI có field này

    private String fullName;

    private String email;

    private String phone;

    private String password;

    private Boolean active = true;

    private String avatarUrl;
}
