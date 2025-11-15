package com.example.test2.mapper;

import org.mapstruct.*;
import com.example.test2.dto.CartDTO;
import com.example.test2.entity.Cart;

@Mapper(componentModel = "spring")
public interface CartMapper {
    CartDTO toDTO(Cart cart);
    Cart toEntity(CartDTO dto);
}
