package com.exam.student;

import jakarta.validation.constraints.*;

public final class Dtos {
    private Dtos() { }

    public record Register(
            @NotBlank(message = "is required") String name,
            @NotBlank(message = "is required") @Email(message = "must be valid") String email,
            @NotNull @Size(min = 8, max = 60, message = "must be 8 to 60 characters") String password) { }

    public record Login(@NotBlank String email, @NotBlank String password) { }

    /** Never includes the password hash. */
    public record UserView(Long id, String name, String email, Role role) {
        static UserView of(AppUser u) { return new UserView(u.id, u.name, u.email, u.role); }
    }
}
