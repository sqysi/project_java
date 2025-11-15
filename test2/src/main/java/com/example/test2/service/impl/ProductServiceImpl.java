package com.example.test2.service.impl;

import com.example.test2.dto.ProductDTO;
import com.example.test2.entity.Brand;
import com.example.test2.entity.Category;
import com.example.test2.entity.Product;
import com.example.test2.mapper.ProductMapper;
import com.example.test2.repository.BrandRepository;
import com.example.test2.repository.CategoryRepository;
import com.example.test2.repository.ProductRepository;
import com.example.test2.service.ProductService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final ProductMapper productMapper;
    private CategoryRepository categoryRepository;

    private BrandRepository brandRepository;

    public ProductServiceImpl(ProductRepository productRepository,
            ProductMapper productMapper,
            CategoryRepository categoryRepository,
            BrandRepository brandRepository) {
        this.productRepository = productRepository;
        this.productMapper = productMapper;
        this.categoryRepository = categoryRepository;
        this.brandRepository = brandRepository;
    }

    @Override
    public List<ProductDTO> getAllProducts() {
        return productRepository.findAll()
                .stream()
                .map(productMapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public ProductDTO getProductById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
        return productMapper.toDTO(product);
    }

@Override
public ProductDTO createProduct(ProductDTO dto) {
    Product product = productMapper.toEntity(dto);

    // Gán lại category và brand nếu có
    if (dto.getCategoryId() != null) {
        Category cat = categoryRepository.findById(dto.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found"));
        product.setCategory(cat);
    }

    if (dto.getBrandId() != null) {
        Brand br = brandRepository.findById(dto.getBrandId())
                .orElseThrow(() -> new RuntimeException("Brand not found"));
        product.setBrand(br);
    }

    Product saved = productRepository.save(product);
    return productMapper.toDTO(saved);
}

@Override
public ProductDTO updateProduct(Long id, ProductDTO dto) {
    Product existing = productRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Product not found"));

    // Cập nhật các trường cho entity hiện có
    existing.setName(dto.getName());
    existing.setSlug(dto.getSlug());
    existing.setDescription(dto.getDescription());
    existing.setPrice(dto.getPrice());
    existing.setStock(dto.getStock());
    existing.setImageUrl(dto.getImageUrl());
    existing.setActive(dto.getActive());

    // Gán lại category nếu có
    if (dto.getCategoryId() != null) {
        Category cat = categoryRepository.findById(dto.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found"));
        existing.setCategory(cat);
    }

    // Gán lại brand nếu có
    if (dto.getBrandId() != null) {
        Brand br = brandRepository.findById(dto.getBrandId())
                .orElseThrow(() -> new RuntimeException("Brand not found"));
        existing.setBrand(br);
    }

    Product saved = productRepository.save(existing);
    return productMapper.toDTO(saved);
}

    @Override
    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }

    @Override
    public String uploadImage(Long id, MultipartFile file) {
        try {
            Product product = productRepository.findById(id)
                    .orElseThrow(() -> new RuntimeException("Không tìm thấy sản phẩm"));

            // 📂 Tạo thư mục nếu chưa có
            String uploadDir = "uploads/products/";
            File dir = new File(uploadDir);
            if (!dir.exists())
                dir.mkdirs();

            // 📸 Lưu file
            String filename = UUID.randomUUID() + "_" + file.getOriginalFilename();
            Path path = Paths.get(uploadDir + filename);
            Files.copy(file.getInputStream(), path, StandardCopyOption.REPLACE_EXISTING);

            // 🔗 Tạo URL trả về (dạng localhost:8080/uploads/products/...)
            String imageUrl = "http://localhost:8080/uploads/products/" + filename;
            product.setImageUrl(imageUrl);
            productRepository.save(product);

            return imageUrl;
        } catch (Exception e) {
            throw new RuntimeException("Lỗi upload ảnh: " + e.getMessage());
        }
    }

}
