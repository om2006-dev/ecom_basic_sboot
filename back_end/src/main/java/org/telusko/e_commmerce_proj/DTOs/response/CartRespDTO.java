package org.telusko.e_commmerce_proj.DTOs.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CartRespDTO {
    private Integer cartId;
    private List<CartItemRespDTO> items;
    private BigDecimal totalAmount;
}
