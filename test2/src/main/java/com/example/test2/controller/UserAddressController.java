package com.example.test2.controller;
import com.example.test2.dto.UserAddressDTO;
import com.example.test2.service.UserAddressService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.net.URI;
import java.util.List;

@CrossOrigin(origins = "http://localhost:5173") // Cho phép React truy cập
@RestController
@RequestMapping("/api/user-address")

public class UserAddressController {

    private final UserAddressService service;

    public UserAddressController(UserAddressService service) {
        this.service = service;
    }

    @GetMapping
    public List<UserAddressDTO> getAllUserAddresses() {
        return service.getAllUserAddresses();
    }

    @GetMapping("/{id}")
    public UserAddressDTO getUserAddressById(@PathVariable Long id) {
        return service.getUserAddressById(id);
    }

    @PostMapping
    public ResponseEntity<UserAddressDTO> createUserAddress(@RequestBody UserAddressDTO dto) {
        UserAddressDTO created = service.createUserAddress(dto);
        return ResponseEntity.created(URI.create("/api/UserAddresss/" + created.getId())).body(created);
    }

    @PutMapping("/{id}")
    public UserAddressDTO updateUserAddress(@PathVariable Long id, @RequestBody UserAddressDTO dto) {
        return service.updateUserAddress(id, dto);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUserAddress(@PathVariable Long id) {
        service.deleteUserAddress(id);
        return ResponseEntity.noContent().build();
    }
}
