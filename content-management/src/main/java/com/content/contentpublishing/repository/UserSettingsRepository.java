package com.content.contentpublishing.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.content.contentpublishing.entity.UserSettings;

public interface UserSettingsRepository
        extends JpaRepository<UserSettings, Long> {

    Optional<UserSettings> findByUserId(Long userId);
}