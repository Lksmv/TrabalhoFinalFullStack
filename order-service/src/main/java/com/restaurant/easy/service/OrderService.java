package com.restaurant.easy.service;

import com.restaurant.easy.config.RabbitMQConfig;
import com.restaurant.easy.dto.OrderRequestDTO;
import com.restaurant.easy.dto.OrderResponseDTO;
import com.restaurant.easy.dto.PedidoCriadoEvent;
import com.restaurant.easy.model.Order;
import com.restaurant.easy.model.OrderItem;
import com.restaurant.easy.model.OrderStatus;
import com.restaurant.easy.model.Product;
import com.restaurant.easy.repository.OrderRepository;
import com.restaurant.easy.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class OrderService {
    
    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final RabbitTemplate rabbitTemplate;
    
    @Transactional
    public OrderResponseDTO createOrder(OrderRequestDTO request) {
        Order order = new Order();
        order.setCustomerName(request.getCustomerName());
        order.setCustomerTable(request.getCustomerTable());
        order.setObservations(request.getObservations());
        order.setStatus(OrderStatus.PENDENTE);
        
        for (OrderRequestDTO.OrderItemDTO itemDTO : request.getItems()) {
            Product product = productRepository.findById(itemDTO.getProductId())
                .orElseThrow(() -> new RuntimeException("Produto não encontrado: " + itemDTO.getProductId()));
            
            if (!product.getAvailable()) {
                throw new RuntimeException("Produto não disponível: " + product.getName());
            }
            
            OrderItem item = new OrderItem();
            item.setProductId(product.getId());
            item.setProductName(product.getName());
            item.setQuantity(itemDTO.getQuantity());
            item.setUnitPrice(product.getPrice());
            item.setObservations(itemDTO.getObservations());
            
            order.addItem(item);
        }
        
        order.calculateTotal();
        
        Order savedOrder = orderRepository.save(order);
        
        try {
            sendPedidoCriadoEvent(savedOrder);
        } catch (Exception e) {
            log.warn("Não foi possível enviar mensagem ao RabbitMQ: {}", e.getMessage());
        }
        
        log.info("Pedido criado com sucesso: {}", savedOrder.getId());
        
        return convertToResponseDTO(savedOrder);
    }
    
    private void sendPedidoCriadoEvent(Order order) {
        PedidoCriadoEvent event = new PedidoCriadoEvent();
        event.setOrderId(order.getId());
        event.setCustomerName(order.getCustomerName());
        event.setCustomerTable(order.getCustomerTable());
        event.setStatus(order.getStatus());
        event.setTotalValue(order.getTotalValue());
        event.setCreatedAt(order.getCreatedAt());
        event.setObservations(order.getObservations());
        
        List<PedidoCriadoEvent.ItemEvent> items = order.getItems().stream()
            .map(item -> new PedidoCriadoEvent.ItemEvent(
                item.getProductId(),
                item.getProductName(),
                item.getQuantity(),
                item.getUnitPrice(),
                item.getObservations()
            ))
            .collect(Collectors.toList());
        
        event.setItems(items);
        
        rabbitTemplate.convertAndSend(
            RabbitMQConfig.RESTAURANT_EXCHANGE,
            RabbitMQConfig.PEDIDO_CRIADO_ROUTING_KEY,
            event
        );
        
        log.info("Evento PedidoCriado enviado para RabbitMQ: orderId={}", order.getId());
    }
    
    public List<OrderResponseDTO> getAllOrders() {
        return orderRepository.findByOrderByCreatedAtDesc().stream()
            .map(this::convertToResponseDTO)
            .collect(Collectors.toList());
    }
    
    public OrderResponseDTO getOrderById(Long id) {
        Order order = orderRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Pedido não encontrado: " + id));
        return convertToResponseDTO(order);
    }
    
    public List<OrderResponseDTO> getOrdersByStatus(OrderStatus status) {
        return orderRepository.findByStatus(status).stream()
            .map(this::convertToResponseDTO)
            .collect(Collectors.toList());
    }
    
    @Transactional
    public OrderResponseDTO updateOrderStatus(Long id, OrderStatus newStatus) {
        Order order = orderRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Pedido não encontrado: " + id));
        
        order.setStatus(newStatus);
        Order updatedOrder = orderRepository.save(order);
        
        log.info("Status do pedido {} atualizado para {}", id, newStatus);
        
        return convertToResponseDTO(updatedOrder);
    }
    
    @Transactional
    public void deleteOrder(Long id) {
        if (!orderRepository.existsById(id)) {
            throw new RuntimeException("Pedido não encontrado: " + id);
        }
        orderRepository.deleteById(id);
        log.info("Pedido {} deletado", id);
    }
    
    private OrderResponseDTO convertToResponseDTO(Order order) {
        OrderResponseDTO dto = new OrderResponseDTO();
        dto.setId(order.getId());
        dto.setCustomerName(order.getCustomerName());
        dto.setCustomerTable(order.getCustomerTable());
        dto.setStatus(order.getStatus());
        dto.setTotalValue(order.getTotalValue());
        dto.setCreatedAt(order.getCreatedAt());
        dto.setUpdatedAt(order.getUpdatedAt());
        dto.setObservations(order.getObservations());
        
        List<OrderResponseDTO.OrderItemResponseDTO> itemsDTO = order.getItems().stream()
            .map(item -> new OrderResponseDTO.OrderItemResponseDTO(
                item.getId(),
                item.getProductId(),
                item.getProductName(),
                item.getQuantity(),
                item.getUnitPrice(),
                item.getSubtotal(),
                item.getObservations()
            ))
            .collect(Collectors.toList());
        
        dto.setItems(itemsDTO);
        
        return dto;
    }
}