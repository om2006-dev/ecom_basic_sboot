package org.telusko.e_commmerce_proj.Servlet;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.multipart.MultipartFile;
import org.telusko.e_commmerce_proj.model.Products;
import org.telusko.e_commmerce_proj.repository.store;

import java.io.IOException;
import java.util.List;
import java.util.Optional;

@org.springframework.stereotype.Service
public class ProdService {

    @Autowired
    private store repository;

    public Products save(Products p, MultipartFile img) {
        p.setImageName(img.getOriginalFilename());
        p.setImageType(img.getContentType());
        try {
            p.setImage(img.getBytes());
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
       return repository.save(p);
    }

    public Products getProduct(int id) {
        Optional<Products> p=repository.findById(id);
        return p.orElse(null);
    }

    public List<Products> getAll() {
        return repository.findAll();
    }
}
