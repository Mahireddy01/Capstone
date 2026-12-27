package com.exam.marks;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

import com.exam.common.Me;
import java.time.Instant;
import java.util.Map;
import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.springframework.web.server.ResponseStatusException;

class AttemptServiceTest {
    private final AttemptRepository attempts = mock(AttemptRepository.class);
    private final CourseGateway courses = mock(CourseGateway.class);
    private final Events events = mock(Events.class);
    private final AttemptService service = new AttemptService(attempts, courses, events);
    private final Me student = new Me(7L, "Mahi", "STUDENT");

    private Attempt open(Instant deadline) {
        Attempt a = new Attempt();
        a.id = 1L;
        a.studentId = 7L;
        a.answerKey = "1:A:10";
        a.passPercent = 40;
        a.deadline = deadline;
        when(attempts.findById(1L)).thenReturn(Optional.of(a));
        when(attempts.save(any())).thenAnswer(call -> call.getArgument(0));
        return a;
    }

    @Test
    void scoresOnTimeSubmissionWithoutCallingCourseService() {
        open(Instant.now().plusSeconds(60));
        assertEquals(10, service.submit(1L, Map.of(1L, "A"), student).score);
        verifyNoInteractions(courses);
        verify(events).resultPublished(any());
    }

    @Test
    void lateSubmissionScoresZero() {
        open(Instant.now().minusSeconds(120));
        assertEquals(0, service.submit(1L, Map.of(1L, "A"), student).score);
    }

    @Test
    void cannotSubmitTwice() {
        open(Instant.now().plusSeconds(60)).submittedAt = Instant.now();
        assertThrows(ResponseStatusException.class, () -> service.submit(1L, Map.of(), student));
    }

    @Test
    void cannotSubmitSomeoneElsesAttempt() {
        open(Instant.now().plusSeconds(60)).studentId = 8L;
        assertThrows(ResponseStatusException.class, () -> service.submit(1L, Map.of(), student));
    }
}
