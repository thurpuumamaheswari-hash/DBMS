package com.content.contentpublishing.service;

import org.springframework.stereotype.Service;

import com.content.contentpublishing.entity.UserSettings;
import com.content.contentpublishing.repository.UserSettingsRepository;

@Service
public class SettingsService {

    private final UserSettingsRepository repository;

    public SettingsService(
            UserSettingsRepository repository) {

        this.repository = repository;
    }

    public UserSettings saveSettings(
            UserSettings settings) {

        return repository.save(settings);
    }

    public UserSettings getSettings(
            Long userId) {

        return repository
                .findByUserId(userId)
                .orElse(null);
    }
}