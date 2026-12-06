package com.backend.studentmanagemntcoursesystem.Filter;

import com.backend.studentmanagemntcoursesystem.entity.User;
import com.backend.studentmanagemntcoursesystem.repository.UserRepository;
import com.backend.studentmanagemntcoursesystem.service.JwtService;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final UserRepository userRepository;

    public JwtAuthenticationFilter(
            JwtService jwtService,
            UserRepository userRepository) {

        this.jwtService = jwtService;
        this.userRepository = userRepository;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        String token = null;

        // 1. Get cookies from request
        Cookie[] cookies = request.getCookies();

        // 2. Find JWT cookie
        if (cookies != null) {
            for (Cookie cookie : cookies) {

                if (cookie.getName().equals("token")) {
                    token = cookie.getValue();
                    break;
                }
            }
        }

        // 3. Check whether token exists
        if (token != null &&
                SecurityContextHolder.getContext().getAuthentication() == null) {

            try {
                // 4. Extract email from JWT
                String email = jwtService.extractEmail(token);

                // 5. Find user in database
                User user = userRepository.findByEmail(email).orElse(null);

                if (user != null && jwtService.isTokenValid(token, user)) {

                    // 6. Create authentication object
                    UsernamePasswordAuthenticationToken authentication =
                            new UsernamePasswordAuthenticationToken(
                                    user.getEmail(),
                                    null,
                                    java.util.List.of(
                                            new org.springframework.security.core.authority.SimpleGrantedAuthority(
                                                    "ROLE_" + user.getRole().name()
                                            )
                                    )
                            );

                    authentication.setDetails(
                            new WebAuthenticationDetailsSource()
                                    .buildDetails(request)
                    );

                    // 7. Store authentication in SecurityContext
                    SecurityContextHolder.getContext()
                            .setAuthentication(authentication);

                    // 8. JWT DEBUG
                    System.out.println("========== JWT DEBUG ==========");
                    System.out.println("Email: " + user.getEmail());
                    System.out.println("Role: " + user.getRole());
                    System.out.println("Authorities: " +
                            SecurityContextHolder.getContext()
                                    .getAuthentication().getAuthorities());
                    System.out.println("Request URI: " + request.getRequestURI());
                    System.out.println("Request Method: " + request.getMethod());
                    System.out.println("================================");

                } else {
                    System.out.println("JWT DEBUG: User not found or token invalid");
                }

            } catch (Exception e) {
                System.out.println("JWT DEBUG ERROR: " + e.getMessage());
                SecurityContextHolder.clearContext();
            }

        } else {
            System.out.println("JWT DEBUG: No token found or authentication already exists");
            System.out.println("Request URI: " + request.getRequestURI());
            System.out.println("Request Method: " + request.getMethod());
        }

        // 9. Continue filter chain
        filterChain.doFilter(request, response);
    }
}