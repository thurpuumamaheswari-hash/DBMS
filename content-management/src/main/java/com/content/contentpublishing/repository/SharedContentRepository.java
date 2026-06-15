package com.content.contentpublishing.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.content.contentpublishing.entity.SharedContent;

public interface SharedContentRepository
        extends JpaRepository<SharedContent, Long> {

}