package com.content.contentpublishing.auth;

import org.springframework.web.bind.annotation.*;

import com.content.contentpublishing.dto.LoginRequest;
import com.content.contentpublishing.dto.SignupRequest;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin("*")
public class AuthController {

    private final AuthService authService;

    public AuthController(
            AuthService authService) {

        this.authService = authService;
    }

    @PostMapping("/signup")
    public String signup(
            @RequestBody SignupRequest request) {

        return authService.register(request);
    }

    @PostMapping("/login")
    public String login(
            @RequestBody LoginRequest request) {

        return authService.login(request);
    }
}