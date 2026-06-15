package com.content.contentpublishing.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.content.contentpublishing.entity.Draft;
import com.content.contentpublishing.repository.DraftRepository;

@Service
public class DraftService {

    private final DraftRepository repository;

    public DraftService(DraftRepository repository) {
        this.repository = repository;
    }

    public Draft saveDraft(Draft draft) {
        return repository.save(draft);
    }

    public List<Draft> getAllDrafts() {
        return repository.findAll();
    }

    public Draft getDraftById(Long id) {
        return repository.findById(id).orElse(null);
    }

    public void deleteDraft(Long id) {
        repository.deleteById(id);
    }
}