package ecommerce.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import ecommerce.backend.entity.CustomerOrder;

public interface OrderRepository extends JpaRepository<CustomerOrder, Long> {
}