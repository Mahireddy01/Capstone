package com.exam.marks;

import com.exam.common.ApiErrors;
import com.exam.common.Me;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class MarksController {
    public record Start(@NotNull Long examId) { }
    public record Submit(@NotNull Map<Long, String> answers) { }
    public record Correction(@Min(0) int score) { }
    /** The answer key is never part of a response. */
    public record ResultView(Long id, Long studentId, String studentName, String examTitle, int score, int total,
                             boolean passed, Instant submittedAt) {
        static ResultView of(Attempt a) {
            return new ResultView(a.id, a.studentId, a.studentName, a.examTitle, a.score, a.total, a.passed, a.submittedAt);
        }
    }

    private final AttemptService service;
    private final AttemptRepository attempts;
    private final NotificationRepository notifications;
    private final Events events;

    public MarksController(AttemptService service, AttemptRepository attempts,
                           NotificationRepository notifications, Events events) {
        this.service = service;
        this.attempts = attempts;
        this.notifications = notifications;
        this.events = events;
    }

    @PostMapping("/marks/attempts")
    @PreAuthorize("hasRole('STUDENT')")
    public AttemptService.Started start(@Valid @RequestBody Start request, @AuthenticationPrincipal Jwt jwt) {
        return service.start(request.examId(), Me.of(jwt));
    }

    @PostMapping("/marks/attempts/{id}/submit")
    @PreAuthorize("hasRole('STUDENT')")
    public ResultView submit(@PathVariable("id") Long id, @Valid @RequestBody Submit request,
                             @AuthenticationPrincipal Jwt jwt) {
        return ResultView.of(service.submit(id, request.answers(), Me.of(jwt)));
    }

    @GetMapping("/marks/results")
    public List<ResultView> results(@AuthenticationPrincipal Jwt jwt) {
        Me me = Me.of(jwt);
        List<Attempt> found = switch (me.role()) {
            case "ADMIN" -> attempts.findBySubmittedAtNotNull();
            case "FACULTY" -> attempts.findByFacultyIdAndSubmittedAtNotNull(me.id());
            default -> attempts.findByStudentIdAndSubmittedAtNotNull(me.id());
        };
        return found.stream().map(ResultView::of).toList();
    }

    @PutMapping("/marks/results/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','FACULTY')")
    public ResultView correct(@PathVariable("id") Long id, @Valid @RequestBody Correction request,
                              @AuthenticationPrincipal Jwt jwt) {
        Me me = Me.of(jwt);
        Attempt a = attempts.findById(id).filter(x -> x.submittedAt != null)
                .orElseThrow(() -> ApiErrors.fail(HttpStatus.NOT_FOUND, "Result not found"));
        if (!me.isAdmin() && !a.facultyId.equals(me.id())) {
            throw ApiErrors.fail(HttpStatus.FORBIDDEN, "This is not your course");
        }
        if (request.score() > a.total) {
            throw ApiErrors.fail(HttpStatus.BAD_REQUEST, "Score cannot exceed " + a.total);
        }
        a.score = request.score();
        a.passed = a.score * 100 >= a.passPercent * a.total;
        Attempt saved = attempts.save(a);
        events.resultPublished(saved);
        return ResultView.of(saved);
    }

    /** Top students by average score, visible to every logged-in user. */
    @GetMapping("/marks/leaderboard")
    public List<Leaderboard.Entry> leaderboard() {
        return Leaderboard.rank(attempts.findBySubmittedAtNotNull(), 10);
    }

    @GetMapping("/notifications")
    public List<Notification> notifications(@AuthenticationPrincipal Jwt jwt) {
        return notifications.findByUserIdOrderByCreatedAtDesc(Me.of(jwt).id());
    }
}
