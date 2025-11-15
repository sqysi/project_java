package com.example.test2.mapper;

import com.example.test2.dto.RegisterRequest;
import com.example.test2.entity.User;

public class UserMapper {
    public static User toEntity(RegisterRequest dto) {
        User user = new User();
        user.setUsername(dto.getUsername());
        user.setEmail(dto.getEmail());
        user.setPassword(dto.getPassword());
        user.setAddress(dto.getAddress());
        user.setPhoneNumber(dto.getPhoneNumber());
        user.setRole("USER");
        return user;

    }

}
