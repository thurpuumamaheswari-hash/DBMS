package com.content.contentpublishing.controller;

import org.springframework.web.bind.annotation.*;

import com.content.contentpublishing.entity.Content;
import com.content.contentpublishing.service.PublishService;

@RestController
@RequestMapping("/api/publish")
@CrossOrigin("*")
public class PublishController {

    private final PublishService service;

    public PublishController(PublishService service) {
        this.service = service;
    }

    @PostMapping("/{draftId}")
    public Content publish(
            @PathVariable Long draftId) {

        return service.publishDraft(draftId);
    }
}