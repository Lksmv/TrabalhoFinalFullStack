package com.restaurant.kitchen.config;

import org.springframework.amqp.core.*;
import org.springframework.amqp.rabbit.connection.ConnectionFactory;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.amqp.support.converter.Jackson2JsonMessageConverter;
import org.springframework.amqp.support.converter.MessageConverter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RabbitMQConfig {
    
    // Exchanges
    public static final String RESTAURANT_EXCHANGE = "restaurant.exchange";
    
    // Queues
    public static final String PEDIDO_CRIADO_QUEUE = "pedido.criado.queue";
    public static final String PEDIDO_FINALIZADO_QUEUE = "pedido.finalizado.queue";
    
    // Routing Keys
    public static final String PEDIDO_CRIADO_ROUTING_KEY = "pedido.criado";
    public static final String PEDIDO_FINALIZADO_ROUTING_KEY = "pedido.finalizado";
    
    // Exchange
    @Bean
    public TopicExchange restaurantExchange() {
        return new TopicExchange(RESTAURANT_EXCHANGE);
    }
    
    // Queues
    @Bean
    public Queue pedidoCriadoQueue() {
        return new Queue(PEDIDO_CRIADO_QUEUE, true);
    }
    
    @Bean
    public Queue pedidoFinalizadoQueue() {
        return new Queue(PEDIDO_FINALIZADO_QUEUE, true);
    }
    
    // Bindings
    @Bean
    public Binding pedidoCriadoBinding(Queue pedidoCriadoQueue, TopicExchange restaurantExchange) {
        return BindingBuilder
            .bind(pedidoCriadoQueue)
            .to(restaurantExchange)
            .with(PEDIDO_CRIADO_ROUTING_KEY);
    }
    
    @Bean
    public Binding pedidoFinalizadoBinding(Queue pedidoFinalizadoQueue, TopicExchange restaurantExchange) {
        return BindingBuilder
            .bind(pedidoFinalizadoQueue)
            .to(restaurantExchange)
            .with(PEDIDO_FINALIZADO_ROUTING_KEY);
    }
    
    // Message Converter
    @Bean
    public MessageConverter jsonMessageConverter() {
        return new Jackson2JsonMessageConverter();
    }
    
    // RabbitTemplate
    @Bean
    public RabbitTemplate rabbitTemplate(ConnectionFactory connectionFactory) {
        RabbitTemplate rabbitTemplate = new RabbitTemplate(connectionFactory);
        rabbitTemplate.setMessageConverter(jsonMessageConverter());
        return rabbitTemplate;
    }
}
