package org.telusko.e_commmerce_proj.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.telusko.e_commmerce_proj.model.Cart;
import org.telusko.e_commmerce_proj.model.Gamers;

import java.util.Optional;

@Repository
public interface CartRepository extends JpaRepository<Cart, Integer> {

    // Finds the active cart for a specific Gamers user object
    Optional<Cart> findByUser(Gamers user);

    // Finds the active cart using the user's ID
    Optional<Cart> findByUserId(Integer userId);
}