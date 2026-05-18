package ecommerce.backend.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import ecommerce.backend.entity.Product;
import ecommerce.backend.repository.ProductRepository;

@Component
public class DataSeeder implements CommandLineRunner {

    private final ProductRepository productRepository;

    public DataSeeder(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    @Override
    public void run(String... args) {

        if(productRepository.count() == 0) {

            productRepository.save(
                new Product(
                    "Sony Headphones",
                    "Electronics",
                    24999.0,
                    29999.0,
                    4.8,
                    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
                )
            );

            productRepository.save(
                new Product(
                    "Nike Shoes",
                    "Shoes",
                    7999.0,
                    9999.0,
                    4.5,
                    "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
                )
            );
        }
    }
}