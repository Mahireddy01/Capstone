package com.capstone.studentrest;

import java.util.Collection;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/students")
public class StudentController {
    // In-memory storage: data is lost when the app restarts
    private final Map<Integer, Student> students = new ConcurrentHashMap<>();
    private final AtomicInteger nextId = new AtomicInteger(1);

    @GetMapping
    public Collection<Student> getAll() {
        return students.values();
    }

    @GetMapping("/{id}")
    public Student getOne(@PathVariable("id") int id) {
        Student student = students.get(id);
        if (student == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "No student with ID " + id);
        }
        return student;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Student create(@RequestBody Student student) {
        student.setStudentId(nextId.getAndIncrement());
        students.put(student.getStudentId(), student);
        return student;
    }

    @PutMapping("/{id}")
    public Student update(@PathVariable("id") int id, @RequestBody Student student) {
        getOne(id); // returns 404 if the ID is unknown
        student.setStudentId(id);
        students.put(id, student);
        return student;
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable("id") int id) {
        getOne(id);
        students.remove(id);
    }
}