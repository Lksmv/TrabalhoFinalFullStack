package com.restaurant.easy.dto;

import com.restaurant.easy.model.UserRole;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponseDTO {
    
    private String token;
    private String type = "Bearer";
    private String username;
    private String email;
    private UserRole role;
    
    public AuthResponseDTO(String token, String username, String email, UserRole role) {
        this.token = token;
        this.username = username;
        this.email = email;
        this.role = role;
    }
}
