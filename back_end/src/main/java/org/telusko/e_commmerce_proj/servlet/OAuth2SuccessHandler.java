package org.telusko.e_commmerce_proj.servlet;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;
import org.telusko.e_commmerce_proj.model.Gamers;
import org.telusko.e_commmerce_proj.model.Role;
import org.telusko.e_commmerce_proj.repository.Login;

import java.io.IOException;

@Component
@RequiredArgsConstructor
public class OAuth2SuccessHandler implements AuthenticationSuccessHandler {

    private final Login login;

    private final JwtService jwtService;

    @Value("${app.frontend-url}")
    private String frontendUrl;

    @Override
    public void onAuthenticationSuccess(
            HttpServletRequest request,
            HttpServletResponse response,
            Authentication authentication)
            throws IOException {

        OAuth2User oAuth2User = (OAuth2User) authentication.getPrincipal();

        String email = oAuth2User.getAttribute("email");

        Gamers user = login.findByUsername(email)
                .orElseGet(() -> {

                    Gamers newUser = new Gamers();

                    newUser.setUsername(email);

                    newUser.setPassword("");

                    newUser.setRole(Role.ROLE_USER);

                    return login.save(newUser);
                });

        String token = jwtService.JwtToken(
                user.getUsername(),
                user.getRole()
        );

        response.sendRedirect(
                frontendUrl.replaceAll("/+$", "") + "/oauth-success?token=" + token
        );
    }
}