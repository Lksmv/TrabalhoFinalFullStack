package com.restaurant.kitchen.repository;

import com.restaurant.kitchen.model.KitchenOrder;
import com.restaurant.kitchen.model.OrderStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface KitchenOrderRepository extends JpaRepository<KitchenOrder, Long> {
    
    List<KitchenOrder> findByStatus(OrderStatus status);
    
    List<KitchenOrder> findByOrderByReceivedAtDesc();
    
    List<KitchenOrder> findByStatusInOrderByReceivedAtAsc(List<OrderStatus> statuses);
}
