package com.restaurant.easy.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/")
public class HomeController {
    
    @GetMapping
    public ResponseEntity<Map<String, Object>> home() {
        Map<String, Object> response = new HashMap<>();
        response.put("service", "Order Service - Restaurant System");
        response.put("status", "running");
        response.put("version", "1.0.0");
        
        Map<String, String> endpoints = new HashMap<>();
        endpoints.put("swagger", "/swagger-ui/index.html");
        endpoints.put("api-docs", "/v3/api-docs");
        endpoints.put("auth", "/api/auth");
        endpoints.put("products", "/api/products");
        endpoints.put("orders", "/api/orders");
        
        response.put("endpoints", endpoints);
        
        return ResponseEntity.ok(response);
    }

}
