package com.content.contentpublishing.controller;

import org.springframework.web.bind.annotation.*;

import com.content.contentpublishing.entity.UserSettings;
import com.content.contentpublishing.service.SettingsService;

@RestController
@RequestMapping("/api/settings")
@CrossOrigin("*")
public class SettingsController {

    private final SettingsService service;

    public SettingsController(
            SettingsService service) {

        this.service = service;
    }

    @PostMapping
    public UserSettings saveSettings(
            @RequestBody UserSettings settings) {

        return service.saveSettings(settings);
    }

    @GetMapping("/{userId}")
    public UserSettings getSettings(
            @PathVariable Long userId) {

        return service.getSettings(userId);
    }
}