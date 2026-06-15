package com.content.contentpublishing.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.content.contentpublishing.entity.Content;
import com.content.contentpublishing.service.ContentService;

@RestController
@RequestMapping("/api/content")
@CrossOrigin("*")
public class ContentController {

    private final ContentService service;

    public ContentController(ContentService service) {
        this.service = service;
    }

    @PostMapping
    public Content createContent(@RequestBody Content content) {
        return service.createContent(content);
    }

    @GetMapping
    public List<Content> getAllContent() {
        return service.getAllContent();
    }

    @GetMapping("/{id}")
    public Content getContent(@PathVariable Long id) {
        return service.getContentById(id);
    }

    @PutMapping("/{id}")
    public Content updateContent(
            @PathVariable Long id,
            @RequestBody Content content) {

        return service.updateContent(id, content);
    }

    @DeleteMapping("/{id}")
    public String deleteContent(@PathVariable Long id) {

        service.deleteContent(id);

        return "Content Deleted Successfully";
    }
}