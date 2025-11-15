package com.example.test2.mapper;

import org.mapstruct.Mapper;
import com.example.test2.dto.CustomerDTO;
import com.example.test2.entity.Customer;

@Mapper(componentModel = "spring")
public interface CustomerMapper {
    CustomerDTO toDTO(Customer customer);
    Customer toEntity(CustomerDTO dto);
}
