package com.example.test2.mapper;

import org.mapstruct.*;
import com.example.test2.dto.UserAddressDTO;
import com.example.test2.entity.UserAddress;

@Mapper(componentModel = "spring")
public interface UserAddressMapper {
    @Mapping(source = "customer.id", target = "customerId")
    UserAddressDTO toDTO(UserAddress address);

    @InheritInverseConfiguration
    @Mapping(target = "customer", ignore = true)
    UserAddress toEntity(UserAddressDTO dto);
}
