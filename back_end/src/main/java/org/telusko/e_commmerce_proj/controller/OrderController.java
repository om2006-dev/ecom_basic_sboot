package org.telusko.e_commmerce_proj.controller;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.telusko.e_commmerce_proj.DTOs.request.CheckoutReqDTO;
import org.telusko.e_commmerce_proj.DTOs.response.OrderRespDTO;
import org.telusko.e_commmerce_proj.servlet.OrderService;

import java.util.List;

@RestController
@RequestMapping("/orders")
@CrossOrigin
public class OrderController {

    @Autowired
    private OrderService orderService;

    @PostMapping("/checkout")
    public ResponseEntity<OrderRespDTO> checkout(
            @RequestBody @Valid CheckoutReqDTO dto,
            Authentication authentication) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(orderService.checkout(authentication.getName(), dto));
    }

    @GetMapping("/history")
    public ResponseEntity<List<OrderRespDTO>> getOrderHistory(Authentication authentication) {
        return ResponseEntity.ok(orderService.getOrderHistory(authentication.getName()));
    }

    @PostMapping("/{orderId}/cancel")
    public ResponseEntity<OrderRespDTO> cancelOrder(
            @PathVariable Integer orderId,
            Authentication authentication) {
        return ResponseEntity.ok(orderService.cancelOrder(authentication.getName(), orderId));
    }
}