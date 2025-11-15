package com.example.test2.mapper;

import org.mapstruct.*;
import com.example.test2.dto.OrderDTO;
import com.example.test2.entity.Order;

@Mapper(componentModel = "spring")
public interface OrderMapper {

    @Mapping(source = "customer.id", target = "customerId")
    @Mapping(source = "address.id", target = "addressId")
    @Mapping(source = "status", target = "status")
    OrderDTO toDTO(Order order);

    @InheritInverseConfiguration
    @Mapping(target = "customer", ignore = true)
    @Mapping(target = "address", ignore = true)
    Order toEntity(OrderDTO dto);
}
