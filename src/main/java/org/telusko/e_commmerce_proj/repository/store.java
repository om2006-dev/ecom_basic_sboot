package org.telusko.e_commmerce_proj.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.telusko.e_commmerce_proj.model.Products;

@Repository
public interface store extends JpaRepository<Products,Integer> {
}
