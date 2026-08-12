package com.rafora.notificationservice.messaging;

import com.rafora.notificationservice.model.Notification;
import com.rafora.notificationservice.service.NotificationService;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Component;

import java.util.Map;

@Component
public class StockNotificationConsumer {

    private final NotificationService notificationService;

    public StockNotificationConsumer(
            NotificationService notificationService
    ) {
        this.notificationService = notificationService;
    }

    @RabbitListener(queues = "stock.notification.queue")
    public void receiveCriticalStockMessage(
            Map<String, Object> message
    ) {
        String productId =
                String.valueOf(message.get("productId"));

        int stock = Integer.parseInt(
                String.valueOf(message.get("stock"))
        );

        int demand = Integer.parseInt(
                String.valueOf(message.get("demand"))
        );

        String distributionStatus =
                String.valueOf(message.get("distributionStatus"));

        Notification notification = new Notification();

        notification.setProductId(productId);
        notification.setEmail("nsnryldrrmm@gmail.com");
        notification.setMessage(
                "Kritik stok uyarısı!\n\n"
                        + "Ürün: " + productId
                        + "\nStok: " + stock
                        + "\nTalep: " + demand
                        + "\nDağıtım Durumu: "
                        + distributionStatus
        );
        notification.setSent(false);

        notificationService.addNotification(notification);
    }
}