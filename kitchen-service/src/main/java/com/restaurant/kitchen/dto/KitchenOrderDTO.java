package com.restaurant.kitchen.dto;

import com.restaurant.kitchen.model.OrderStatus;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class KitchenOrderDTO {
    
    private Long id;
    private Long orderId;
    private String customerName;
    private String customerTable;
    private OrderStatus status;
    private BigDecimal totalValue;
    private LocalDateTime createdAt;
    private LocalDateTime receivedAt;
    private LocalDateTime startedAt;
    private LocalDateTime finishedAt;
    private String observations;
    private String itemsJson;

    public KitchenOrderDTO() {}

    public KitchenOrderDTO(Long id, Long orderId, String customerName, String customerTable, OrderStatus status, BigDecimal totalValue, LocalDateTime createdAt, LocalDateTime receivedAt, LocalDateTime startedAt, LocalDateTime finishedAt, String observations, String itemsJson) {
        this.id = id;
        this.orderId = orderId;
        this.customerName = customerName;
        this.customerTable = customerTable;
        this.status = status;
        this.totalValue = totalValue;
        this.createdAt = createdAt;
        this.receivedAt = receivedAt;
        this.startedAt = startedAt;
        this.finishedAt = finishedAt;
        this.observations = observations;
        this.itemsJson = itemsJson;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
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

    public LocalDateTime getReceivedAt() {
        return receivedAt;
    }

    public void setReceivedAt(LocalDateTime receivedAt) {
        this.receivedAt = receivedAt;
    }

    public LocalDateTime getStartedAt() {
        return startedAt;
    }

    public void setStartedAt(LocalDateTime startedAt) {
        this.startedAt = startedAt;
    }

    public LocalDateTime getFinishedAt() {
        return finishedAt;
    }

    public void setFinishedAt(LocalDateTime finishedAt) {
        this.finishedAt = finishedAt;
    }

    public String getObservations() {
        return observations;
    }

    public void setObservations(String observations) {
        this.observations = observations;
    }

    public String getItemsJson() {
        return itemsJson;
    }

    public void setItemsJson(String itemsJson) {
        this.itemsJson = itemsJson;
    }
}
