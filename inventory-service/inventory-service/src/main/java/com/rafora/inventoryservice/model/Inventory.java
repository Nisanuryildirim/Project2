package com.rafora.inventoryservice.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.Version;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "inventory")
public class Inventory {

    @Id
    private String id;

    @Version
    private Long version;

    private String productId;
    private int stock;
    private int demand;
    private String distributionStatus;

    public Inventory() {
    }

    public Inventory(String productId, int stock, int demand, String distributionStatus) {
        this.productId = productId;
        this.stock = stock;
        this.demand = demand;
        this.distributionStatus = distributionStatus;
    }

    public String getId() {
        return id;
    }

    public String getProductId() {
        return productId;
    }

    public void setProductId(String productId) {
        this.productId = productId;
    }

    public int getStock() {
        return stock;
    }

    public void setStock(int stock) {
        this.stock = stock;
    }

    public int getDemand() {
        return demand;
    }

    public void setDemand(int demand) {
        this.demand = demand;
    }

    public String getDistributionStatus() {
        return distributionStatus;
    }

    public void setDistributionStatus(String distributionStatus) {
        this.distributionStatus = distributionStatus;
    }
}