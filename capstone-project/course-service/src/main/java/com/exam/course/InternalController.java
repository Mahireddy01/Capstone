package com.exam.course;

import com.exam.common.ApiErrors;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.List;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

/** Used only by marks-service. The gateway has no route to /internal. */
@RestController
public class InternalController {
    public record Paper(Long examId, Long courseId, Long facultyId, String title, int durationMinutes,
                        int passPercent, boolean enrolled, List<Question> questions) { }

    private final ExamRepository exams;
    private final QuestionRepository questions;
    private final CourseRepository courses;
    private final EnrollmentRepository enrollments;
    private final byte[] key;

    public InternalController(ExamRepository exams, QuestionRepository questions, CourseRepository courses,
                              EnrollmentRepository enrollments, @Value("${app.internal-key}") String key) {
        this.exams = exams;
        this.questions = questions;
        this.courses = courses;
        this.enrollments = enrollments;
        this.key = key.getBytes(StandardCharsets.UTF_8);
    }

    @GetMapping("/internal/exams/{id}")
    public Paper paper(@PathVariable("id") Long id, @RequestParam("studentId") Long studentId,
                       @RequestHeader(name = "X-Internal-Key", defaultValue = "") String given) {
        if (!MessageDigest.isEqual(key, given.getBytes(StandardCharsets.UTF_8))) {
            throw ApiErrors.fail(HttpStatus.FORBIDDEN, "Not allowed");
        }
        Exam exam = exams.findById(id).orElseThrow(() -> ApiErrors.fail(HttpStatus.NOT_FOUND, "Exam not found"));
        Course course = courses.findById(exam.courseId)
                .orElseThrow(() -> ApiErrors.fail(HttpStatus.NOT_FOUND, "Course not found"));
        return new Paper(exam.id, course.id, course.facultyId, exam.title, exam.durationMinutes, exam.passPercent,
                enrollments.existsByCourseIdAndStudentId(course.id, studentId), questions.findByExamId(id));
    }
}
