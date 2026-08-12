package com.rafora.notificationservice.controller;

import com.rafora.notificationservice.model.Notification;
import com.rafora.notificationservice.service.NotificationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/notifications")
@CrossOrigin("*")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @GetMapping
    public List<Notification> getAllNotifications() {
        return notificationService.getAllNotifications();
    }

    @PostMapping
    public Notification addNotification(@RequestBody Notification notification) {
        return notificationService.addNotification(notification);
    }

    @PutMapping("/{id}")
    public Notification updateNotification(
            @PathVariable String id,
            @RequestBody Notification notification
    ) {
        return notificationService.updateNotification(id, notification);
    }

    @DeleteMapping("/{id}")
    public String deleteNotification(@PathVariable String id) {

        boolean deleted = notificationService.deleteNotification(id);

        if (deleted) {
            return "Bildirim silindi.";
        }

        return "Bildirim bulunamadı.";
    }
}