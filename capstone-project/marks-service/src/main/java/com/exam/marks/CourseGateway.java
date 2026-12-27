package com.exam.marks;

import com.exam.common.ApiErrors;
import feign.FeignException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.client.circuitbreaker.CircuitBreakerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;

/** All calls to course-service go through the circuit breaker. */
@Component
public class CourseGateway {
    private final CourseClient client;
    private final CircuitBreakerFactory<?, ?> breakers;
    private final String key;

    public CourseGateway(CourseClient client, CircuitBreakerFactory<?, ?> breakers,
                         @Value("${app.internal-key}") String key) {
        this.client = client;
        this.breakers = breakers;
        this.key = key;
    }

    public ExamPaper paper(Long examId, Long studentId) {
        return breakers.create("courseService").run(() -> client.paper(examId, studentId, key), this::fallback);
    }

    private ExamPaper fallback(Throwable cause) {
        if (cause instanceof FeignException.NotFound) {
            throw ApiErrors.fail(HttpStatus.NOT_FOUND, "Exam not found");
        }
        throw ApiErrors.fail(HttpStatus.SERVICE_UNAVAILABLE,
                "Course Service is unavailable. Please try again shortly.");
    }
}
