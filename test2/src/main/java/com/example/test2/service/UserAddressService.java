package com.example.test2.service;

import com.example.test2.dto.UserAddressDTO;
import java.util.List;

public interface UserAddressService {
    List<UserAddressDTO> getAllUserAddresses();
    UserAddressDTO getUserAddressById(Long id);
    UserAddressDTO createUserAddress(UserAddressDTO dto);
    UserAddressDTO updateUserAddress(Long id, UserAddressDTO dto);
    void deleteUserAddress(Long id);
}
