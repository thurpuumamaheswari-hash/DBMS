package com.content.contentpublishing.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.content.contentpublishing.entity.ContentVersion;

public interface ContentVersionRepository
        extends JpaRepository<ContentVersion, Long> {

    List<ContentVersion> findByContentId(Long contentId);
}