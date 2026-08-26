package org.telusko.e_commmerce_proj.DTOs.response;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ResponseProdDTO {

    private Integer id;

    private String name;

    private String description;

    private BigDecimal price;

    private int quantity;

    @JsonFormat(pattern = "dd-MM-yyyy")
    private LocalDate date;

    private Boolean available;
}