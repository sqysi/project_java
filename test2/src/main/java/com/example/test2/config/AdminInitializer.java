package com.example.test2.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.example.test2.entity.User;
import com.example.test2.repository.UserRepository;

@Component
public class AdminInitializer implements CommandLineRunner {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AdminInitializer(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.findByUsername("admin").isEmpty()) {
            User admin = User.builder()
                    .username("admin")
                    .password(passwordEncoder.encode("admin123"))
                    .fullname("System admin")
                    .email("admin@gmail.com")
                    .role("ADMIN")
                    .address("Head office")
                    .phoneNumber("0987654321")
                    .build();
            userRepository.save(admin);
            System.out.println("Tai khoan admin mac dinh da duoc tao: username: admin, pass: admin123");

        } else {
            System.out.println("Tai khoan admin da ton tai");

        }
    }
}
