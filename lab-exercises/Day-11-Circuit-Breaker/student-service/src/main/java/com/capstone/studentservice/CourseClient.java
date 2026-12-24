package com.capstone.studentservice;

import java.util.List;
import java.util.Map;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;

@FeignClient(name = "course-service")
public interface CourseClient {
    @GetMapping("/courses")
    List<Map<String, Object>> getCourses();
}
