package com.content.contentpublishing.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.content.contentpublishing.entity.User;
import com.content.contentpublishing.service.AdminService;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin("*")
public class AdminController {

    private final AdminService service;

    public AdminController(
            AdminService service) {

        this.service = service;
    }

    @GetMapping("/users")
    public List<User> getUsers() {

        return service.getAllUsers();
    }

    @PutMapping("/block/{id}")
    public User blockUser(
            @PathVariable Long id) {

        return service.blockUser(id);
    }

    @PutMapping("/unblock/{id}")
    public User unblockUser(
            @PathVariable Long id) {

        return service.unblockUser(id);
    }
}