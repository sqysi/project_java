package com.example.test2.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class WishlistDTO {
    private Long id;
    private Long customerId;
    private String customerName;

    private Long productId;
    private String productName;

}
