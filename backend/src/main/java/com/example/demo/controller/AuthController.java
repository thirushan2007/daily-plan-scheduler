package com.example.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:3000")
public class AuthController {

 @Autowired
 private UserRepository repo;

 @PostMapping("/login")
 public String login(@RequestBody User user){

	 User dbUser = repo.findByEmail(user.getEmail());


	 if(dbUser != null && dbUser.getPassword().trim().equals(user.getPassword().trim())){
		    return "SUCCESS";
		}

  return "INVALID";
 }
}