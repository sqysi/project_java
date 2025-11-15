package com.example.test2.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.test2.entity.Brand;

public interface BrandRepository extends JpaRepository<Brand, Long> {
}