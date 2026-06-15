package com.content.contentpublishing.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.content.contentpublishing.entity.Content;

public interface ContentRepository extends JpaRepository<Content, Long> {

}