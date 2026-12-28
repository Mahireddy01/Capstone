package com.exam.marks;

import com.exam.common.ApiErrors;
import com.exam.common.Me;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

@Service
public class AttemptService {
    private static final int GRACE_SECONDS = 15;

    /** What the student sees: no correct answers. */
    public record QuestionView(Long id, String text, String optionA, String optionB, String optionC,
                               String optionD, int marks) { }
    public record Started(Long attemptId, String title, long secondsLeft, List<QuestionView> questions) { }

    private final AttemptRepository attempts;
    private final CourseGateway courses;
    private final Events events;

    public AttemptService(AttemptRepository attempts, CourseGateway courses, Events events) {
        this.attempts = attempts;
        this.courses = courses;
        this.events = events;
    }

    public Started start(Long examId, Me me) {
        Attempt attempt = attempts.findByExamIdAndStudentId(examId, me.id()).orElse(null);
        if (attempt != null && attempt.submittedAt != null) {
            throw ApiErrors.fail(HttpStatus.CONFLICT, "You have already taken this exam");
        }
        ExamPaper paper = courses.paper(examId, me.id());
        if (!paper.enrolled()) throw ApiErrors.fail(HttpStatus.FORBIDDEN, "Enroll in the course first");
        if (paper.questions().isEmpty()) throw ApiErrors.fail(HttpStatus.BAD_REQUEST, "This exam has no questions yet");
        if (attempt == null) {
            attempt = new Attempt();
            attempt.examId = examId;
            attempt.studentId = me.id();
            attempt.studentName = me.name();
            attempt.facultyId = paper.facultyId();
            attempt.examTitle = paper.title();
            attempt.passPercent = paper.passPercent();
            attempt.answerKey = Scoring.key(paper.questions());
            attempt.deadline = Instant.now().plusSeconds(paper.durationMinutes() * 60L);
            attempt = attempts.save(attempt);
        }
        String key = ";" + attempt.answerKey;
        List<QuestionView> views = paper.questions().stream()
                .filter(q -> key.contains(";" + q.id() + ":"))
                .map(q -> new QuestionView(q.id(), q.text(), q.optionA(), q.optionB(), q.optionC(), q.optionD(), q.marks()))
                .toList();
        long left = Math.max(0, attempt.deadline.getEpochSecond() - Instant.now().getEpochSecond());
        return new Started(attempt.id, attempt.examTitle, left, views);
    }

    public Attempt submit(Long attemptId, Map<Long, String> answers, Me me) {
        Attempt attempt = attempts.findById(attemptId)
                .filter(a -> a.studentId.equals(me.id()))
                .orElseThrow(() -> ApiErrors.fail(HttpStatus.NOT_FOUND, "Attempt not found"));
        if (attempt.submittedAt != null) throw ApiErrors.fail(HttpStatus.CONFLICT, "Already submitted");
        Instant now = Instant.now();
        // Answers arriving after the deadline (plus a small network allowance) earn nothing.
        boolean late = now.isAfter(attempt.deadline.plusSeconds(GRACE_SECONDS));
        Scoring.Result result = Scoring.score(attempt.answerKey, late ? Map.of() : answers, attempt.passPercent);
        attempt.submittedAt = now;
        attempt.score = result.score();
        attempt.total = result.total();
        attempt.passed = result.passed();
        Attempt saved = attempts.save(attempt);
        events.resultPublished(saved);
        return saved;
    }
}
