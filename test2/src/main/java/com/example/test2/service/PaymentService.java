package com.example.test2.service;

import com.example.test2.dto.PaymentDTO;
import java.util.List;

public interface PaymentService {
    List<PaymentDTO> getAllPayments();
    PaymentDTO getPaymentById(Long id);
    PaymentDTO createPayment(PaymentDTO dto);
    PaymentDTO updatePayment(Long id, PaymentDTO dto);
    void deletePayment(Long id);
}
