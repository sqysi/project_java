package com.example.test2.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "payments")
public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String method; // COD, CREDIT_CARD, MOMO, VNPay, etc.

    private Double amount;

    @Enumerated(EnumType.STRING)
    private Status status;

    public enum Status {
        PENDING, SUCCESS, FAILED
    }

    @OneToOne
    @JoinColumn(name = "order_id")
    private Order order;
}
