package com.rafora.notificationservice.service;

import com.rafora.notificationservice.model.Notification;
import com.rafora.notificationservice.repository.NotificationRepository;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final JavaMailSender mailSender;

    public NotificationService(
            NotificationRepository notificationRepository,
            JavaMailSender mailSender
    ) {
        this.notificationRepository = notificationRepository;
        this.mailSender = mailSender;
    }

    public List<Notification> getAllNotifications() {
        return notificationRepository.findAll();
    }

    public Notification addNotification(Notification notification) {
        try {
            SimpleMailMessage mailMessage = new SimpleMailMessage();

            mailMessage.setTo(notification.getEmail());
            mailMessage.setSubject("Kritik Stok Uyarısı");
            mailMessage.setText(notification.getMessage());

            mailSender.send(mailMessage);

            notification.setSent(true);
        } catch (Exception exception) {
            notification.setSent(false);
        }

        return notificationRepository.save(notification);
    }

    public Notification updateNotification(
            String id,
            Notification newNotification
    ) {
        Notification notification =
                notificationRepository.findById(id).orElse(null);

        if (notification == null) {
            return null;
        }

        notification.setProductId(newNotification.getProductId());
        notification.setEmail(newNotification.getEmail());
        notification.setMessage(newNotification.getMessage());
        notification.setSent(newNotification.isSent());

        return notificationRepository.save(notification);
    }

    public boolean deleteNotification(String id) {
        if (!notificationRepository.existsById(id)) {
            return false;
        }

        notificationRepository.deleteById(id);
        return true;
    }
}