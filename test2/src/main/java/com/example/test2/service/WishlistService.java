package com.example.test2.service;

import com.example.test2.dto.WishlistDTO;
import java.util.List;

public interface WishlistService {
    List<WishlistDTO> getAllWishlists();
    WishlistDTO getWishlistById(Long id);
    WishlistDTO createWishlist(WishlistDTO dto);
    WishlistDTO updateWishlist(Long id, WishlistDTO dto);
    void deleteWishlist(Long id);
}
