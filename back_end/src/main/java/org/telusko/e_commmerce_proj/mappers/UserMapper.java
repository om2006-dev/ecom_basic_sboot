package org.telusko.e_commmerce_proj.mappers;

import org.mapstruct.Mapper;
import org.telusko.e_commmerce_proj.DTOs.request.RegisterReqDTO;
import org.telusko.e_commmerce_proj.DTOs.response.UserRespDTO;
import org.telusko.e_commmerce_proj.model.Gamers;

@Mapper(componentModel = "spring")
public interface UserMapper {

    Gamers toEntity(RegisterReqDTO dto);

    UserRespDTO toResponseDTO(Gamers gamers);
}