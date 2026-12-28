package com.capstone.studentjpa.student;

import com.capstone.studentjpa.department.DepartmentRepository;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/students")
public class StudentController {
    private final StudentRepository students;
    private final DepartmentRepository departments;

    public StudentController(StudentRepository students, DepartmentRepository departments) {
        this.students = students;
        this.departments = departments;
    }

    @GetMapping
    public List<Student> all() { return students.findAll(); }

    @PostMapping
    public Student add(@RequestBody Student student) {
        if (student.departmentId == null || !departments.existsById(student.departmentId)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Unknown department");
        }
        student.id = null;
        return students.save(student);
    }
}
