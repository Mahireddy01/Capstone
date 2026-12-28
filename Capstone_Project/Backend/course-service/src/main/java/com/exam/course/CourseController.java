package com.exam.course;

import com.exam.common.ApiErrors;
import com.exam.common.Me;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/courses")
public class CourseController {
    public record NewCourse(@NotBlank String code, @NotBlank String title,
                            @NotNull Long facultyId, @NotBlank String facultyName) { }
    public record CourseView(Long id, String code, String title, Long facultyId, String facultyName, boolean enrolled) { }

    private final CourseRepository courses;
    private final EnrollmentRepository enrollments;
    private final ExamRepository exams;

    public CourseController(CourseRepository courses, EnrollmentRepository enrollments, ExamRepository exams) {
        this.courses = courses;
        this.enrollments = enrollments;
        this.exams = exams;
    }

    @GetMapping
    public List<CourseView> list(@AuthenticationPrincipal Jwt jwt) {
        Set<Long> mine = enrollments.findByStudentId(Me.of(jwt).id()).stream()
                .map(e -> e.courseId).collect(Collectors.toSet());
        return courses.findAll().stream()
                .map(c -> new CourseView(c.id, c.code, c.title, c.facultyId, c.facultyName, mine.contains(c.id)))
                .toList();
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    @ResponseStatus(HttpStatus.CREATED)
    public Course create(@Valid @RequestBody NewCourse request) {
        if (courses.existsByCode(request.code())) {
            throw ApiErrors.fail(HttpStatus.CONFLICT, "Course code already exists");
        }
        Course course = new Course();
        course.code = request.code();
        course.title = request.title();
        course.facultyId = request.facultyId();
        course.facultyName = request.facultyName();
        return courses.save(course);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable("id") Long id) {
        if (!courses.existsById(id)) throw ApiErrors.fail(HttpStatus.NOT_FOUND, "Course not found");
        if (!exams.findByCourseId(id).isEmpty()) {
            throw ApiErrors.fail(HttpStatus.CONFLICT, "This course has exams and cannot be deleted");
        }
        enrollments.deleteByCourseId(id);
        courses.deleteById(id);
    }

    @PostMapping("/{id}/enroll")
    @PreAuthorize("hasRole('STUDENT')")
    @ResponseStatus(HttpStatus.CREATED)
    public void enroll(@PathVariable("id") Long id, @AuthenticationPrincipal Jwt jwt) {
        if (!courses.existsById(id)) throw ApiErrors.fail(HttpStatus.NOT_FOUND, "Course not found");
        Long studentId = Me.of(jwt).id();
        if (enrollments.existsByCourseIdAndStudentId(id, studentId)) {
            throw ApiErrors.fail(HttpStatus.CONFLICT, "Already enrolled");
        }
        Enrollment enrollment = new Enrollment();
        enrollment.courseId = id;
        enrollment.studentId = studentId;
        enrollments.save(enrollment);
    }
}
