package com.example.test2.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserAddressDTO {
    private Long id;
    private String recipientName;
    private String phone;
    private String addressLine;
    private String ward;
    private String district;
    private String province;
    private Boolean isDefault;
    private Long customerId;
}
