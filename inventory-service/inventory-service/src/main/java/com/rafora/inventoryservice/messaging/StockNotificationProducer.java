package com.rafora.inventoryservice.messaging;

import com.rafora.inventoryservice.config.RabbitMQConfig;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.Map;

@Component
public class StockNotificationProducer {

    private final RabbitTemplate rabbitTemplate;

    public StockNotificationProducer(RabbitTemplate rabbitTemplate) {
        this.rabbitTemplate = rabbitTemplate;
    }

    public void sendCriticalStockMessage(
            String productId,
            int stock,
            int demand,
            String distributionStatus
    ) {
        Map<String, Object> message = new HashMap<>();

        message.put("productId", productId);
        message.put("stock", stock);
        message.put("demand", demand);
        message.put("distributionStatus", distributionStatus);

        rabbitTemplate.convertAndSend(
                RabbitMQConfig.QUEUE_NAME,
                message
        );
    }
}
