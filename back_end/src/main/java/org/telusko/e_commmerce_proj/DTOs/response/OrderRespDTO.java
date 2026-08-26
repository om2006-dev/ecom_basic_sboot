package org.telusko.e_commmerce_proj.DTOs.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.telusko.e_commmerce_proj.model.OrderStatus;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class OrderRespDTO {
    private Integer orderId;
    private OrderStatus status;
    private BigDecimal totalAmount;
    private String idempotencyKey;
    private LocalDateTime createdAt;
    private List<OrderItemRespDTO> items;
}