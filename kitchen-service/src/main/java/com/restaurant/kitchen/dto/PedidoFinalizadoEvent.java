package com.restaurant.kitchen.dto;

import com.restaurant.kitchen.model.OrderStatus;

import java.io.Serializable;
import java.time.LocalDateTime;

public class PedidoFinalizadoEvent implements Serializable {
    
    private Long orderId;
    private String customerName;
    private String customerTable;
    private OrderStatus status;
    private LocalDateTime finishedAt;

    public PedidoFinalizadoEvent() {}

    public PedidoFinalizadoEvent(Long orderId, String customerName, String customerTable, OrderStatus status, LocalDateTime finishedAt) {
        this.orderId = orderId;
        this.customerName = customerName;
        this.customerTable = customerTable;
        this.status = status;
        this.finishedAt = finishedAt;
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

    public LocalDateTime getFinishedAt() {
        return finishedAt;
    }

    public void setFinishedAt(LocalDateTime finishedAt) {
        this.finishedAt = finishedAt;
    }
}
