package com.restaurant.kitchen.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.restaurant.kitchen.config.RabbitMQConfig;
import com.restaurant.kitchen.dto.KitchenOrderDTO;
import com.restaurant.kitchen.dto.PedidoCriadoEvent;
import com.restaurant.kitchen.dto.PedidoFinalizadoEvent;
import com.restaurant.kitchen.model.KitchenOrder;
import com.restaurant.kitchen.model.OrderStatus;
import com.restaurant.kitchen.repository.KitchenOrderRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class KitchenService {
    
    private static final Logger log = LoggerFactory.getLogger(KitchenService.class);
    
    private final KitchenOrderRepository kitchenOrderRepository;
    private final RabbitTemplate rabbitTemplate;
    private final ObjectMapper objectMapper = new ObjectMapper();

    public KitchenService(KitchenOrderRepository kitchenOrderRepository, RabbitTemplate rabbitTemplate) {
        this.kitchenOrderRepository = kitchenOrderRepository;
        this.rabbitTemplate = rabbitTemplate;
    }
    
    @Transactional
    public void receiveOrder(PedidoCriadoEvent event) {
        log.info("Recebendo pedido na cozinha: orderId={}", event.getOrderId());
        
        KitchenOrder order = new KitchenOrder();
        order.setOrderId(event.getOrderId());
        order.setCustomerName(event.getCustomerName());
        order.setCustomerTable(event.getCustomerTable());
        order.setStatus(OrderStatus.PENDENTE);
        order.setTotalValue(event.getTotalValue());
        order.setCreatedAt(event.getCreatedAt());
        order.setObservations(event.getObservations());
        
        try {
            String itemsJson = objectMapper.writeValueAsString(event.getItems());
            order.setItemsJson(itemsJson);
        } catch (JsonProcessingException e) {
            log.error("Erro ao serializar items do pedido", e);
            order.setItemsJson("[]");
        }
        
        kitchenOrderRepository.save(order);
        log.info("Pedido {} adicionado à fila da cozinha", event.getOrderId());
    }
    
    public List<KitchenOrderDTO> getAllOrders() {
        return kitchenOrderRepository.findByOrderByReceivedAtDesc().stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }
    
    public List<KitchenOrderDTO> getPendingOrders() {
        List<OrderStatus> activeStatuses = Arrays.asList(
            OrderStatus.PENDENTE, 
            OrderStatus.EM_PREPARO
        );
        return kitchenOrderRepository.findByStatusInOrderByReceivedAtAsc(activeStatuses).stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }
    
    public KitchenOrderDTO getOrderById(Long orderId) {
        KitchenOrder order = kitchenOrderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Pedido não encontrado: " + orderId));
        return convertToDTO(order);
    }
    
    @Transactional
    public KitchenOrderDTO updateOrderStatus(Long orderId, OrderStatus newStatus) {
        KitchenOrder order = kitchenOrderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Pedido não encontrado: " + orderId));
        
        OrderStatus oldStatus = order.getStatus();
        order.setStatus(newStatus);
        
        switch (newStatus) {
            case PENDENTE:
                break;
            case EM_PREPARO:
                order.setStartedAt(LocalDateTime.now());
                break;
            case PRONTO:
                order.setFinishedAt(LocalDateTime.now());
                sendPedidoFinalizadoEvent(order);
                break;
            case ENTREGUE:
                if (order.getFinishedAt() == null) {
                    order.setFinishedAt(LocalDateTime.now());
                }
                break;
            case CANCELADO:
                break;
        }
        
        KitchenOrder updatedOrder = kitchenOrderRepository.save(order);
        log.info("Status do pedido {} atualizado de {} para {}", orderId, oldStatus, newStatus);
        
        return convertToDTO(updatedOrder);
    }
    
    private void sendPedidoFinalizadoEvent(KitchenOrder order) {
        PedidoFinalizadoEvent event = new PedidoFinalizadoEvent();
        event.setOrderId(order.getOrderId());
        event.setCustomerName(order.getCustomerName());
        event.setCustomerTable(order.getCustomerTable());
        event.setStatus(order.getStatus());
        event.setFinishedAt(order.getFinishedAt());
        
        rabbitTemplate.convertAndSend(
            RabbitMQConfig.RESTAURANT_EXCHANGE,
            RabbitMQConfig.PEDIDO_FINALIZADO_ROUTING_KEY,
            event
        );
        
        log.info("Evento PedidoFinalizado enviado para RabbitMQ: orderId={}", order.getOrderId());
    }
    
    private KitchenOrderDTO convertToDTO(KitchenOrder order) {
        KitchenOrderDTO dto = new KitchenOrderDTO();
        dto.setId(order.getId());
        dto.setOrderId(order.getOrderId());
        dto.setCustomerName(order.getCustomerName());
        dto.setCustomerTable(order.getCustomerTable());
        dto.setStatus(order.getStatus());
        dto.setTotalValue(order.getTotalValue());
        dto.setCreatedAt(order.getCreatedAt());
        dto.setReceivedAt(order.getReceivedAt());
        dto.setStartedAt(order.getStartedAt());
        dto.setFinishedAt(order.getFinishedAt());
        dto.setObservations(order.getObservations());
        dto.setItemsJson(order.getItemsJson());
        return dto;
    }
}
