package com.content.contentpublishing.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.content.contentpublishing.entity.Draft;
import com.content.contentpublishing.service.DraftService;

@RestController
@RequestMapping("/api/drafts")
@CrossOrigin("*")
public class DraftController {

    private final DraftService service;

    public DraftController(DraftService service) {
        this.service = service;
    }

    @PostMapping
    public Draft saveDraft(@RequestBody Draft draft) {
        return service.saveDraft(draft);
    }

    @GetMapping
    public List<Draft> getAllDrafts() {
        return service.getAllDrafts();
    }

    @GetMapping("/{id}")
    public Draft getDraft(@PathVariable Long id) {
        return service.getDraftById(id);
    }

    @DeleteMapping("/{id}")
    public String deleteDraft(@PathVariable Long id) {
        service.deleteDraft(id);
        return "Draft Deleted Successfully";
    }
}