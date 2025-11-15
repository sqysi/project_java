package com.example.test2.mapper;

import org.mapstruct.*;
import com.example.test2.dto.ReviewDTO;
import com.example.test2.entity.Review;

@Mapper(componentModel = "spring")
public interface ReviewMapper {

    @Mapping(source = "product.id", target = "productId")
    @Mapping(source = "customer.id", target = "customerId")
    ReviewDTO toDTO(Review review);

    @InheritInverseConfiguration
    @Mapping(target = "product", ignore = true)
    @Mapping(target = "customer", ignore = true)
    Review toEntity(ReviewDTO dto);
}
