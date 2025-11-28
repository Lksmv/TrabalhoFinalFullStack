package com.restaurant.easy.service;

import com.restaurant.easy.model.Product;
import com.restaurant.easy.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class ProductService {
    
    private final ProductRepository productRepository;
    
    @Transactional
    public Product createProduct(Product product) {
        Product savedProduct = productRepository.save(product);
        log.info("Produto criado: {}", savedProduct.getName());
        return savedProduct;
    }
    
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }
    
    public List<Product> getAvailableProducts() {
        return productRepository.findByAvailableTrue();
    }
    
    public Product getProductById(Long id) {
        return productRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Produto não encontrado: " + id));
    }
    
    public List<Product> getProductsByCategory(String category) {
        return productRepository.findByCategory(category);
    }
    
    public List<Product> searchProducts(String name) {
        return productRepository.findByNameContainingIgnoreCase(name);
    }
    
    @Transactional
    public Product updateProduct(Long id, Product productDetails) {
        Product product = getProductById(id);
        
        product.setName(productDetails.getName());
        product.setDescription(productDetails.getDescription());
        product.setPrice(productDetails.getPrice());
        product.setCategory(productDetails.getCategory());
        product.setImageUrl(productDetails.getImageUrl());
        product.setAvailable(productDetails.getAvailable());
        
        Product updatedProduct = productRepository.save(product);
        log.info("Produto atualizado: {}", updatedProduct.getName());
        
        return updatedProduct;
    }
    
    @Transactional
    public void deleteProduct(Long id) {
        if (!productRepository.existsById(id)) {
            throw new RuntimeException("Produto não encontrado: " + id);
        }
        productRepository.deleteById(id);
        log.info("Produto {} deletado", id);
    }
    
    @Transactional
    public Product toggleAvailability(Long id) {
        Product product = getProductById(id);
        product.setAvailable(!product.getAvailable());
        Product updatedProduct = productRepository.save(product);
        log.info("Disponibilidade do produto {} alterada para {}", id, updatedProduct.getAvailable());
        return updatedProduct;
    }
}
