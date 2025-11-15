package com.example.test2.controller;

import com.example.test2.dto.WishlistDTO;
import com.example.test2.service.WishlistService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.net.URI;
import java.util.List;

@CrossOrigin(origins = "http://localhost:5173") // Cho phép React truy cập
@RestController
@RequestMapping("/api/wishlists")
public class WishlistController {

    private final WishlistService service;

    public WishlistController(WishlistService service) {
        this.service = service;
    }

    @GetMapping
    public List<WishlistDTO> getAllWishlists() {
        return service.getAllWishlists();
    }

    @GetMapping("/{id}")
    public WishlistDTO getWishlistById(@PathVariable Long id) {
        return service.getWishlistById(id);
    }

    @PostMapping
    public ResponseEntity<WishlistDTO> createWishlist(@RequestBody WishlistDTO dto) {
        WishlistDTO created = service.createWishlist(dto);
        return ResponseEntity.created(URI.create("/api/wishlists/" + created.getId())).body(created);
    }

    @PutMapping("/{id}")
    public WishlistDTO updateWishlist(@PathVariable Long id, @RequestBody WishlistDTO dto) {
        return service.updateWishlist(id, dto);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteWishlist(@PathVariable Long id) {
        service.deleteWishlist(id);
        return ResponseEntity.noContent().build();
    }
}
