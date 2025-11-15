package com.example.test2.service.impl;

import com.example.test2.dto.ReviewDTO;
import com.example.test2.entity.Review;
import com.example.test2.mapper.ReviewMapper;
import com.example.test2.repository.ReviewRepository;
import com.example.test2.service.ReviewService;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ReviewServiceImpl implements ReviewService {

    private final ReviewRepository repository;
    private final ReviewMapper mapper;

    public ReviewServiceImpl(ReviewRepository repository, ReviewMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    @Override
    public List<ReviewDTO> getAllReviews() {
        return repository.findAll().stream()
                .map(mapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public ReviewDTO getReviewById(Long id) {
        Review entity = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Review not found"));
        return mapper.toDTO(entity);
    }

    @Override
    public ReviewDTO createReview(ReviewDTO dto) {
        Review entity = mapper.toEntity(dto);
        Review saved = repository.save(entity);
        return mapper.toDTO(saved);
    }

@Override
public ReviewDTO updateReview(Long id, ReviewDTO dto) {
    Review entity = repository.findById(id)
            .orElseThrow(() -> new RuntimeException("Review not found"));

    if (dto.getRating() != null) entity.setRating(dto.getRating());
    if (dto.getComment() != null) entity.setComment(dto.getComment());
    // Không đổi customer, product, createdAt

    Review updated = repository.save(entity);
    return mapper.toDTO(updated);
}

    @Override
    public void deleteReview(Long id) {
        repository.deleteById(id);
    }
}
