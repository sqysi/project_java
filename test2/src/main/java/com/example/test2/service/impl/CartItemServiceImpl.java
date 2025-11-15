package com.example.test2.service.impl;

import com.example.test2.dto.CartItemDTO;
import com.example.test2.entity.Cart;
import com.example.test2.entity.CartItem;
import com.example.test2.entity.Product;
import com.example.test2.mapper.CartItemMapper;
import com.example.test2.repository.CartItemRepository;
import com.example.test2.repository.CartRepository;
import com.example.test2.repository.ProductRepository;
import com.example.test2.service.CartItemService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CartItemServiceImpl implements CartItemService {

    private final CartItemRepository cartItemRepository;
    private final CartRepository cartRepository;
    private final ProductRepository productRepository;
    private final CartItemMapper mapper;

    @Override
    public List<CartItemDTO> getAllCartItems() {
        return cartItemRepository.findAll()
                .stream()
                .map(mapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<CartItemDTO> getItemsByCart(Long cartId) {
        return cartItemRepository.findByCartId(cartId)
                .stream()
                .map(mapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public CartItemDTO getCartItemById(Long id) {
        CartItem entity = cartItemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("CartItem not found"));
        return mapper.toDTO(entity);
    }

    @Override
    public CartItemDTO addCartItem(CartItemDTO dto) {
        Cart cart = cartRepository.findById(dto.getCartId())
                .orElseThrow(() -> new RuntimeException("Cart not found"));
        Product product = productRepository.findById(dto.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));

        CartItem entity = new CartItem();
        entity.setCart(cart);
        entity.setProduct(product);
        entity.setQuantity(dto.getQuantity());

        CartItem saved = cartItemRepository.save(entity);
        return mapper.toDTO(saved);
    }

    @Override
    public CartItemDTO updateCartItem(Long id, CartItemDTO dto) {
        CartItem entity = cartItemRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("CartItem not found"));

        if (dto.getQuantity() != null)
            entity.setQuantity(dto.getQuantity());

        if (dto.getProductId() != null) {
            Product product = productRepository.findById(dto.getProductId())
                    .orElseThrow(() -> new RuntimeException("Product not found"));
            entity.setProduct(product);
        }

        CartItem updated = cartItemRepository.save(entity);
        return mapper.toDTO(updated);
    }

    @Override
    public void deleteCartItem(Long id) {
        cartItemRepository.deleteById(id);
    }
}
