package org.telusko.e_commmerce_proj.controller;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.telusko.e_commmerce_proj.DTOs.request.CreateProdDTO;
import org.telusko.e_commmerce_proj.DTOs.request.LoginReqDTO;
import org.telusko.e_commmerce_proj.DTOs.request.RegisterReqDTO;
import org.telusko.e_commmerce_proj.DTOs.request.UpdateReqDTO;
import org.telusko.e_commmerce_proj.DTOs.response.LoginRespDTO;
import org.telusko.e_commmerce_proj.DTOs.response.ResponseProdDTO;
import org.telusko.e_commmerce_proj.DTOs.response.UserRespDTO;
import org.telusko.e_commmerce_proj.model.Gamers;
import org.telusko.e_commmerce_proj.model.Products;
import org.telusko.e_commmerce_proj.servlet.Login_service;
import org.telusko.e_commmerce_proj.servlet.ProdService;

import java.util.List;

@RestController
@CrossOrigin
public class Send_data {

    @Autowired
    private ProdService service;

    @Autowired
    private Login_service loginService;

    @PostMapping(path = "/addProduct", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ResponseProdDTO> addProducts(
            @RequestPart("product") @Valid CreateProdDTO prodDTO,
            @RequestPart("file") MultipartFile file) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.save(prodDTO, file));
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

    @PostMapping("/register")
    public ResponseEntity<UserRespDTO> register(@RequestBody @Valid RegisterReqDTO dto) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(loginService.save(dto));
    }

    @PostMapping("/auth/login")
    public ResponseEntity<LoginRespDTO> login(@RequestBody @Valid LoginReqDTO dto) {
        Gamers gamer = new Gamers();
        gamer.setUsername(dto.getUsername());
        gamer.setPassword(dto.getPassword());
        return ResponseEntity.ok(loginService.verify(gamer));
    }

    @PutMapping(path = "/update/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ResponseProdDTO> updateProducts(
            @RequestPart("Product") @Valid UpdateReqDTO p,
            @RequestPart(value = "Image", required = false) MultipartFile img,
            @PathVariable int id) {
        return ResponseEntity.ok(service.saveUpdated(p, img, id));
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Products> deleteById(@PathVariable int id) {
        if (!service.existById(id)) {
            return ResponseEntity.notFound().build();
        }
        service.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // Add this endpoint inside Send_data.java
    @GetMapping("/search")
    public ResponseEntity<List<ResponseProdDTO>> searchProducts(@RequestParam("keyword") String keyword) {
        return ResponseEntity.ok(service.searchProducts(keyword));
    }
}