package com.example.test2.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CartItemDTO {
    private Long id;
    private Integer quantity;
    private Long cartId;
    private Long productId;
    private String productName;
    private Double productPrice;
    private String productImage;
}
