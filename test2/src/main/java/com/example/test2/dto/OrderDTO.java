package com.example.test2.dto;

import lombok.*;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderDTO {
    private Long id;
    private String orderCode;
    private LocalDateTime orderDate;
    private Double totalAmount;
    private String status;
    private Long customerId;
    private Long addressId;
}
