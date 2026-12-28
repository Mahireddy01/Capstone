package com.capstone.studentservice;

import java.util.List;
import java.util.Map;
import org.springframework.cloud.client.circuitbreaker.CircuitBreakerFactory;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class CourseInfoController {
    private final CourseClient courses;
    private final CircuitBreakerFactory<?, ?> breakers;

    public CourseInfoController(CourseClient courses, CircuitBreakerFactory<?, ?> breakers) {
        this.courses = courses;
        this.breakers = breakers;
    }

    @GetMapping("/students/courses")
    public Object availableCourses() {
        return breakers.create("courseService")
                .run(() -> (Object) courses.getCourses(), this::fallback);
    }

    private Object fallback(Throwable cause) {
        return Map.of(
                "message", "Course Service is unavailable. Please try again later.",
                "courses", List.of(),
                "reason", cause.getClass().getSimpleName());
    }
}
