package com.example.test2.service;

import com.example.test2.dto.CartDTO;
import com.example.test2.dto.CartItemDTO;
import java.util.List;

public interface CartService {
    CartDTO getCartByCustomer(Long customerId);
    CartDTO createCart(Long customerId);
    CartItemDTO addItemToCart(Long customerId, CartItemDTO dto);
    List<CartItemDTO> getItems(Long customerId);
    void removeItem(Long customerId, Long productId);
    void clearCart(Long customerId);
}
