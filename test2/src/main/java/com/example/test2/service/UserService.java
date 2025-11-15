package com.example.test2.service;

import java.util.List;

import com.example.test2.dto.LoginRequest;
import com.example.test2.dto.LoginResponse;
import com.example.test2.dto.RegisterRequest;
import com.example.test2.entity.User;

public interface UserService {
    List<User> getAllUsers();
    LoginResponse login(LoginRequest request);
    User getUserById(Long id);

    User createUser(User user);

    User updateUser(Long id, User user);

    void deleteUser(Long id);

    String register(RegisterRequest request);

}
