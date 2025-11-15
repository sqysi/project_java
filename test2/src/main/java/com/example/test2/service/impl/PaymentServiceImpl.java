package com.example.test2.service.impl;

import com.example.test2.dto.PaymentDTO;
import com.example.test2.entity.Order;
import com.example.test2.entity.Payment;
import com.example.test2.mapper.PaymentMapper;
import com.example.test2.repository.PaymentRepository;
import com.example.test2.service.PaymentService;

import org.springframework.security.access.method.P;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class PaymentServiceImpl implements PaymentService {

    private final PaymentRepository repository;
    private final PaymentMapper mapper;

    public PaymentServiceImpl(PaymentRepository repository, PaymentMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    @Override
    public List<PaymentDTO> getAllPayments() {
        return repository.findAll().stream()
                .map(mapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public PaymentDTO getPaymentById(Long id) {
        Payment entity = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Payment not found"));
        return mapper.toDTO(entity);
    }

    @Override
    public PaymentDTO createPayment(PaymentDTO dto) {
        Payment entity = mapper.toEntity(dto);
        Payment saved = repository.save(entity);
        return mapper.toDTO(saved);
    }

@Override
public PaymentDTO updatePayment(Long id, PaymentDTO dto) {
    Payment entity = repository.findById(id)
            .orElseThrow(() -> new RuntimeException("Payment not found"));

    if (dto.getMethod() != null) entity.setMethod(dto.getMethod());
    if (dto.getAmount() != null) entity.setAmount(dto.getAmount());
    if (dto.getStatus() != null) {
        try {
            entity.setStatus(Payment.Status.valueOf(dto.getStatus().toUpperCase()));
        } catch (IllegalArgumentException e) {
            throw new RuntimeException("Invalid payment status: " + dto.getStatus());
        }
    }
    // Không đổi order

    Payment updated = repository.save(entity);
    return mapper.toDTO(updated);
}

    @Override
    public void deletePayment(Long id) {
        repository.deleteById(id);
    }
}
