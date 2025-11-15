package com.example.test2.service.impl;

import com.example.test2.dto.UserAddressDTO;
import com.example.test2.entity.UserAddress;
import com.example.test2.mapper.UserAddressMapper;
import com.example.test2.repository.UserAddressRepository;
import com.example.test2.service.UserAddressService;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class UserAddressServiceImpl implements UserAddressService {

    private final UserAddressRepository repository;
    private final UserAddressMapper mapper;

    public UserAddressServiceImpl(UserAddressRepository repository, UserAddressMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    @Override
    public List<UserAddressDTO> getAllUserAddresses() {
        return repository.findAll().stream()
                .map(mapper::toDTO)
                .collect(Collectors.toList());
    }

    @Override
    public UserAddressDTO getUserAddressById(Long id) {
        UserAddress entity = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("User address not found"));
        return mapper.toDTO(entity);
    }

    @Override
    public UserAddressDTO createUserAddress(UserAddressDTO dto) {
        UserAddress entity = mapper.toEntity(dto);
        UserAddress saved = repository.save(entity);
        return mapper.toDTO(saved);
    }

@Override
public UserAddressDTO updateUserAddress(Long id, UserAddressDTO dto) {
    UserAddress entity = repository.findById(id)
            .orElseThrow(() -> new RuntimeException("UserAddress not found"));

    if (dto.getRecipientName() != null) entity.setRecipientName(dto.getRecipientName());
    if (dto.getPhone() != null) entity.setPhone(dto.getPhone());
    if (dto.getAddressLine() != null) entity.setAddressLine(dto.getAddressLine());
    if (dto.getWard() != null) entity.setWard(dto.getWard());
    if (dto.getDistrict() != null) entity.setDistrict(dto.getDistrict());
    if (dto.getProvince() != null) entity.setProvince(dto.getProvince());
    if (dto.getIsDefault() != null) entity.setIsDefault(dto.getIsDefault());
    // Không đổi customer

    UserAddress updated = repository.save(entity);
    return mapper.toDTO(updated);
}

    @Override
    public void deleteUserAddress(Long id) {
        repository.deleteById(id);
    }
}
