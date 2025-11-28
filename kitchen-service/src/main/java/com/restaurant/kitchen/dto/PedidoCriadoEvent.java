package com.restaurant.kitchen.dto;

import com.restaurant.kitchen.model.OrderStatus;

import java.io.Serializable;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public class PedidoCriadoEvent implements Serializable {
    
    private Long orderId;
    private String customerName;
    private String customerTable;
    private OrderStatus status;
    private BigDecimal totalValue;
    private LocalDateTime createdAt;
    private String observations;
    private List<ItemEvent> items;

    public PedidoCriadoEvent() {}

    public PedidoCriadoEvent(Long orderId, String customerName, String customerTable, OrderStatus status, BigDecimal totalValue, LocalDateTime createdAt, String observations, List<ItemEvent> items) {
        this.orderId = orderId;
        this.customerName = customerName;
        this.customerTable = customerTable;
        this.status = status;
        this.totalValue = totalValue;
        this.createdAt = createdAt;
        this.observations = observations;
        this.items = items;
    }

    public Long getOrderId() {
        return orderId;
    }

    public void setOrderId(Long orderId) {
        this.orderId = orderId;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getCustomerTable() {
        return customerTable;
    }

    public void setCustomerTable(String customerTable) {
        this.customerTable = customerTable;
    }

    public OrderStatus getStatus() {
        return status;
    }

    public void setStatus(OrderStatus status) {
        this.status = status;
    }

    public BigDecimal getTotalValue() {
        return totalValue;
    }

    public void setTotalValue(BigDecimal totalValue) {
        this.totalValue = totalValue;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public String getObservations() {
        return observations;
    }

    public void setObservations(String observations) {
        this.observations = observations;
    }

    public List<ItemEvent> getItems() {
        return items;
    }

    public void setItems(List<ItemEvent> items) {
        this.items = items;
    }
    
    public static class ItemEvent implements Serializable {
        private Long productId;
        private String productName;
        private Integer quantity;
        private BigDecimal unitPrice;
        private String observations;

        public ItemEvent() {}

        public ItemEvent(Long productId, String productName, Integer quantity, BigDecimal unitPrice, String observations) {
            this.productId = productId;
            this.productName = productName;
            this.quantity = quantity;
            this.unitPrice = unitPrice;
            this.observations = observations;
        }

        public Long getProductId() {
            return productId;
        }

        public void setProductId(Long productId) {
            this.productId = productId;
        }

        public String getProductName() {
            return productName;
        }

        public void setProductName(String productName) {
            this.productName = productName;
        }

        public Integer getQuantity() {
            return quantity;
        }

        public void setQuantity(Integer quantity) {
            this.quantity = quantity;
        }

        public BigDecimal getUnitPrice() {
            return unitPrice;
        }

        public void setUnitPrice(BigDecimal unitPrice) {
            this.unitPrice = unitPrice;
        }

        public String getObservations() {
            return observations;
        }

        public void setObservations(String observations) {
            this.observations = observations;
        }
    }
}
