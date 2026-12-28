package com.exam.marks;

import feign.FeignException;
import io.github.resilience4j.circuitbreaker.CircuitBreaker;
import io.github.resilience4j.circuitbreaker.CircuitBreakerConfig;
import io.github.resilience4j.timelimiter.TimeLimiterConfig;
import java.time.Duration;
import org.apache.kafka.clients.admin.NewTopic;
import org.slf4j.LoggerFactory;
import org.springframework.cloud.circuitbreaker.resilience4j.Resilience4JCircuitBreakerFactory;
import org.springframework.cloud.client.circuitbreaker.Customizer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.kafka.config.TopicBuilder;

@Configuration
public class Beans {
    @Bean
    NewTopic resultTopic() { return TopicBuilder.name("result-published").partitions(1).replicas(1).build(); }

    @Bean
    NewTopic registeredTopic() { return TopicBuilder.name("student-registered").partitions(1).replicas(1).build(); }

    @Bean
    Customizer<Resilience4JCircuitBreakerFactory> courseBreaker() {
        return factory -> {
            factory.configure(builder -> builder
                    .circuitBreakerConfig(CircuitBreakerConfig.custom()
                            .slidingWindowSize(5)
                            .minimumNumberOfCalls(5)
                            .failureRateThreshold(50)
                            .waitDurationInOpenState(Duration.ofSeconds(15))
                            .permittedNumberOfCallsInHalfOpenState(2)
                            .ignoreExceptions(FeignException.NotFound.class)
                            .build())
                    .timeLimiterConfig(TimeLimiterConfig.custom().timeoutDuration(Duration.ofSeconds(3)).build()),
                    "courseService");
            factory.addCircuitBreakerCustomizer(Customizer.once(
                    breaker -> breaker.getEventPublisher().onStateTransition(event ->
                            LoggerFactory.getLogger("circuit").warn("CIRCUIT {}", event.getStateTransition())),
                    CircuitBreaker::getName), "courseService");
        };
    }
}
