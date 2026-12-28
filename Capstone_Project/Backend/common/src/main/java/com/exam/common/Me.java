package com.exam.common;

import org.springframework.security.oauth2.jwt.Jwt;

/** The logged-in user, taken from the verified token. */
public record Me(Long id, String name, String role) {
    public static Me of(Jwt jwt) {
        return new Me(Long.valueOf(jwt.getSubject()), jwt.getClaimAsString("name"), jwt.getClaimAsString("role"));
    }

    public boolean isAdmin() { return "ADMIN".equals(role); }
}
