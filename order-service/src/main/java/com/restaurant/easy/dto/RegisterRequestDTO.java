package com.restaurant.easy.dto;

import com.restaurant.easy.model.UserRole;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RegisterRequestDTO {
    
    private String username;
    private String email;
    private String password;
    private UserRole role;
}
