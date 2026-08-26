package org.telusko.e_commmerce_proj.servlet;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.telusko.e_commmerce_proj.DTOs.request.AddToCartDTO;
import org.telusko.e_commmerce_proj.DTOs.response.CartItemRespDTO;
import org.telusko.e_commmerce_proj.DTOs.response.CartRespDTO;
import org.telusko.e_commmerce_proj.model.Cart;
import org.telusko.e_commmerce_proj.model.Cart_item;
import org.telusko.e_commmerce_proj.model.Gamers;
import org.telusko.e_commmerce_proj.model.Products;
import org.telusko.e_commmerce_proj.repository.CartItemRepository;
import org.telusko.e_commmerce_proj.repository.CartRepository;
import org.telusko.e_commmerce_proj.repository.Login;
import org.telusko.e_commmerce_proj.repository.Store;
import java.math.BigDecimal;
import java.util.ArrayList;

@Service
public class CartService {
    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final Login userRepository;
    private final Store productRepository;

    public CartService(CartRepository cartRepository, CartItemRepository cartItemRepository,
                       Login userRepository, Store productRepository) {
        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.userRepository = userRepository;
        this.productRepository = productRepository;
    }

    @Transactional
    public CartRespDTO addToCart(String username, AddToCartDTO dto) {
        Gamers user = findUser(username);
        Products product = productRepository.findById(dto.getProductId())
                .orElseThrow(() -> new RuntimeException("Product not found"));
        if (!Boolean.TRUE.equals(product.getAvailable())) {
            throw new RuntimeException("Product is unavailable");
        }
        Cart cart = cartRepository.findByUser(user).orElseGet(() -> {
            Cart newCart = new Cart();
            newCart.setUser(user);
            newCart.setItems(new ArrayList<>());
            return newCart;
        });
        Cart_item item = cart.getItems().stream()
                .filter(existing -> existing.getProduct().getId().equals(product.getId()))
                .findFirst().orElse(null);
        if (item == null) {
            item = new Cart_item();
            item.setCart(cart);
            item.setProduct(product);
            item.setQuantity(dto.getQuantity());
            cart.getItems().add(item);
        } else {
            item.setQuantity(item.getQuantity() + dto.getQuantity());
        }
        return toResponse(cartRepository.save(cart));
    }

    @Transactional(readOnly = true)
    public CartRespDTO getCart(String username) {
        Gamers user = findUser(username);
        Cart cart = cartRepository.findByUser(user)
                .orElseGet(() -> new Cart(null, user, new ArrayList<>()));
        return toResponse(cart);
    }

    @Transactional
    public CartRespDTO removeItem(String username, Integer itemId) {
        Cart cart = cartRepository.findByUser(findUser(username))
                .orElseThrow(() -> new RuntimeException("Cart is empty"));
        Cart_item item = cart.getItems().stream()
                .filter(current -> current.getId().equals(itemId)).findFirst()
                .orElseThrow(() -> new RuntimeException("Cart item not found"));
        cart.getItems().remove(item);
        cartItemRepository.delete(item);
        return toResponse(cart);
    }

    @Transactional
    public void clearCart(String username) {
        Cart cart = cartRepository.findByUser(findUser(username))
                .orElseThrow(() -> new RuntimeException("Cart is empty"));
        cart.getItems().clear();
        cartRepository.save(cart);
    }

    private Gamers findUser(String username) {
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    private CartRespDTO toResponse(Cart cart) {
        var items = new ArrayList<CartItemRespDTO>();
        BigDecimal total = BigDecimal.ZERO;
        for (Cart_item item : cart.getItems()) {
            BigDecimal subtotal = item.getProduct().getPrice()
                    .multiply(BigDecimal.valueOf(item.getQuantity()));
            items.add(new CartItemRespDTO(item.getId(), item.getProduct().getId(),
                    item.getProduct().getName(), item.getProduct().getPrice(),
                    item.getQuantity(), subtotal));
            total = total.add(subtotal);
        }
        return new CartRespDTO(cart.getId(), items, total);
    }
}
