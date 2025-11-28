package com.restaurant.easy.dto;

import com.restaurant.easy.model.OrderStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PedidoFinalizadoEvent implements Serializable {
    
    private Long orderId;
    private String customerName;
    private String customerTable;
    private OrderStatus status;
    private LocalDateTime finishedAt;
}
