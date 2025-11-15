package com.example.test2.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.example.test2.entity.UserAddress;

public interface UserAddressRepository extends JpaRepository<UserAddress, Long> {
    List<UserAddress> findByCustomerId(Long customerId);
}
