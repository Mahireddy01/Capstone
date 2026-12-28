package com.capstone.studentservice;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class StudentService {
    private final StudentRepository repository;

    public StudentService(StudentRepository repository) { this.repository = repository; }

    public List<Student> getAll() { return repository.findAll(); }

    public Student getById(Integer id) {
        return repository.findById(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "No record with ID " + id));
    }

    public Student create(Student item) {
        item.id = null;
        return repository.save(item);
    }
}
