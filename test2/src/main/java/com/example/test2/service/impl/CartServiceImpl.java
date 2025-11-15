package com.example.test2.service.impl;

import com.example.test2.dto.*;
import com.example.test2.entity.*;
import com.example.test2.mapper.*;
import com.example.test2.repository.*;
import com.example.test2.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CartServiceImpl implements CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final CustomerRepository customerRepository;
    private final ProductRepository productRepository;
    private final CartMapper cartMapper;
    private final CartItemMapper cartItemMapper;

@Override
public CartDTO getCartByCustomer(Long customerId) {
    Cart cart = cartRepository.findByCustomerId(customerId);
    if (cart == null) {
        // Tạo mới cart nếu chưa có
        cart = cartMapper.toEntity(createCart(customerId)); // ✅ chuyển DTO sang Entity đúng cách
    }
    return cartMapper.toDTO(cart);
}

    @Override
    public CartDTO createCart(Long customerId) {
        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new RuntimeException("Customer not found"));
        Cart cart = new Cart();
        cart.setCustomer(customer);
        return cartMapper.toDTO(cartRepository.save(cart));
    }

    @Override
    public CartItemDTO addItemToCart(Long customerId, CartItemDTO dto) {
        Cart cart = cartRepository.findByCustomerId(customerId);
        if (cart == null) {
            cart = cartRepository.save(new Cart(null, customerRepository.findById(customerId).get()));
        }

        Product product = productRepository.findById(dto.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));

        CartItem item = new CartItem();
        item.setCart(cart);
        item.setProduct(product);
        item.setQuantity(dto.getQuantity());
        cartItemRepository.save(item);

        return cartItemMapper.toDTO(item);
    }

    @Override
    public List<CartItemDTO> getItems(Long customerId) {
        Cart cart = cartRepository.findByCustomerId(customerId);
        if (cart == null) return List.of();
        return cartItemRepository.findByCartId(cart.getId())
                .stream().map(cartItemMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public void removeItem(Long customerId, Long productId) {
        Cart cart = cartRepository.findByCustomerId(customerId);
        if (cart != null) {
            cartItemRepository.deleteByCartIdAndProductId(cart.getId(), productId);
        }
    }

    @Override
    public void clearCart(Long customerId) {
        Cart cart = cartRepository.findByCustomerId(customerId);
        if (cart != null) {
            List<CartItem> items = cartItemRepository.findByCartId(cart.getId());
            cartItemRepository.deleteAll(items);
        }
    }
}
