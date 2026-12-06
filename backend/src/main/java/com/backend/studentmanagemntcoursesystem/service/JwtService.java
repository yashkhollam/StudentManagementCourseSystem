// package com.backend.studentmanagemntcoursesystem.service;
// import java.util.Date;
// import javax.crypto.SecretKey;
// import org.springframework.beans.factory.annotation.Value;
// import org.springframework.stereotype.Service;

// import com.backend.studentmanagemntcoursesystem.entity.User;
// import io.jsonwebtoken.Claims;
// import io.jsonwebtoken.Jwts;
// import io.jsonwebtoken.io.Decoders;
// import io.jsonwebtoken.security.Keys;
// import java.nio.charset.StandardCharsets;

// @Service 
// public class JwtService {
//        @Value("$jwt.secret") 
//     private String secretKey;




// private SecretKey getSigningKey() {
//     byte[] keyBytes = secretKey.getBytes(StandardCharsets.UTF_8);
//     return Keys.hmacShaKeyFor(keyBytes);
// }

// public String generateToken(User user) {

//     return Jwts.builder()
//             .subject(user.getEmail())
//             .claim("role", user.getRole().name())
//             .issuedAt(new Date())
//             .expiration(new Date(System.currentTimeMillis() + 1000 * 60 * 60))
//             .signWith(getSigningKey())
//             .compact();
// }


// public Claims extractAllClaims(String token) {
//     return Jwts.parser()
//             .verifyWith(getSigningKey())
//             .build()
//             .parseSignedClaims(token)
//             .getPayload();
// }


// public String extractEmail(String token) {
//     return extractAllClaims(token).getSubject();
// }


// public boolean isTokenValid(String token, User user) {
//     final String email = extractEmail(token);

//     return email.equals(user.getEmail())
//             && extractAllClaims(token).getExpiration().after(new Date());
// }

// }



////////////////////////
/// 

package com.backend.studentmanagemntcoursesystem.service;

import com.backend.studentmanagemntcoursesystem.entity.User;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;

@Service
public class JwtService {

    @Value("${jwt.secret}")
    private String secretKey;

    private SecretKey getSigningKey() {
        byte[] keyBytes = secretKey.getBytes(StandardCharsets.UTF_8);
        return Keys.hmacShaKeyFor(keyBytes);
    }

    public String generateToken(User user) {

        return Jwts.builder()
                .subject(user.getEmail())
                .claim("role", user.getRole().name())
                .issuedAt(new Date())
                .expiration(new Date(System.currentTimeMillis() + 1000 * 60 * 60))
                .signWith(getSigningKey())
                .compact();
    }

    public Claims extractAllClaims(String token) {

        return Jwts.parser()
                .verifyWith(getSigningKey())
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    public String extractEmail(String token) {
        return extractAllClaims(token).getSubject();
    }

    public boolean isTokenValid(String token, User user) {

        Claims claims = extractAllClaims(token);

        return claims.getSubject().equals(user.getEmail())
                && claims.getExpiration().after(new Date());
    }
}