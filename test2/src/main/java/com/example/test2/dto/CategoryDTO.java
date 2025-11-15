package com.example.test2.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CategoryDTO {
    private Long id;
    private String name;
    private String slug;
    private String imageUrl;
    private String description;
    private Long parentId;
    private String parentName;
}
