package com.example.test2.mapper;

import org.mapstruct.*;
import com.example.test2.dto.CategoryDTO;
import com.example.test2.entity.Category;

@Mapper(componentModel = "spring")
public interface CategoryMapper {

    @Mapping(source = "parent.id", target = "parentId")
    @Mapping(source = "parent.name", target = "parentName")
    CategoryDTO toDTO(Category category);

    @InheritInverseConfiguration
    @Mapping(target = "parent", ignore = true)
    Category toEntity(CategoryDTO dto);
}
