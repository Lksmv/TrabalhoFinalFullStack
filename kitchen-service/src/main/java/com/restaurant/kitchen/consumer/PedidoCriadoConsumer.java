package com.restaurant.kitchen.consumer;

import com.restaurant.kitchen.config.RabbitMQConfig;
import com.restaurant.kitchen.dto.PedidoCriadoEvent;
import com.restaurant.kitchen.service.KitchenService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

@Component
public class PedidoCriadoConsumer {
    
    private static final Logger log = LoggerFactory.getLogger(PedidoCriadoConsumer.class);
    
    private final KitchenService kitchenService;

    public PedidoCriadoConsumer(KitchenService kitchenService) {
        this.kitchenService = kitchenService;
    }
    
    @RabbitListener(queues = RabbitMQConfig.PEDIDO_CRIADO_QUEUE)
    public void consumePedidoCriado(PedidoCriadoEvent event) {
        log.info("Mensagem recebida do RabbitMQ: PedidoCriado - orderId={}", event.getOrderId());
        
        try {
            kitchenService.receiveOrder(event);
            log.info("Pedido processado com sucesso: orderId={}", event.getOrderId());
        } catch (Exception e) {
            log.error("Erro ao processar pedido: orderId={}", event.getOrderId(), e);
            throw e; // Rejeita a mensagem para reprocessamento
        }
    }
}
