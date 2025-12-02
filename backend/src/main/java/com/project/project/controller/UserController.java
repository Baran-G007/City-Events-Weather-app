package com.project.project.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import com.project.project.dto.AuthRequest;
import com.project.project.dto.RegisterRequest;
import com.project.project.model.User;
import com.project.project.service.UserService;

import java.util.List;

@RestController
@RequestMapping("/BG")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest request) {
        String token = userService.login(request.getUsername(), request.getPassword());

        if (token != null) {
            return ResponseEntity.ok().body("JWT Token: " + token);
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        User newUser = new User();
        newUser.setUsername(request.getUsername());
        newUser.setPassword(request.getPassword());
        newUser.setRole(request.getRole());

        boolean isRegistered = userService.registerUser(newUser);

        if (isRegistered) {
            return ResponseEntity.ok("Registration successful!");
        }
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body("Username already exists or registration failed");
    }

    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        List<User> users = userService.findAllUsers();
        return ResponseEntity.ok(users);
    }

    
    @DeleteMapping("/DeleteUser/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable String id) {
        userService.deleteUserById(id);  
        return ResponseEntity.noContent().build();
    }
}