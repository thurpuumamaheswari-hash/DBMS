package com.content.contentpublishing.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.content.contentpublishing.entity.SharedContent;
import com.content.contentpublishing.repository.SharedContentRepository;

@Service
public class ShareService {

    private final SharedContentRepository repository;

    public ShareService(
            SharedContentRepository repository) {

        this.repository = repository;
    }

    public SharedContent shareContent(
            Long contentId,
            Long userId) {

        SharedContent share =
                new SharedContent();

        share.setContentId(contentId);

        share.setSharedBy(userId);

        return repository.save(share);
    }

    public List<SharedContent> getAllShares() {

        return repository.findAll();
    }
}