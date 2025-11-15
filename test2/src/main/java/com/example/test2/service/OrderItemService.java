package com.example.test2.service;

import com.example.test2.dto.OrderItemDTO;
import java.util.List;

public interface OrderItemService {
    List<OrderItemDTO> getAllOrderItems();
    OrderItemDTO getOrderItemById(Long id);
    OrderItemDTO createOrderItem(OrderItemDTO dto);
    OrderItemDTO updateOrderItem(Long id, OrderItemDTO dto);
    void deleteOrderItem(Long id);
}
