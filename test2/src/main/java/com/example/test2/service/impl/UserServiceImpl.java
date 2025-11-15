package com.example.test2.service.impl;

import java.util.List;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.test2.config.JwtService;
import com.example.test2.dto.LoginRequest;
import com.example.test2.dto.LoginResponse;
import com.example.test2.dto.RegisterRequest;
import com.example.test2.entity.User;
import com.example.test2.exception.ResourceNotFoundException;
import com.example.test2.repository.UserRepository;
import com.example.test2.service.UserService;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authManager;

    public UserServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService,
            AuthenticationManager authManager) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.authManager = authManager;
    }

    @Override
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @Override
    public User getUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
    }

    @Override
    public User createUser(User user) {
        // Nếu password tồn tại thì mã hóa trước khi lưu
        if (user.getPassword() != null && !user.getPassword().trim().isEmpty()) {
            user.setPassword(passwordEncoder.encode(user.getPassword()));
        }

        return userRepository.save(user);
    }

    @Override
    public User updateUser(Long id, User user) {
        User existing = getUserById(id);

        existing.setUsername(user.getUsername());
        existing.setFullname(user.getFullname());
        existing.setEmail(user.getEmail());
        existing.setAddress(user.getAddress());
        existing.setPhoneNumber(user.getPhoneNumber());
        existing.setRole(user.getRole());
        existing.setStatus(user.getStatus());
        existing.setAvatar(user.getAvatar());
        existing.setDateOfBirth(user.getDateOfBirth());

        // Nếu password mới được gửi từ frontend → mã hóa lại
        if (user.getPassword() != null && !user.getPassword().trim().isEmpty()) {
            existing.setPassword(passwordEncoder.encode(user.getPassword()));
        }

        return userRepository.save(existing);
    }

    @Override
    public void deleteUser(Long id) {
        User existing = getUserById(id);
        userRepository.delete(existing);
    }

    @Override
    public String register(RegisterRequest request) {
        if (request.getUsername() == null || request.getUsername().trim().isEmpty()) {
            throw new RuntimeException("Username khong duoc de trong");
        }
        if (request.getPassword() == null || request.getPassword().trim().isEmpty()) {
            throw new RuntimeException("Password khong duoc de trong");
        }

        // TODO: thêm xử lý đăng ký user
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username da ton tai");
        }
        User user = User.builder()
                .username(request.getUsername())
                .password(passwordEncoder.encode(request.getPassword()))
                .fullname(request.getFullname())
                .email(request.getEmail())
                .address(request.getAddress())
                .phoneNumber(request.getPhoneNumber())
                .role("USER")
                .build();
        userRepository.save(user);
        // return jwtService.generateToken(request.getUsername());
        return "Dang ky thanh cong";
    }

    @Override
    public LoginResponse login(LoginRequest request) {
        // Xác thực user
        authManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword()));

        // Lấy thông tin user từ DB
        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Sinh token
        String token = jwtService.generateToken(user.getUsername());

        // Trả về body JSON cho frontend
        return new LoginResponse(user.getUsername(), user.getRole(), token);
    }
}