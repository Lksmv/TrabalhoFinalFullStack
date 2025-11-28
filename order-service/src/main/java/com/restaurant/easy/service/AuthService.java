package com.restaurant.easy.service;

import com.restaurant.easy.dto.AuthResponseDTO;
import com.restaurant.easy.dto.LoginRequestDTO;
import com.restaurant.easy.dto.RegisterRequestDTO;
import com.restaurant.easy.model.User;
import com.restaurant.easy.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {
    
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final TokenService tokenService;
    private final AuthenticationManager authenticationManager;
    
    @Transactional
    public AuthResponseDTO register(RegisterRequestDTO request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username já está em uso");
        }
        
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email já está em uso");
        }
        
        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(request.getRole());
        user.setActive(true);
        
        User savedUser = userRepository.save(user);
        log.info("Novo usuário registrado: {}", savedUser.getUsername());
        
        String token = tokenService.generateToken(savedUser);
        
        return new AuthResponseDTO(token, savedUser.getUsername(), savedUser.getEmail(), savedUser.getRole());
    }
    
    public AuthResponseDTO login(LoginRequestDTO request) {
        Authentication authentication = authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword())
        );
        
        User user = (User) authentication.getPrincipal();
        
        String token = tokenService.generateToken(user);
        
        log.info("Usuário autenticado: {}", user.getUsername());
        
        return new AuthResponseDTO(token, user.getUsername(), user.getEmail(), user.getRole());
    }
}
