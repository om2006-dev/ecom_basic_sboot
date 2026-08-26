package org.telusko.e_commmerce_proj.controller;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.telusko.e_commmerce_proj.DTOs.request.AddToCartDTO;
import org.telusko.e_commmerce_proj.DTOs.response.CartRespDTO;
import org.telusko.e_commmerce_proj.servlet.CartService;

@RestController
@RequestMapping("/cart")
@CrossOrigin
public class CartController {

    @Autowired
    private CartService cartService;

    // POST /cart/add -> Add item to user's cart
    @PostMapping("/add")
    public ResponseEntity<CartRespDTO> addToCart(
            @RequestBody @Valid AddToCartDTO dto,
            Authentication authentication) {
        return ResponseEntity.ok(cartService.addToCart(authentication.getName(), dto));
    }

    // GET /cart -> Fetch user's active cart
    @GetMapping
    public ResponseEntity<CartRespDTO> getCart(Authentication authentication) {
        return ResponseEntity.ok(cartService.getCart(authentication.getName()));
    }

    // DELETE /cart/items/{itemId} -> Remove single item from cart
    @DeleteMapping("/items/{itemId}")
    public ResponseEntity<CartRespDTO> removeItem(
            @PathVariable Integer itemId,
            Authentication authentication) {
        return ResponseEntity.ok(cartService.removeItem(authentication.getName(), itemId));
    }

    // DELETE /cart/clear -> Empty entire cart
    @DeleteMapping("/clear")
    public ResponseEntity<Void> clearCart(Authentication authentication) {
        cartService.clearCart(authentication.getName());
        return ResponseEntity.noContent().build();
    }
}