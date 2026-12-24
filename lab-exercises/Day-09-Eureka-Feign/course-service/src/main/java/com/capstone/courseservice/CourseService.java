package com.capstone.courseservice;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class CourseService {
    private final CourseRepository repository;

    public CourseService(CourseRepository repository) { this.repository = repository; }

    public List<Course> getAll() { return repository.findAll(); }

    public Course getById(Integer id) {
        return repository.findById(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "No record with ID " + id));
    }

    public Course create(Course item) {
        item.id = null;
        return repository.save(item);
    }
}
