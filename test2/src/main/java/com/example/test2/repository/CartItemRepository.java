package com.example.test2.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.test2.entity.CartItem;
import java.util.List;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {
    List<CartItem> findByCartId(Long cartId);
    void deleteByCartIdAndProductId(Long cartId, Long productId);
}
