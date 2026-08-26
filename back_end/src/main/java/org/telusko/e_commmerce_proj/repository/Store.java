package org.telusko.e_commmerce_proj.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.telusko.e_commmerce_proj.model.Products;

import java.util.List;

@Repository
public interface Store extends JpaRepository<Products,Integer> {
    @Modifying
    @Query("UPDATE Products p SET p.quantity = p.quantity - :qty WHERE p.id = :id AND p.quantity >= :qty AND p.available = true")
    int decrementStock(@Param("id") Integer id, @Param("qty") int qty);

    // Atomic Stock Restore: Used when an order is cancelled
    @Modifying
    @Query("UPDATE Products p SET p.quantity = p.quantity + :qty WHERE p.id = :id")
    void incrementStock(@Param("id") Integer id, @Param("qty") int qty);

    @Query(value = "SELECT * FROM products WHERE MATCH(name, description) AGAINST(:keyword IN BOOLEAN MODE)", nativeQuery = true)
    List<Products> searchProductsFullText(@Param("keyword") String keyword);
}

