package com.capstone.studentjpa;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/students")
public class StudentController {
    private final StudentRepository repository;

    public StudentController(StudentRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Student> getAll() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public Student getOne(@PathVariable("id") Integer id) {
        return repository.findById(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "No student with ID " + id));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Student create(@RequestBody Student student) {
        student.setStudentId(null);
        return repository.save(student);
    }

    @PutMapping("/{id}")
    public Student update(@PathVariable("id") Integer id, @RequestBody Student student) {
        getOne(id);
        student.setStudentId(id);
        return repository.save(student);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable("id") Integer id) {
        getOne(id);
        repository.deleteById(id);
    }

    @GetMapping("/department/{department}")
    public List<Student> byDepartment(@PathVariable("department") String department) {
        return repository.findByDepartment(department);
    }

    @GetMapping("/name/{name}")
    public List<Student> byName(@PathVariable("name") String name) {
        return repository.findByStudentName(name);
    }

    @GetMapping("/marks-above/{marks}")
    public List<Student> byMarks(@PathVariable("marks") double marks) {
        return repository.findByMarksGreaterThan(marks);
    }
}
