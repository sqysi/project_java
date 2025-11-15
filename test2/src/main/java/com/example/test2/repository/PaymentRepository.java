package com.example.test2.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.example.test2.entity.Payment;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
    List<Payment> findByOrderId(Long orderId);
}