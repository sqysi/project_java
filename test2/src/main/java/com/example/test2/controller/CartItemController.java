package com.example.test2.controller;

import com.example.test2.dto.CartItemDTO;
import com.example.test2.service.CartItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "http://localhost:5173") // Cho phép React truy cập
@RestController
@RequestMapping("/api/cart-items")
@RequiredArgsConstructor
public class CartItemController {

    private final CartItemService cartItemService;

    @GetMapping
    public List<CartItemDTO> getAllCartItems() {
        return cartItemService.getAllCartItems();
    }

    @GetMapping("/cart/{cartId}")
    public List<CartItemDTO> getItemsByCart(@PathVariable Long cartId) {
        return cartItemService.getItemsByCart(cartId);
    }

    @GetMapping("/{id}")
    public CartItemDTO getCartItemById(@PathVariable Long id) {
        return cartItemService.getCartItemById(id);
    }

    @PostMapping
    public CartItemDTO addCartItem(@RequestBody CartItemDTO dto) {
        return cartItemService.addCartItem(dto);
    }

    @PutMapping("/{id}")
    public CartItemDTO updateCartItem(@PathVariable Long id, @RequestBody CartItemDTO dto) {
        return cartItemService.updateCartItem(id, dto);
    }

    @DeleteMapping("/{id}")
    public void deleteCartItem(@PathVariable Long id) {
        cartItemService.deleteCartItem(id);
    }
}
