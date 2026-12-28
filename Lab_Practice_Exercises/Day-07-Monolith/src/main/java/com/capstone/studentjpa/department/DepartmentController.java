package com.capstone.studentjpa.department;

import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/departments")
public class DepartmentController {
    private final DepartmentRepository repository;

    public DepartmentController(DepartmentRepository repository) { this.repository = repository; }

    @GetMapping
    public List<Department> all() { return repository.findAll(); }

    @PostMapping
    public Department add(@RequestBody Department department) {
        department.id = null;
        return repository.save(department);
    }
}
