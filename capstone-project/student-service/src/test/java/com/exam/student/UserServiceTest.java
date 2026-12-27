package com.exam.student;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

import java.util.concurrent.CompletableFuture;
import org.junit.jupiter.api.Test;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.server.ResponseStatusException;
import tools.jackson.databind.json.JsonMapper;

@SuppressWarnings("unchecked")
class UserServiceTest {
    private final UserRepository users = mock(UserRepository.class);
    private final KafkaTemplate<String, String> kafka = mock(KafkaTemplate.class);
    private final UserService service =
            new UserService(users, new BCryptPasswordEncoder(), kafka, JsonMapper.builder().build());
    private final Dtos.Register request = new Dtos.Register("Mahi", "Mahi@Example.com", "secret123");

    @Test
    void registersStudentWithHashedPasswordAndPublishesEvent() {
        when(users.save(any())).thenAnswer(call -> {
            AppUser u = call.getArgument(0);
            u.id = 5L;
            return u;
        });
        when(kafka.send(anyString(), anyString(), anyString())).thenReturn(new CompletableFuture<>());

        AppUser saved = service.create(request, Role.STUDENT);

        assertEquals("mahi@example.com", saved.email);
        assertNotEquals("secret123", saved.passwordHash);
        verify(kafka).send(eq("student-registered"), eq("5"), anyString());
    }

    @Test
    void rejectsDuplicateEmail() {
        when(users.existsByEmail("mahi@example.com")).thenReturn(true);

        assertThrows(ResponseStatusException.class, () -> service.create(request, Role.STUDENT));
        verify(users, never()).save(any());
    }

}
