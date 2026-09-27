package org.telusko.e_commmerce_proj.servlet;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.telusko.e_commmerce_proj.DTOs.request.RegisterReqDTO;
import org.telusko.e_commmerce_proj.DTOs.response.LoginRespDTO;
import org.telusko.e_commmerce_proj.DTOs.response.UserRespDTO;
import org.telusko.e_commmerce_proj.mappers.UserMapper;
import org.telusko.e_commmerce_proj.model.Gamers;
import org.telusko.e_commmerce_proj.model.Role;
import org.telusko.e_commmerce_proj.repository.Login;

@Service
public class Login_service {

    @Autowired
    private Login loginservice;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
            private UserMapper UserMapper;


    BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public UserRespDTO  save(RegisterReqDTO dto) {

        Gamers gamer = UserMapper.toEntity(dto);
        
            gamer.setRole(Role.ROLE_USER);
        

        gamer.setPassword(
                encoder.encode(gamer.getPassword())
        );

        Gamers savedUser = loginservice.save(gamer);

        return UserMapper.toResponseDTO(savedUser);
    }

    public LoginRespDTO verify(Gamers gamers)
    {
        Authentication authentication =

                authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(gamers.getUsername(),gamers.getPassword()));

        Gamers dbUser = loginservice.findByUsername(gamers.getUsername())
                .orElseThrow();
          String token=jwtService.JwtToken(
                dbUser.getUsername(),
                dbUser.getRole()
        );
        return new LoginRespDTO(token);
    }
}
