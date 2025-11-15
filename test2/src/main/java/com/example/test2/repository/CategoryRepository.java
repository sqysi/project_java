package com.example.test2.repository;


import org.springframework.data.jpa.repository.JpaRepository;

import com.example.test2.entity.Category;

public interface CategoryRepository extends JpaRepository<Category, Long> {
    
}