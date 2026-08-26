package org.telusko.e_commmerce_proj.DTOs.request;

import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreateProdDTO {

    @NotBlank(message = "Product name cannot be empty")
    @Size(min = 3,max=200,message="Name should be of length 3-200")
    private String name;

    @NotBlank(message = "Product description cannot be empty")
    @Size(max=2000,message = "Description cannot exceed 2000 characters")
    private String description;

    @NotNull(message = "Price is required")
    @DecimalMin(value = "0.01",message = "Price cannot be zero")
    @Digits(integer = 8,fraction = 2,message = "Price format invalid(max 8 digits and max 2 decimal places)")
    private BigDecimal price;

    @NotNull(message = "Quantity cannot be null")
    @Min(value = 1, message = "Quantity should be at least 1")
    private Integer quantity;

    @JsonFormat(pattern="dd-MM-yyyy")
    private LocalDate date;
    private Boolean available=true;

}
