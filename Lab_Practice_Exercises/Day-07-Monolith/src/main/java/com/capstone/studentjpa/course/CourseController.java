package com.capstone.studentjpa.course;

import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/courses")
public class CourseController {
    private final CourseRepository repository;

    public CourseController(CourseRepository repository) { this.repository = repository; }

    @GetMapping
    public List<Course> all() { return repository.findAll(); }

    @PostMapping
    public Course add(@RequestBody Course course) {
        course.id = null;
        return repository.save(course);
    }
}
