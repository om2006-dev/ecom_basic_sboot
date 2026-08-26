package org.telusko.e_commmerce_proj.DTOs.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CheckoutReqDTO {

    @NotBlank(message = "Idempotency key is required to prevent duplicate orders")
    private String idempotencyKey;
}