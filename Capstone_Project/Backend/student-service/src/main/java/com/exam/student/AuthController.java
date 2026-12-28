package com.exam.student;

import com.exam.common.ApiErrors;
import com.exam.common.Me;
import com.exam.common.SecurityConfig;
import jakarta.validation.Valid;
import java.time.Duration;
import java.time.Instant;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private static final Duration LIFETIME = Duration.ofHours(2);
    private final UserService service;
    private final UserRepository users;
    private final JwtEncoder encoder;

    public AuthController(UserService service, UserRepository users, JwtEncoder encoder) {
        this.service = service;
        this.users = users;
        this.encoder = encoder;
    }

    /** Public registration always creates a STUDENT. */
    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public Dtos.UserView register(@Valid @RequestBody Dtos.Register request) {
        return Dtos.UserView.of(service.create(request, Role.STUDENT));
    }

    @PostMapping("/login")
    public ResponseEntity<Dtos.UserView> login(@Valid @RequestBody Dtos.Login request) {
        AppUser user = service.authenticate(request);
        Instant now = Instant.now();
        JwtClaimsSet claims = JwtClaimsSet.builder()
                .subject(String.valueOf(user.id))
                .claim("name", user.name)
                .claim("role", user.role.name())
                .issuedAt(now)
                .expiresAt(now.plus(LIFETIME))
                .build();
        JwsHeader header = JwsHeader.with(MacAlgorithm.HS256).build();
        String token = encoder.encode(JwtEncoderParameters.from(header, claims)).getTokenValue();
        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie(token, LIFETIME))
                .body(Dtos.UserView.of(user));
    }

    @PostMapping("/logout")
    public ResponseEntity<Void> logout() {
        return ResponseEntity.noContent().header(HttpHeaders.SET_COOKIE, cookie("", Duration.ZERO)).build();
    }

    @GetMapping("/me")
    public Dtos.UserView me(@AuthenticationPrincipal Jwt jwt) {
        return users.findById(Me.of(jwt).id()).map(Dtos.UserView::of)
                .orElseThrow(() -> ApiErrors.fail(HttpStatus.UNAUTHORIZED, "Account not found"));
    }

    // JavaScript cannot read an HttpOnly cookie. Add secure(true) when served over HTTPS.
    private String cookie(String value, Duration age) {
        return ResponseCookie.from(SecurityConfig.COOKIE, value)
                .httpOnly(true).sameSite("Strict").path("/").maxAge(age).build().toString();
    }
}
