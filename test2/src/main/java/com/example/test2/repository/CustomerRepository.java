package com.example.test2.repository;

import com.example.test2.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CustomerRepository extends JpaRepository<Customer, Long> {

    // Tìm customer theo username
    Optional<Customer> findByUsername(String username);
}
