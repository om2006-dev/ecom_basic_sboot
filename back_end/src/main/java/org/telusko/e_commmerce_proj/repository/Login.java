package org.telusko.e_commmerce_proj.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.telusko.e_commmerce_proj.model.Gamers;

import java.util.Optional;

public interface Login extends JpaRepository<Gamers,Integer> {
    Optional<Gamers> findByUsername(String username);
}
