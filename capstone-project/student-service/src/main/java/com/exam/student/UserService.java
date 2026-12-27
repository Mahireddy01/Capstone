package com.exam.student;

import com.exam.common.ApiErrors;
import java.util.Locale;
import java.util.Map;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import tools.jackson.databind.ObjectMapper;

@Service
public class UserService {
    private static final Logger log = LoggerFactory.getLogger(UserService.class);
    private final UserRepository users;
    private final PasswordEncoder encoder;
    private final KafkaTemplate<String, String> kafka;
    private final ObjectMapper mapper;

    public UserService(UserRepository users, PasswordEncoder encoder,
                       KafkaTemplate<String, String> kafka, ObjectMapper mapper) {
        this.users = users;
        this.encoder = encoder;
        this.kafka = kafka;
        this.mapper = mapper;
    }

    public AppUser create(Dtos.Register request, Role role) {
        String email = request.email().trim().toLowerCase(Locale.ROOT);
        if (users.existsByEmail(email)) {
            throw ApiErrors.fail(HttpStatus.CONFLICT, "That email is already registered");
        }
        AppUser user = new AppUser();
        user.name = request.name().trim();
        user.email = email;
        user.passwordHash = encoder.encode(request.password());
        user.role = role;
        AppUser saved = users.save(user);
        if (role == Role.STUDENT) publishRegistered(saved);
        return saved;
    }

    public AppUser authenticate(Dtos.Login request) {
        return users.findByEmail(request.email().trim().toLowerCase(Locale.ROOT))
                .filter(u -> encoder.matches(request.password(), u.passwordHash))
                .orElseThrow(() -> ApiErrors.fail(HttpStatus.UNAUTHORIZED, "Wrong email or password"));
    }

    private void publishRegistered(AppUser user) {
        String event = mapper.writeValueAsString(Map.of("studentId", user.id, "name", user.name));
        try {
            kafka.send("student-registered", String.valueOf(user.id), event)
                    .whenComplete((result, error) -> {
                        if (error != null) log.error("student-registered not delivered for {}", user.id, error);
                    });
        } catch (RuntimeException e) {
            log.error("Kafka unavailable; student {} is saved without an event", user.id, e);
        }
    }
}
