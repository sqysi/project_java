package com.example.test2.service.impl;

import com.example.test2.dto.BrandDTO;
import com.example.test2.entity.Brand;
import com.example.test2.mapper.BrandMapper;
import com.example.test2.repository.BrandRepository;
import com.example.test2.service.BrandService;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class BrandServiceImpl implements BrandService {

    private final BrandRepository repository;
    private final BrandMapper mapper;

    public BrandServiceImpl(BrandRepository repository, BrandMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    @Override
    public List<BrandDTO> getAllBrands() {
        return repository.findAll().stream().map(mapper::toDTO).collect(Collectors.toList());
    }

    @Override
    public BrandDTO getBrandById(Long id) {
        Brand entity = repository.findById(id).orElseThrow(() -> new RuntimeException("Brand not found"));
        return mapper.toDTO(entity);
    }

    @Override
    public BrandDTO createBrand(BrandDTO dto) {
        Brand entity = mapper.toEntity(dto);
        Brand saved = repository.save(entity);
        return mapper.toDTO(saved);
    }

@Override
public BrandDTO updateBrand(Long id, BrandDTO dto) {
    Brand entity = repository.findById(id)
            .orElseThrow(() -> new RuntimeException("Brand not found"));

    if (dto.getName() != null) entity.setName(dto.getName());
    if (dto.getLogoUrl() != null) entity.setLogoUrl(dto.getLogoUrl());

    Brand updated = repository.save(entity);
    return mapper.toDTO(updated);
}

    @Override
    public void deleteBrand(Long id) {
        repository.deleteById(id);
    }
}
