package com.example.test2.controller;

import com.example.test2.dto.ProductDTO;
import com.example.test2.service.ProductService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.net.URI;
import java.util.List;

@CrossOrigin(origins = "http://localhost:5173") // Cho phép React truy cập
@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService service;

    public ProductController(ProductService service) {
        this.service = service;
    }

    // Lấy tất cả sản phẩm
    @GetMapping
    public List<ProductDTO> getAllProducts() {
        return service.getAllProducts();
    }

    // Lấy sản phẩm theo ID
    @GetMapping("/{id}")
    public ProductDTO getProductById(@PathVariable Long id) {
        return service.getProductById(id);
    }

    // Tạo mới sản phẩm
    @PostMapping
    public ResponseEntity<ProductDTO> createProduct(@RequestBody ProductDTO productDTO) {
        ProductDTO created = service.createProduct(productDTO);
        return ResponseEntity.created(URI.create("/api/products/" + created.getId())).body(created);
    }

    // Cập nhật sản phẩm theo ID
    @PutMapping("/{id}")
    public ProductDTO updateProduct(@PathVariable Long id, @RequestBody ProductDTO productDTO) {
        return service.updateProduct(id, productDTO);
    }

    // Xóa sản phẩm theo ID
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        service.deleteProduct(id);
        return ResponseEntity.noContent().build();
    }
    // 📸 Upload ảnh sản phẩm
@PostMapping("/{id}/image")
public ResponseEntity<String> uploadImage(@PathVariable Long id, @RequestParam("file") MultipartFile file) {
    try {
        String imageUrl = service.uploadImage(id, file);
        return ResponseEntity.ok(imageUrl);
    } catch (Exception e) {
        return ResponseEntity.badRequest().body("Upload failed: " + e.getMessage());
    }
}

}
