package com.rafora.productservice.controller;

import com.rafora.productservice.model.Product;
import com.rafora.productservice.service.ProductService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/products")
@CrossOrigin("*")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping
    public List<Product> getAllProducts() {
        return productService.getAllProducts();
    }

    @PostMapping
    public Product addProduct(@RequestBody Product product) {
        return productService.addProduct(product);
    }
    @PutMapping("/{id}")
public Product updateProduct(
        @PathVariable String id,
        @RequestBody Product product
) {
    return productService.updateProduct(id, product);
}

@DeleteMapping("/{id}")
public String deleteProduct(@PathVariable String id) {
    boolean deleted = productService.deleteProduct(id);

    if (deleted) {
        return "Ürün silindi.";
    }

    return "Ürün bulunamadı.";
}
}