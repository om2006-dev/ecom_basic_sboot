package org.telusko.e_commmerce_proj.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.telusko.e_commmerce_proj.model.Gamers;
import org.telusko.e_commmerce_proj.model.Order;

import java.util.List;
import java.util.Optional;

@Repository
public interface OrderRepository extends JpaRepository<Order, Integer> {
    List<Order> findByUserOrderByCreatedAtDesc(Gamers user);
    Optional<Order> findByUserAndIdempotencyKey(Gamers user, String idempotencyKey);
}