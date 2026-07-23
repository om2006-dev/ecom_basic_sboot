package org.telusko.e_commmerce_proj.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.telusko.e_commmerce_proj.Servlet.ProdService;
import org.telusko.e_commmerce_proj.model.Products;

import java.util.List;

@RestController
@CrossOrigin
public class send_data {

    @Autowired
    private ProdService service;

    @PostMapping(path = "/addProduct", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Products> addProducts(
            @RequestPart("product") Products p,
            @RequestPart("file") MultipartFile file) throws Exception {
        try {
            Products ans = service.save(p, file);
            return ResponseEntity.status(HttpStatus.CREATED).body(ans);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/getProduct/{id}")
    public ResponseEntity<Products> getProducts(@PathVariable int id) {
        Products p = service.getProduct(id);
        if (p == null) return ResponseEntity.notFound().build();
        return ResponseEntity.status(HttpStatus.OK).body(p);
    }

    @GetMapping("/getall")
    public ResponseEntity<List<Products>> allProducts() {
        List<Products> all = service.getAll();
        return ResponseEntity.status(HttpStatus.OK).body(all);
    }
}