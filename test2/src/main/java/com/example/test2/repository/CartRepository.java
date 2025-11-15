package com.example.test2.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.test2.entity.Cart;

public interface CartRepository extends JpaRepository<Cart, Long> {
    Cart findByCustomerId(Long customerId);
}
