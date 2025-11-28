package com.restaurant.kitchen.controller;

import com.restaurant.kitchen.dto.KitchenOrderDTO;
import com.restaurant.kitchen.model.OrderStatus;
import com.restaurant.kitchen.service.KitchenService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/kitchen")
@CrossOrigin(origins = "*")
public class KitchenController {
    
    private final KitchenService kitchenService;

    public KitchenController(KitchenService kitchenService) {
        this.kitchenService = kitchenService;
    }
    
    @GetMapping("/orders")
    public ResponseEntity<List<KitchenOrderDTO>> getOrders(
            @RequestParam(required = false, defaultValue = "false") boolean onlyPending) {
        
        List<KitchenOrderDTO> orders;
        if (onlyPending) {
            orders = kitchenService.getPendingOrders();
        } else {
            orders = kitchenService.getAllOrders();
        }
        return ResponseEntity.ok(orders);
    }
    
    @GetMapping("/orders/{orderId}")
    public ResponseEntity<KitchenOrderDTO> getOrderById(@PathVariable Long orderId) {
        KitchenOrderDTO order = kitchenService.getOrderById(orderId);
        return ResponseEntity.ok(order);
    }
    
    @PutMapping("/orders/{orderId}/status")
    public ResponseEntity<KitchenOrderDTO> updateOrderStatus(
            @PathVariable Long orderId,
            @RequestParam OrderStatus status) {
        KitchenOrderDTO order = kitchenService.updateOrderStatus(orderId, status);
        return ResponseEntity.ok(order);
    }

}
