package com.example.test2.dto;

import lombok.*;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserDTO {
    private Long id;
    private String username;
    private String fullname;
    private String email;
    private String role;
    private String address;
    private String phoneNumber;
    private String status;
    private String avatar;
    private LocalDate dateOfBirth;
    private LocalDate createdAt;
}
