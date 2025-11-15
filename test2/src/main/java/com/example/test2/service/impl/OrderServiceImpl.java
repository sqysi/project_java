package com.example.test2.service.impl;

import com.example.test2.dto.OrderDTO;
import com.example.test2.entity.Customer;
import com.example.test2.entity.Order;
import com.example.test2.entity.UserAddress;
import com.example.test2.mapper.OrderMapper;
import com.example.test2.repository.OrderRepository;
import com.example.test2.repository.UserAddressRepository;
import com.example.test2.service.OrderService;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class OrderServiceImpl implements OrderService {

    private final OrderRepository repository;
    private final OrderMapper mapper;
    private final UserAddressRepository addressRepository;

    public OrderServiceImpl(OrderRepository repository, OrderMapper mapper, UserAddressRepository addressRepository) {
        this.repository = repository;
        this.mapper = mapper;
        this.addressRepository = addressRepository;
    }

    @Override
    public List<OrderDTO> getAllOrders() {
        return repository.findAll().stream()
                .map(mapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public OrderDTO getOrderById(Long id) {
        Order entity = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));
        return mapper.toDTO(entity);
    }

    @Override
    public OrderDTO createOrder(OrderDTO dto) {
        Order entity = mapper.toEntity(dto);
        Order saved = repository.save(entity);
        return mapper.toDTO(saved);
    }

@Override
public OrderDTO updateOrder(Long id, OrderDTO dto) {
    Order entity = repository.findById(id)
            .orElseThrow(() -> new RuntimeException("Order not found"));

    if (dto.getOrderCode() != null) entity.setOrderCode(dto.getOrderCode());
    if (dto.getOrderDate() != null) entity.setOrderDate(dto.getOrderDate());
    if (dto.getTotalAmount() != null) entity.setTotalAmount(dto.getTotalAmount());
    // Không đổi customer, vì đơn hàng đã gắn với khách cố định
    // ✅ Chuyển String -> Enum nếu có
    if (dto.getStatus() != null) {
        try {
            entity.setStatus(Order.Status.valueOf(dto.getStatus().toUpperCase()));
        } catch (IllegalArgumentException e) {
            throw new RuntimeException("Invalid order status: " + dto.getStatus());
        }
    }

    // ✅ Gán address nếu có
    if (dto.getAddressId() != null) {
        UserAddress address = addressRepository.findById(dto.getAddressId())
                .orElseThrow(() -> new RuntimeException("Address not found"));
        entity.setAddress(address);
    }


    Order updated = repository.save(entity);
    return mapper.toDTO(updated);
}

    @Override
    public void deleteOrder(Long id) {
        repository.deleteById(id);
    }
}
