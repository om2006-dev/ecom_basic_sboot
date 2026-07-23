package org.telusko.e_commmerce_proj.model;


import com.fasterxml.jackson.annotation.JsonFormat;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Products {

    @Id
    private int id;
    private String name;
    private String description;
    private BigDecimal price;
    private int quantity;
    @JsonFormat(pattern="dd-MM-yyyy")
    private LocalDate date;
    private Boolean available=true;
    private String imageName;
    private String imageType;
    @Lob
    private byte[] image;
}
