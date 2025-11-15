package com.example.test2.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RegisterRequest {
    @NotBlank(message = "Username không được để trống") 
    private String username;
    private String fullname;
    @NotBlank(message = "Username không được để trống") 

    private String password;
    private String email;
    private String address;
    private String phoneNumber;

}
