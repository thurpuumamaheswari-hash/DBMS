package com.content.contentpublishing.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.content.contentpublishing.entity.User;
import com.content.contentpublishing.repository.UserRepository;

@Service
public class AdminService {

    private final UserRepository repository;

    public AdminService(
            UserRepository repository) {

        this.repository = repository;
    }

    public List<User> getAllUsers() {

        return repository.findAll();
    }

    public User blockUser(Long id) {

        User user =
                repository.findById(id)
                .orElse(null);

        if(user == null) {
            return null;
        }

        user.setActive(false);

        return repository.save(user);
    }

    public User unblockUser(Long id) {

        User user =
                repository.findById(id)
                .orElse(null);

        if(user == null) {
            return null;
        }

        user.setActive(true);

        return repository.save(user);
    }
}