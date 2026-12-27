package com.exam.marks;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "notifications")
public class Notification {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    @Column(name = "event_key", nullable = false, unique = true)
    public String eventKey;
    @Column(name = "user_id", nullable = false)
    public Long userId;
    @Column(nullable = false)
    public String message;
    @Column(name = "created_at")
    public Instant createdAt = Instant.now();
}
