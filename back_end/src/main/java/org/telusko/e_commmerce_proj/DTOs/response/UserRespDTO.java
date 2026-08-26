package org.telusko.e_commmerce_proj.DTOs.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.telusko.e_commmerce_proj.model.Role;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserRespDTO {

    private Integer id;

    private String username;

    private Role role;
}