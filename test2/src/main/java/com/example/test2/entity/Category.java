package com.example.test2.entity;

import jakarta.persistence.*;
import lombok.*;


@Entity
@Table(name = "categories")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Category {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String slug;
    private String imageUrl;

    private String description;

    @ManyToOne
    @JoinColumn(name = "parent_id")
    private Category parent; // Cho phép phân cấp danh mục
}