package com.example.test2.mapper;

import org.mapstruct.*;
import com.example.test2.dto.ProductDTO;
import com.example.test2.entity.Product;
import com.example.test2.entity.Category;
import com.example.test2.entity.Brand;

@Mapper(componentModel = "spring")
public interface ProductMapper {
    @Mapping(source = "category.name", target = "categoryName")
    @Mapping(source = "brand.name", target = "brandName")
    ProductDTO toDTO(Product product);

    @InheritInverseConfiguration
    @Mapping(target = "category", expression = "java(toCategory(dto.getCategoryId()))")
    @Mapping(target = "brand", expression = "java(toBrand(dto.getBrandId()))")
    Product toEntity(ProductDTO dto);

    default Category toCategory(Long id) {
        if (id == null) return null;
        Category c = new Category();
        c.setId(id);
        return c;
    }

    default Brand toBrand(Long id) {
        if (id == null) return null;
        Brand b = new Brand();
        b.setId(id);
        return b;
    }
}
