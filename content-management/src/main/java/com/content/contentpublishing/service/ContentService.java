package com.content.contentpublishing.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.content.contentpublishing.entity.Content;
import com.content.contentpublishing.repository.ContentRepository;

@Service
public class ContentService {

    private final ContentRepository repository;

    public ContentService(ContentRepository repository) {
        this.repository = repository;
    }

    public Content createContent(Content content) {
        return repository.save(content);
    }

    public List<Content> getAllContent() {
        return repository.findAll();
    }

    public Content getContentById(Long id) {
        return repository.findById(id).orElse(null);
    }

    public Content updateContent(Long id, Content content) {

        Content existing = repository.findById(id).orElse(null);

        if(existing == null) {
            return null;
        }

        existing.setTitle(content.getTitle());
        existing.setBody(content.getBody());
        existing.setStatus(content.getStatus());

        return repository.save(existing);
    }

    public void deleteContent(Long id) {
        repository.deleteById(id);
    }
}