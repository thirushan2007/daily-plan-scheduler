package com.example.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.model.User;

public interface UserRepository extends JpaRepository<User, Long> {

    // Just declare the method, Spring Data JPA will implement it automatically
    User findByEmail(String email);

}