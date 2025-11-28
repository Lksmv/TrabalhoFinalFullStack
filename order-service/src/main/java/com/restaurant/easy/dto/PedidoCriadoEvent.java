package com.restaurant.easy.dto;

import com.restaurant.easy.model.OrderStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.io.Serializable;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PedidoCriadoEvent implements Serializable {
    
    private Long orderId;
    private String customerName;
    private String customerTable;
    private OrderStatus status;
    private BigDecimal totalValue;
    private LocalDateTime createdAt;
    private String observations;
    private List<ItemEvent> items;
    
    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ItemEvent implements Serializable {
        private Long productId;
        private String productName;
        private Integer quantity;
        private BigDecimal unitPrice;
        private String observations;
    }
}
