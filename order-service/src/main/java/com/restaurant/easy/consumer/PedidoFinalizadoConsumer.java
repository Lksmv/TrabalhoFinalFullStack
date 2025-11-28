package com.restaurant.easy.consumer;

import com.restaurant.easy.config.RabbitMQConfig;
import com.restaurant.easy.dto.PedidoFinalizadoEvent;
import com.restaurant.easy.model.Order;
import com.restaurant.easy.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
@RequiredArgsConstructor
@Slf4j
public class PedidoFinalizadoConsumer {
    
    private final OrderRepository orderRepository;
    
    @RabbitListener(queues = RabbitMQConfig.PEDIDO_FINALIZADO_QUEUE)
    @Transactional
    public void consumePedidoFinalizado(PedidoFinalizadoEvent event) {
        log.info("📬 Mensagem recebida do RabbitMQ: PedidoFinalizado - orderId={}", event.getOrderId());
        
        try {
            Order order = orderRepository.findById(event.getOrderId())
                .orElseThrow(() -> new RuntimeException("Pedido não encontrado: " + event.getOrderId()));
            
            order.setStatus(event.getStatus());
            orderRepository.save(order);
            
            log.info("✅ Status do pedido {} atualizado para {} pelo evento PedidoFinalizado", 
                     event.getOrderId(), event.getStatus());
        } catch (Exception e) {
            log.error("❌ Erro ao processar evento PedidoFinalizado: orderId={}", event.getOrderId(), e);
            throw e; // Rejeita a mensagem para reprocessamento
        }
    }
}
