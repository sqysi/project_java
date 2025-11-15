package com.example.test2.service;

import com.example.test2.dto.BrandDTO;
import java.util.List;

public interface BrandService {
    List<BrandDTO> getAllBrands();
    BrandDTO getBrandById(Long id);
    BrandDTO createBrand(BrandDTO dto);
    BrandDTO updateBrand(Long id, BrandDTO dto);
    void deleteBrand(Long id);
}
