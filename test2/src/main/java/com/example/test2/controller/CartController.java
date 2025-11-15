package com.example.test2.controller;

import com.example.test2.dto.*;
import com.example.test2.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173") // Cho phép React truy cập

public class CartController {

    private final CartService cartService;

    @GetMapping("/{customerId}")
    public List<CartItemDTO> getCartItems(@PathVariable Long customerId) {
        return cartService.getItems(customerId);
    }

    @PostMapping("/{customerId}/add")
    public CartItemDTO addItem(@PathVariable Long customerId, @RequestBody CartItemDTO dto) {
        return cartService.addItemToCart(customerId, dto);
    }

    @DeleteMapping("/{customerId}/remove/{productId}")
    public void removeItem(@PathVariable Long customerId, @PathVariable Long productId) {
        cartService.removeItem(customerId, productId);
    }

    @DeleteMapping("/{customerId}/clear")
    public void clearCart(@PathVariable Long customerId) {
        cartService.clearCart(customerId);
    }
}
