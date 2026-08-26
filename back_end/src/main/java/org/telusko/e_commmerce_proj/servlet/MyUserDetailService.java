package org.telusko.e_commmerce_proj.servlet;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.telusko.e_commmerce_proj.model.Gamers;
import org.telusko.e_commmerce_proj.repository.Login;

import java.util.List;
import java.util.Optional;

@Service
public class MyUserDetailService implements UserDetailsService {
    private static final Logger log = LoggerFactory.getLogger(MyUserDetailService.class);
    @Autowired
    Login lg;
    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Optional<Gamers> gamer=lg.findByUsername(username);


        if(gamer.isEmpty()){
            log.debug("User not found: {}", username);
            throw new UsernameNotFoundException(username);
        }
        else {
            log.debug("User authenticated: {}", username);
            return new org.springframework.security.core.userdetails.User(
                    gamer.get().getUsername(),
                    gamer.get().getPassword(),
                    List.of(new SimpleGrantedAuthority(gamer.get().getRole().name()))
            );
        }
    }
}
