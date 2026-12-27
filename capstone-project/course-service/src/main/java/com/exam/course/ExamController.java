package com.exam.course;

import com.exam.common.ApiErrors;
import com.exam.common.Me;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/exams")
public class ExamController {
    public record NewExam(@NotNull Long courseId, @NotBlank String title,
                          @Min(1) @Max(180) int durationMinutes, @Min(1) @Max(100) int passPercent) { }
    public record NewQuestion(@NotBlank String text, @NotBlank String optionA, @NotBlank String optionB,
                              @NotBlank String optionC, @NotBlank String optionD,
                              @NotNull @Pattern(regexp = "[ABCD]", message = "must be A, B, C or D") String correctOption,
                              @Min(1) @Max(100) int marks) { }

    private final ExamRepository exams;
    private final QuestionRepository questions;
    private final CourseRepository courses;
    private final EnrollmentRepository enrollments;

    public ExamController(ExamRepository exams, QuestionRepository questions,
                          CourseRepository courses, EnrollmentRepository enrollments) {
        this.exams = exams;
        this.questions = questions;
        this.courses = courses;
        this.enrollments = enrollments;
    }

    /** Lists exams without any questions or answers. */
    @GetMapping
    public List<Exam> list(@RequestParam("courseId") Long courseId, @AuthenticationPrincipal Jwt jwt) {
        Me me = Me.of(jwt);
        if ("STUDENT".equals(me.role())) {
            if (!enrollments.existsByCourseIdAndStudentId(courseId, me.id())) {
                throw ApiErrors.fail(HttpStatus.FORBIDDEN, "Enroll in the course first");
            }
        } else {
            requireOwner(courseId, me);
        }
        return exams.findByCourseId(courseId);
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','FACULTY')")
    @ResponseStatus(HttpStatus.CREATED)
    public Exam create(@Valid @RequestBody NewExam request, @AuthenticationPrincipal Jwt jwt) {
        requireOwner(request.courseId(), Me.of(jwt));
        Exam exam = new Exam();
        exam.courseId = request.courseId();
        exam.title = request.title();
        exam.durationMinutes = request.durationMinutes();
        exam.passPercent = request.passPercent();
        return exams.save(exam);
    }

    /** Includes the correct answers, so students are blocked. */
    @GetMapping("/{id}/questions")
    @PreAuthorize("hasAnyRole('ADMIN','FACULTY')")
    public List<Question> questions(@PathVariable("id") Long id, @AuthenticationPrincipal Jwt jwt) {
        requireOwner(find(id).courseId, Me.of(jwt));
        return questions.findByExamId(id);
    }

    @PostMapping("/{id}/questions")
    @PreAuthorize("hasAnyRole('ADMIN','FACULTY')")
    @ResponseStatus(HttpStatus.CREATED)
    public Question addQuestion(@PathVariable("id") Long id, @Valid @RequestBody NewQuestion request,
                                @AuthenticationPrincipal Jwt jwt) {
        requireOwner(find(id).courseId, Me.of(jwt));
        Question q = new Question();
        q.examId = id;
        q.text = request.text();
        q.optionA = request.optionA();
        q.optionB = request.optionB();
        q.optionC = request.optionC();
        q.optionD = request.optionD();
        q.correctOption = request.correctOption();
        q.marks = request.marks();
        return questions.save(q);
    }

    private Exam find(Long id) {
        return exams.findById(id).orElseThrow(() -> ApiErrors.fail(HttpStatus.NOT_FOUND, "Exam not found"));
    }

    private void requireOwner(Long courseId, Me me) {
        Course course = courses.findById(courseId)
                .orElseThrow(() -> ApiErrors.fail(HttpStatus.NOT_FOUND, "Course not found"));
        if (!me.isAdmin() && !course.facultyId.equals(me.id())) {
            throw ApiErrors.fail(HttpStatus.FORBIDDEN, "This is not your course");
        }
    }
}
