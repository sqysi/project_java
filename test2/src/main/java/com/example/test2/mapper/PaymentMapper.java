package com.example.test2.mapper;

import org.mapstruct.*;
import com.example.test2.dto.PaymentDTO;
import com.example.test2.entity.Payment;

@Mapper(componentModel = "spring")
public interface PaymentMapper {
    @Mapping(source = "order.id", target = "orderId")
    @Mapping(source = "status", target = "status")
    PaymentDTO toDTO(Payment payment);

    @InheritInverseConfiguration
    @Mapping(target = "order", ignore = true)
    Payment toEntity(PaymentDTO dto);
}
