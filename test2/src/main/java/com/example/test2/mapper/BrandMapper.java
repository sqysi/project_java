package com.example.test2.mapper;

import org.mapstruct.Mapper;
import com.example.test2.dto.BrandDTO;
import com.example.test2.entity.Brand;

@Mapper(componentModel = "spring")
public interface BrandMapper {
    BrandDTO toDTO(Brand brand);
    Brand toEntity(BrandDTO dto);
}
