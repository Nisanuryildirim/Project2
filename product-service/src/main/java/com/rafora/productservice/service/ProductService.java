package com.rafora.productservice.service;

import com.rafora.productservice.model.Product;
import com.rafora.productservice.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public Product addProduct(Product product) {
        return productRepository.save(product);
    }
    public Product updateProduct(String id, Product newProduct) {
    Product product = productRepository.findById(id).orElse(null);

    if (product == null) {
        return null;
    }

    product.setProductName(newProduct.getProductName());
    product.setCategory(newProduct.getCategory());
    product.setVariant(newProduct.getVariant());
    product.setStock(newProduct.getStock());
    product.setPrice(newProduct.getPrice());

    return productRepository.save(product);
}

public boolean deleteProduct(String id) {
    if (!productRepository.existsById(id)) {
        return false;
    }

    productRepository.deleteById(id);
    return true;
}
}