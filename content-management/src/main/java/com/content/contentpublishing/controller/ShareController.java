package com.content.contentpublishing.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.content.contentpublishing.entity.SharedContent;
import com.content.contentpublishing.service.ShareService;

@RestController
@RequestMapping("/api/share")
@CrossOrigin("*")
public class ShareController {

    private final ShareService service;

    public ShareController(
            ShareService service) {

        this.service = service;
    }

    @PostMapping("/{contentId}/{userId}")
    public SharedContent shareContent(
            @PathVariable Long contentId,
            @PathVariable Long userId) {

        return service.shareContent(
                contentId,
                userId);
    }

    @GetMapping
    public List<SharedContent> getAllShares() {

        return service.getAllShares();
    }
}