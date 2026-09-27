package org.telusko.e_commmerce_proj.mappers;

import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;
import org.telusko.e_commmerce_proj.DTOs.request.CreateProdDTO;
import org.telusko.e_commmerce_proj.DTOs.request.UpdateReqDTO;
import org.telusko.e_commmerce_proj.DTOs.response.ResponseProdDTO;
import org.telusko.e_commmerce_proj.model.Products;

@Mapper(componentModel = "spring")
//handles all the annotation processing req by map struct for product classes
public interface ProductMapper {

    Products toEntity(CreateProdDTO dto);

    ResponseProdDTO toResponseDTO(Products product);

    void updateEntity(UpdateReqDTO dto,
                      @MappingTarget Products product);
}