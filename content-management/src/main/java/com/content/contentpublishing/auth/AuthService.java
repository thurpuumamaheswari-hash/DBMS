package com.content.contentpublishing.auth;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.content.contentpublishing.dto.LoginRequest;
import com.content.contentpublishing.dto.SignupRequest;
import com.content.contentpublishing.entity.User;
import com.content.contentpublishing.repository.UserRepository;
import com.content.contentpublishing.security.JwtService;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(
            UserRepository userRepository,
            BCryptPasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public String register(SignupRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            return "Email already exists";
        }

        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(
                passwordEncoder.encode(
                        request.getPassword()));

        userRepository.save(user);

        return "User Registered Successfully";
    }

    public String login(LoginRequest request) {

        User user =
                userRepository.findByEmail(
                        request.getEmail())
                        .orElse(null);

        if (user == null) {
            return "Invalid Email";
        }

        boolean valid =
                passwordEncoder.matches(
                        request.getPassword(),
                        user.getPassword());

        if (!valid) {
            return "Invalid Password";
        }

        return jwtService.generateToken(
                user.getEmail());
    }
}