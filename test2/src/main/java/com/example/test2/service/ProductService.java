package com.example.test2.service;

import com.example.test2.dto.ProductDTO;
import java.util.List;

import org.springframework.web.multipart.MultipartFile;

public interface ProductService {
    List<ProductDTO> getAllProducts();
    ProductDTO getProductById(Long id);
    ProductDTO createProduct(ProductDTO productDTO);
    ProductDTO updateProduct(Long id, ProductDTO productDTO);
    void deleteProduct(Long id);
    String uploadImage(Long id, MultipartFile file);

}
