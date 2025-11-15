package com.example.test2.service;

import com.example.test2.dto.ReviewDTO;
import java.util.List;

public interface ReviewService {
    List<ReviewDTO> getAllReviews();
    ReviewDTO getReviewById(Long id);
    ReviewDTO createReview(ReviewDTO dto);
    ReviewDTO updateReview(Long id, ReviewDTO dto);
    void deleteReview(Long id);
}
