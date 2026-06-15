package com.content.contentpublishing.service;

import org.springframework.stereotype.Service;

import com.content.contentpublishing.entity.Content;
import com.content.contentpublishing.entity.Draft;
import com.content.contentpublishing.repository.ContentRepository;
import com.content.contentpublishing.repository.DraftRepository;

@Service
public class PublishService {

    private final DraftRepository draftRepository;
    private final ContentRepository contentRepository;

    public PublishService(
            DraftRepository draftRepository,
            ContentRepository contentRepository) {

        this.draftRepository = draftRepository;
        this.contentRepository = contentRepository;
    }

    public Content publishDraft(Long draftId) {

        Draft draft =
                draftRepository.findById(draftId).orElse(null);

        if (draft == null) {
            return null;
        }

        Content content = new Content();

        content.setTitle(draft.getTitle());
        content.setBody(draft.getBody());

        return contentRepository.save(content);
    }
}