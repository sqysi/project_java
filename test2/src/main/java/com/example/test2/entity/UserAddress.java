    package com.example.test2.entity;
    import jakarta.persistence.*;
    import lombok.*;

    @Entity
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Table(name = "user_addresses")
    public class UserAddress {

        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long id;

        private String recipientName;

        private String phone;

        private String addressLine;

        private String ward;

        private String district;

        private String province;

        private Boolean isDefault = false;

        @ManyToOne
        @JoinColumn(name = "customer_id")
        private Customer customer;
    }
