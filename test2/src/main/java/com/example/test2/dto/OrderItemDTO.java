package com.example.test2.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderItemDTO {
    private Long id;
    private Integer quantity;
    private Double price;
    private Long productId;
    private String productName;
    private Long orderId;
}
