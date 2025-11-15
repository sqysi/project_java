package com.example.test2.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.example.test2.entity.Wishlist;

public interface WishlistRepository extends JpaRepository<Wishlist, Long> {
    List<Wishlist> findByCustomerId(Long customerId);
}