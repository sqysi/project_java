package com.example.test2.service.impl;

import com.example.test2.dto.CategoryDTO;
import com.example.test2.entity.Category;
import com.example.test2.mapper.CategoryMapper;
import com.example.test2.repository.CategoryRepository;
import com.example.test2.service.CategoryService;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository repository;
    private final CategoryMapper mapper;

    public CategoryServiceImpl(CategoryRepository repository, CategoryMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    @Override
    public List<CategoryDTO> getAllCategories() {
        return repository.findAll().stream().map(mapper::toDTO).collect(Collectors.toList());
    }

    @Override
    public CategoryDTO getCategoryById(Long id) {
        Category entity = repository.findById(id).orElseThrow(() -> new RuntimeException("Category not found"));
        return mapper.toDTO(entity);
    }

    @Override
    public CategoryDTO createCategory(CategoryDTO dto) {
        Category entity = mapper.toEntity(dto);
        Category saved = repository.save(entity);
        return mapper.toDTO(saved);
    }

@Override
public CategoryDTO updateCategory(Long id, CategoryDTO dto) {
    Category entity = repository.findById(id)
            .orElseThrow(() -> new RuntimeException("Category not found"));

    if (dto.getName() != null) entity.setName(dto.getName());
    if (dto.getSlug() != null) entity.setSlug(dto.getSlug());
    if (dto.getImageUrl() != null) entity.setImageUrl(dto.getImageUrl());
    if (dto.getDescription() != null) entity.setDescription(dto.getDescription());

    Category updated = repository.save(entity);
    return mapper.toDTO(updated);
}

    @Override
    public void deleteCategory(Long id) {
        repository.deleteById(id);
    }
}
