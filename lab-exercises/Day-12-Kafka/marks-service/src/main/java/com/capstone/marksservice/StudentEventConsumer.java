package com.capstone.marksservice;

import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class StudentEventConsumer {
    private static final Logger log = LoggerFactory.getLogger(StudentEventConsumer.class);
    private final List<String> received = new CopyOnWriteArrayList<>();

    @KafkaListener(topics = "student-events")
    public void onStudentEvent(String event) {
        log.info("RECEIVED EVENT: {}", event);
        received.add(event);
    }

    @GetMapping("/marks/events")
    public List<String> events() { return received; }
}
