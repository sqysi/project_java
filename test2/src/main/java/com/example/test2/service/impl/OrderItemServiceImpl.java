package com.example.test2.service.impl;

import com.example.test2.dto.OrderItemDTO;
import com.example.test2.entity.OrderItem;
import com.example.test2.entity.Product;
import com.example.test2.mapper.OrderItemMapper;
import com.example.test2.repository.OrderItemRepository;
import com.example.test2.repository.ProductRepository;
import com.example.test2.service.OrderItemService;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class OrderItemServiceImpl implements OrderItemService {

    private final OrderItemRepository repository;
    private final OrderItemMapper mapper;
    private final ProductRepository productRepository;

    public OrderItemServiceImpl(OrderItemRepository repository, OrderItemMapper mapper, ProductRepository productRepository) {
        this.repository = repository;
        this.mapper = mapper;
        this.productRepository = productRepository;
    }

    @Override
    public List<OrderItemDTO> getAllOrderItems() {
        return repository.findAll().stream()
                .map(mapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public OrderItemDTO getOrderItemById(Long id) {
        OrderItem entity = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order item not found"));
        return mapper.toDTO(entity);
    }

    @Override
    public OrderItemDTO createOrderItem(OrderItemDTO dto) {
        OrderItem entity = mapper.toEntity(dto);
        OrderItem saved = repository.save(entity);
        return mapper.toDTO(saved);
    }

    @Override
    public OrderItemDTO updateOrderItem(Long id, OrderItemDTO dto) {
        OrderItem entity = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("OrderItem not found"));

        if (dto.getQuantity() != null)
            entity.setQuantity(dto.getQuantity());
        if (dto.getPrice() != null)
            entity.setPrice(dto.getPrice());
        if (dto.getProductId() != null) {
            Product product = productRepository.findById(dto.getProductId())
                    .orElseThrow(() -> new RuntimeException("Product not found"));
            entity.setProduct(product);
        }
        // Không đổi order vì nó đã cố định
        OrderItem updated = repository.save(entity);
        return mapper.toDTO(updated);
    }

    @Override
    public void deleteOrderItem(Long id) {
        repository.deleteById(id);
    }
}
