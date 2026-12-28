package com.exam.marks;

import java.util.Map;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Component;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

@Component
public class Events {
    private static final Logger log = LoggerFactory.getLogger(Events.class);
    private final KafkaTemplate<String, String> kafka;
    private final ObjectMapper mapper;
    private final NotificationRepository notifications;

    public Events(KafkaTemplate<String, String> kafka, ObjectMapper mapper, NotificationRepository notifications) {
        this.kafka = kafka;
        this.mapper = mapper;
        this.notifications = notifications;
    }

    public void resultPublished(Attempt a) {
        String event = mapper.writeValueAsString(Map.of("attemptId", a.id, "studentId", a.studentId,
                "exam", a.examTitle, "score", a.score, "total", a.total));
        try {
            kafka.send("result-published", String.valueOf(a.studentId), event)
                    .whenComplete((result, error) -> {
                        if (error != null) log.error("result-published not delivered for {}", a.id, error);
                    });
        } catch (RuntimeException e) {
            log.error("Kafka unavailable; result {} is saved without an event", a.id, e);
        }
    }

    @KafkaListener(topics = "student-registered")
    public void onStudentRegistered(String event) {
        JsonNode node = mapper.readTree(event);
        long id = node.get("studentId").asLong();
        save("registered-" + id, id, "Welcome, " + node.get("name").asString() + "! Your account is ready.");
    }

    @KafkaListener(topics = "result-published")
    public void onResultPublished(String event) {
        JsonNode node = mapper.readTree(event);
        int score = node.get("score").asInt();
        save("result-" + node.get("attemptId").asLong() + "-" + score, node.get("studentId").asLong(),
                "Result for " + node.get("exam").asString() + ": " + score + "/" + node.get("total").asInt());
    }

    // The unique event key means a repeated message does not create a duplicate.
    private void save(String key, long userId, String message) {
        if (notifications.existsByEventKey(key)) return;
        Notification n = new Notification();
        n.eventKey = key;
        n.userId = userId;
        n.message = message;
        notifications.save(n);
        log.info("NOTIFICATION for user {}: {}", userId, message);
    }
}
