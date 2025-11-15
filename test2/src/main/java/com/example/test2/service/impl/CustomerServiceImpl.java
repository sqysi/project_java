package com.example.test2.service.impl;

import com.example.test2.dto.CustomerDTO;
import com.example.test2.entity.Customer;
import com.example.test2.mapper.CustomerMapper;
import com.example.test2.repository.CustomerRepository;
import com.example.test2.service.CustomerService;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CustomerServiceImpl implements CustomerService {

    private final CustomerRepository repository;
    private final CustomerMapper mapper;

    public CustomerServiceImpl(CustomerRepository repository, CustomerMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    @Override
    public List<CustomerDTO> getAllCustomers() {
        return repository.findAll().stream().map(mapper::toDTO).collect(Collectors.toList());
    }

    @Override
    public CustomerDTO getCustomerById(Long id) {
        Customer entity = repository.findById(id).orElseThrow(() -> new RuntimeException("Customer not found"));
        return mapper.toDTO(entity);
    }

    @Override
    public CustomerDTO createCustomer(CustomerDTO dto) {
        Customer entity = mapper.toEntity(dto);
        Customer saved = repository.save(entity);
        return mapper.toDTO(saved);
    }

@Override
public CustomerDTO updateCustomer(Long id, CustomerDTO dto) {
    Customer entity = repository.findById(id)
            .orElseThrow(() -> new RuntimeException("Customer not found"));

    if (dto.getFullName() != null) entity.setFullName(dto.getFullName());
    if (dto.getEmail() != null) entity.setEmail(dto.getEmail());
    if (dto.getPhone() != null) entity.setPhone(dto.getPhone());
    if (dto.getActive() != null) entity.setActive(dto.getActive());
    if (dto.getAvatarUrl() != null) entity.setAvatarUrl(dto.getAvatarUrl());

    Customer updated = repository.save(entity);
    return mapper.toDTO(updated);
}

    @Override
    public void deleteCustomer(Long id) {
        repository.deleteById(id);
    }
}
