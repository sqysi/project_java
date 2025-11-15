package com.example.test2.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.example.test2.entity.Order;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByCustomerId(Long customerId);
}