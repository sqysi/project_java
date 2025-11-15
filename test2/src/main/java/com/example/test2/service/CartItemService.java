package com.example.test2.service;

import com.example.test2.dto.CartItemDTO;
import java.util.List;

public interface CartItemService {
    List<CartItemDTO> getAllCartItems();
    List<CartItemDTO> getItemsByCart(Long cartId);
    CartItemDTO getCartItemById(Long id);
    CartItemDTO addCartItem(CartItemDTO dto);
    CartItemDTO updateCartItem(Long id, CartItemDTO dto);
    void deleteCartItem(Long id);
}
