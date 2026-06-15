package com.content.contentpublishing.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.content.contentpublishing.entity.Draft;

public interface DraftRepository extends JpaRepository<Draft, Long> {

}