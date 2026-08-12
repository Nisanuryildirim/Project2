package com.rafora.inventoryservice.service;

import com.rafora.inventoryservice.messaging.StockNotificationProducer;
import com.rafora.inventoryservice.model.Inventory;
import com.rafora.inventoryservice.repository.InventoryRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class InventoryService {

    private final InventoryRepository inventoryRepository;
    private final StockNotificationProducer producer;

    public InventoryService(
            InventoryRepository inventoryRepository,
            StockNotificationProducer producer
    ) {
        this.inventoryRepository = inventoryRepository;
        this.producer = producer;
    }

    public List<Inventory> getAllInventory() {
        return inventoryRepository.findAll();
    }

    public Inventory addInventory(Inventory inventory) {

        Inventory saved = inventoryRepository.save(inventory);

        if (saved.getStock() < saved.getDemand()) {
            producer.sendCriticalStockMessage(
                    saved.getProductId(),
                    saved.getStock(),
                    saved.getDemand(),
                    saved.getDistributionStatus()
            );
        }

        return saved;
    }

    public Inventory updateInventory(String id, Inventory newInventory) {

        Inventory inventory = inventoryRepository.findById(id).orElse(null);

        if (inventory == null) {
            return null;
        }

        inventory.setProductId(newInventory.getProductId());
        inventory.setStock(newInventory.getStock());
        inventory.setDemand(newInventory.getDemand());
        inventory.setDistributionStatus(newInventory.getDistributionStatus());

        Inventory updated = inventoryRepository.save(inventory);

        if (updated.getStock() < updated.getDemand()) {
            producer.sendCriticalStockMessage(
                    updated.getProductId(),
                    updated.getStock(),
                    updated.getDemand(),
                    updated.getDistributionStatus()
            );
        }

        return updated;
    }

    public boolean deleteInventory(String id) {

        if (inventoryRepository.existsById(id)) {
            inventoryRepository.deleteById(id);
            return true;
        }

        return false;
    }
}