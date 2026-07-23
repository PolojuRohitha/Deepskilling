package com.example.jwtdemo.controller;

import com.example.jwtdemo.service.JwtService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/jwt")
public class JwtController {

    private final JwtService jwtService;

    public JwtController(JwtService jwtService) {
        this.jwtService = jwtService;
    }

    @GetMapping("/token")
    public String token(@RequestParam String username) {
        return jwtService.generateToken(username);
    }
}