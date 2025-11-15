package com.example.test2.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.test2.entity.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByCategoryId(Long categoryId);

    List<Product> findByBrandId(Long brandId);

}