package org.telusko.e_commmerce_proj.servlet;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.telusko.e_commmerce_proj.DTOs.request.CheckoutReqDTO;
import org.telusko.e_commmerce_proj.DTOs.response.OrderItemRespDTO;
import org.telusko.e_commmerce_proj.DTOs.response.OrderRespDTO;
import org.telusko.e_commmerce_proj.model.*;
import org.telusko.e_commmerce_proj.repository.CartRepository;
import org.telusko.e_commmerce_proj.repository.Login;
import org.telusko.e_commmerce_proj.repository.OrderRepository;
import org.telusko.e_commmerce_proj.repository.Store;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private Store productRepository;

    @Autowired
    private Login loginRepository;

    @Transactional
    public OrderRespDTO checkout(String username, CheckoutReqDTO dto) {
        Gamers user = loginRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Idempotency is scoped to the authenticated user.
        Optional<Order> existingOrder = orderRepository
                .findByUserAndIdempotencyKey(user, dto.getIdempotencyKey());
        if (existingOrder.isPresent()) {
            return mapToOrderRespDTO(existingOrder.get());
        }

        Cart cart = cartRepository.findByUser(user)
                .orElseThrow(() -> new RuntimeException("Cart is empty"));

        if (cart.getItems().isEmpty()) {
            throw new RuntimeException("Cannot place order with an empty cart");
        }

        Order order = new Order();
        order.setUser(user);
        order.setIdempotencyKey(dto.getIdempotencyKey());
        order.setStatus(OrderStatus.CONFIRMED);

        BigDecimal total = BigDecimal.ZERO;

        for (Cart_item cartItem : cart.getItems()) {
            Products product = cartItem.getProduct();
            int qty = cartItem.getQuantity();

            // 2. Atomic Stock Decrement: Prevents overselling
            int updatedRows = productRepository.decrementStock(product.getId(), qty);
            if (updatedRows == 0) {
                throw new RuntimeException("Stock unavailable for product: " + product.getName());
            }

            BigDecimal itemTotal = product.getPrice().multiply(BigDecimal.valueOf(qty));
            total = total.add(itemTotal);

            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setProduct(product);
            orderItem.setQuantity(qty);
            orderItem.setPriceAtPurchase(product.getPrice());
            order.getItems().add(orderItem);
        }

        order.setTotalAmount(total);
        Order savedOrder = orderRepository.save(order);

        // 3. Clear cart after successful checkout
        cart.getItems().clear();
        cartRepository.save(cart);

        return mapToOrderRespDTO(savedOrder);
    }

    public List<OrderRespDTO> getOrderHistory(String username) {
        Gamers user = loginRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Order> orders = orderRepository.findByUserOrderByCreatedAtDesc(user);
        return orders.stream().map(this::mapToOrderRespDTO).toList();
    }

    @Transactional
    public OrderRespDTO cancelOrder(String username, Integer orderId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        if (!order.getUser().getUsername().equals(username)) {
            throw new RuntimeException("Unauthorized to cancel this order");
        }

        if (order.getStatus() == OrderStatus.CANCELLED) {
            throw new RuntimeException("Order is already cancelled");
        }

        // Restore stock atomically
        for (OrderItem item : order.getItems()) {
            productRepository.incrementStock(item.getProduct().getId(), item.getQuantity());
        }

        order.setStatus(OrderStatus.CANCELLED);
        return mapToOrderRespDTO(orderRepository.save(order));
    }

    private OrderRespDTO mapToOrderRespDTO(Order order) {
        List<OrderItemRespDTO> itemDTOs = new ArrayList<>();
        for (OrderItem item : order.getItems()) {
            BigDecimal subtotal = item.getPriceAtPurchase()
                    .multiply(BigDecimal.valueOf(item.getQuantity()));

            itemDTOs.add(new OrderItemRespDTO(
                    item.getProduct().getId(),
                    item.getProduct().getName(),
                    item.getQuantity(),
                    item.getPriceAtPurchase(),
                    subtotal
            ));
        }

        return new OrderRespDTO(
                order.getId(),
                order.getStatus(),
                order.getTotalAmount(),
                order.getIdempotencyKey(),
                order.getCreatedAt(),
                itemDTOs
        );
    }
}