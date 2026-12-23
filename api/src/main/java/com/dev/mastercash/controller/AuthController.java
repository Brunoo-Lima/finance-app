package com.dev.mastercash.controller;

import com.dev.mastercash.dto.auth.*;
import com.dev.mastercash.dto.user.UserResponseDTO;
import com.dev.mastercash.entity.User;
import com.dev.mastercash.exception.auth.InvalidRefreshTokenException;
import com.dev.mastercash.infra.security.*;
import com.dev.mastercash.repository.UserRepository;
import com.dev.mastercash.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @Autowired
    private RefreshTokenService refreshTokenService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TokenService tokenService;

    private static final long ACCESS_SECONDS = 15 * 60;
    private static final String REFRESH_PATH = "/api/v1/auth";

    @Value("${app.cookie.secure}")
    private boolean cookieSecure;

    @Value("${app.cookie.same-site}")
    private String cookieSameSite;

    @PostMapping("/login")
    public ResponseEntity<LoginResponseDTO> login(@Valid @RequestBody LoginRequestDTO body) {
        AuthResult result = authService.login(body);
        String refresh = refreshTokenService.create(result.user().id(), body.rememberMe());

        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie("access_token", result.token(), "/", ACCESS_SECONDS).toString())
                .header(HttpHeaders.SET_COOKIE, refreshCookie(refresh, body.rememberMe()).toString())
                .body(LoginResponseDTO.from(result.user()));
    }

    @PostMapping("/register")
    public ResponseEntity<UserResponseDTO> register(@Valid @RequestBody RegisterRequestDTO body) {
        AuthResult result = authService.register(body);
        String refresh = refreshTokenService.create(result.user().id(), false);

        URI uri = ServletUriComponentsBuilder.fromCurrentContextPath()
                .path("/users/{id}").buildAndExpand(result.user().id()).toUri();

        return ResponseEntity.created(uri)
                .header(HttpHeaders.SET_COOKIE, cookie("access_token", result.token(), "/", ACCESS_SECONDS).toString())
                .header(HttpHeaders.SET_COOKIE,  refreshCookie(refresh, false).toString())
                .body(result.user());
    }

    @PostMapping("/refresh")
    public ResponseEntity<Void> refresh(
            @CookieValue(name = "refresh_token", required = false) String refreshToken) {
        if (refreshToken == null) throw new InvalidRefreshTokenException();

        var issued = refreshTokenService.rotate(refreshToken);
        User user = userRepository.findById(issued.userId())
                .orElseThrow(InvalidRefreshTokenException::new);

        return ResponseEntity.noContent()
                .header(HttpHeaders.SET_COOKIE, cookie("access_token", tokenService.generateToken(user), "/", ACCESS_SECONDS).toString())
                .header(HttpHeaders.SET_COOKIE, refreshCookie( issued.rawToken(), issued.rememberMe()).toString())
                .build();
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout(
            @CookieValue(name = "refresh_token", required = false) String refreshToken) {
        if (refreshToken != null) refreshTokenService.revoke(refreshToken);

        return ResponseEntity.noContent()
                .header(HttpHeaders.SET_COOKIE, cookie("access_token", "", "/", 0).toString())
                .header(HttpHeaders.SET_COOKIE, cookie("refresh_token", "", REFRESH_PATH, 0).toString())
                .build();
    }

    private ResponseCookie cookie(String name, String value, String path, long maxAgeSeconds) {
        return ResponseCookie.from(name, value)
                .httpOnly(true)
                .secure(cookieSecure)
                .sameSite(cookieSameSite)
                .path(path)
                .maxAge(maxAgeSeconds)
                .build();
    }

    private ResponseCookie refreshCookie(String refresh, boolean rememberMe) {
        long maxAge = rememberMe ? RefreshTokenService.REMEMBER_TTL.toSeconds() : -1;
        return cookie("refresh_token", refresh, REFRESH_PATH, maxAge);
    }
}
