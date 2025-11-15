package com.example.test2.mapper;

import org.mapstruct.*;
import com.example.test2.dto.WishlistDTO;
import com.example.test2.entity.Wishlist;

@Mapper(componentModel = "spring")
public interface WishlistMapper {
    @Mapping(source = "customer.id", target = "customerId")
        @Mapping(source = "customer.fullName", target = "customerName") // ✅ map thêm tên khách hàng

    @Mapping(source = "product.id", target = "productId")
        @Mapping(source = "product.name", target = "productName")   // ✅ map thêm tên sản phẩm

    WishlistDTO toDTO(Wishlist wishlist);

    @InheritInverseConfiguration
    @Mapping(target = "customer", ignore = true)
    @Mapping(target = "product", ignore = true)
    Wishlist toEntity(WishlistDTO dto);
}
