package com.example.test2.service.impl;

import com.example.test2.dto.WishlistDTO;
import com.example.test2.entity.Customer;
import com.example.test2.entity.Product;
import com.example.test2.entity.Wishlist;
import com.example.test2.mapper.WishlistMapper;
import com.example.test2.repository.CustomerRepository;
import com.example.test2.repository.ProductRepository;
import com.example.test2.repository.WishlistRepository;
import com.example.test2.service.WishlistService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class WishlistServiceImpl implements WishlistService {

    private final WishlistRepository repository;
    private final CustomerRepository customerRepository;
    private final ProductRepository productRepository;
    private final WishlistMapper mapper;

    public WishlistServiceImpl(
            WishlistRepository repository,
            CustomerRepository customerRepository,
            ProductRepository productRepository,
            WishlistMapper mapper
    ) {
        this.repository = repository;
        this.customerRepository = customerRepository;
        this.productRepository = productRepository;
        this.mapper = mapper;
    }

    @Override
    public List<WishlistDTO> getAllWishlists() {
        return repository.findAll().stream()
                .map(mapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public WishlistDTO getWishlistById(Long id) {
        Wishlist entity = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Wishlist not found"));
        return mapper.toDTO(entity);
    }

    @Override
    public WishlistDTO createWishlist(WishlistDTO dto) {
        Wishlist entity = mapper.toEntity(dto);

        // Gán customer và product từ ID trong DTO
        Customer customer = customerRepository.findById(dto.getCustomerId())
                .orElseThrow(() -> new RuntimeException("Customer not found"));
        Product product = productRepository.findById(dto.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));

        entity.setCustomer(customer);
        entity.setProduct(product);

        Wishlist saved = repository.save(entity);
        return mapper.toDTO(saved);
    }

    @Override
    public WishlistDTO updateWishlist(Long id, WishlistDTO dto) {
        Wishlist entity = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Wishlist not found"));

        Customer customer = customerRepository.findById(dto.getCustomerId())
                .orElseThrow(() -> new RuntimeException("Customer not found"));
        Product product = productRepository.findById(dto.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));

        entity.setCustomer(customer);
        entity.setProduct(product);

        Wishlist updated = repository.save(entity);
        return mapper.toDTO(updated);
    }

    @Override
    public void deleteWishlist(Long id) {
        repository.deleteById(id);
    }
}
