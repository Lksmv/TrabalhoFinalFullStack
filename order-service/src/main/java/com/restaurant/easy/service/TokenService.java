package com.restaurant.easy.service;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTVerificationException;
import com.restaurant.easy.model.User;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.temporal.ChronoUnit;

@Service
public class TokenService {
    
    @Value("${jwt.secret:my-secret-key-change-this-in-production}")
    private String secret;
    
    @Value("${jwt.expiration:86400}") // 24 horas em segundos
    private Long expiration;
    
    public String generateToken(User user) {
        Algorithm algorithm = Algorithm.HMAC256(secret);
        
        return JWT.create()
                .withIssuer("order-service")
                .withSubject(user.getUsername())
                .withClaim("id", user.getId())
                .withClaim("email", user.getEmail())
                .withClaim("role", user.getRole().name())
                .withExpiresAt(Instant.now().plus(expiration, ChronoUnit.SECONDS))
                .withIssuedAt(Instant.now())
                .sign(algorithm);
    }
    
    public String validateToken(String token) {
        try {
            Algorithm algorithm = Algorithm.HMAC256(secret);
            
            return JWT.require(algorithm)
                    .withIssuer("order-service")
                    .build()
                    .verify(token)
                    .getSubject();
        } catch (JWTVerificationException exception) {
            return null;
        }
    }
    
    public String extractUsername(String token) {
        return validateToken(token);
    }
}
