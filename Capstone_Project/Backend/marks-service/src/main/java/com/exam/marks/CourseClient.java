package com.exam.marks;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.*;

@FeignClient(name = "course-service")
public interface CourseClient {
    @GetMapping("/internal/exams/{id}")
    ExamPaper paper(@PathVariable("id") Long id, @RequestParam("studentId") Long studentId,
                    @RequestHeader("X-Internal-Key") String key);
}
