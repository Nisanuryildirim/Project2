package com.rafora.inventoryservice.controller;

import com.rafora.inventoryservice.model.Inventory;
import com.rafora.inventoryservice.service.InventoryService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/inventory")
@CrossOrigin("*")
public class InventoryController {

    private final InventoryService inventoryService;

    public InventoryController(InventoryService inventoryService) {
        this.inventoryService = inventoryService;
    }

    @GetMapping
    public List<Inventory> getAllInventory() {
        return inventoryService.getAllInventory();
    }

    @PostMapping
    public Inventory addInventory(@RequestBody Inventory inventory) {
        return inventoryService.addInventory(inventory);
    }

    @PutMapping("/{id}")
    public Inventory updateInventory(
            @PathVariable String id,
            @RequestBody Inventory inventory
    ) {
        return inventoryService.updateInventory(id, inventory);
    }
    @DeleteMapping("/{id}")
public String deleteInventory(@PathVariable String id) {
    boolean deleted = inventoryService.deleteInventory(id);

    if (deleted) {
        return "Stok kaydı silindi.";
    }

    return "Stok kaydı bulunamadı.";
}
}