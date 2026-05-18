package ecommerce.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import ecommerce.backend.entity.CartItem;

public interface CartRepository extends JpaRepository<CartItem, Long> {
}