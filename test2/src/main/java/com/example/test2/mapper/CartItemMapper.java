package com.example.test2.mapper;

import org.mapstruct.*;
import com.example.test2.dto.CartItemDTO;
import com.example.test2.entity.CartItem;

@Mapper(componentModel = "spring")
public interface CartItemMapper {
    @Mapping(target = "cartId", source = "cart.id")
    @Mapping(target = "productId", source = "product.id")
    @Mapping(target = "productName", source = "product.name")
    @Mapping(target = "productPrice", source = "product.price")
    @Mapping(target = "productImage", source = "product.imageUrl")
    CartItemDTO toDTO(CartItem item);

    @Mapping(target = "cart.id", source = "cartId")
    @Mapping(target = "product.id", source = "productId")
    CartItem toEntity(CartItemDTO dto);
}
