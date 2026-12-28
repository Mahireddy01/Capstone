package com.capstone.studentjpa;

import java.util.List;
import java.util.Map;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PagedModel;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
public class StudentController {
    private final StudentRepository students;
    private final DepartmentRepository departments;
    private final CourseRepository courses;

    public StudentController(StudentRepository students, DepartmentRepository departments,
                             CourseRepository courses) {
        this.students = students;
        this.departments = departments;
        this.courses = courses;
    }

    @PostMapping("/departments")
    @ResponseStatus(HttpStatus.CREATED)
    public Department addDepartment(@RequestBody Department department) {
        department.setDepartmentId(null);
        return departments.save(department);
    }

    @PostMapping("/courses")
    @ResponseStatus(HttpStatus.CREATED)
    public Course addCourse(@RequestBody Course course) {
        course.setCourseId(null);
        return courses.save(course);
    }

    @PostMapping("/students")
    @ResponseStatus(HttpStatus.CREATED)
    public Student addStudent(@RequestBody Student student) {
        student.setStudentId(null);
        if (student.getDepartment() != null) {
            Integer id = student.getDepartment().getDepartmentId();
            student.setDepartment(departments.findById(id).orElseThrow(() ->
                    new ResponseStatusException(HttpStatus.BAD_REQUEST, "Unknown department")));
        }
        List<Integer> courseIds = student.getCourses().stream().map(Course::getCourseId).toList();
        student.setCourses(courses.findAllById(courseIds));
        return students.save(student);
    }

    @GetMapping("/students/{id}")
    public Student getOne(@PathVariable("id") Integer id) {
        return students.findById(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "No student with ID " + id));
    }

    @GetMapping("/students")
    public PagedModel<Student> getPage(
            @RequestParam(name = "page", defaultValue = "0") int page,
            @RequestParam(name = "size", defaultValue = "2") int size,
            @RequestParam(name = "sortBy", defaultValue = "studentName") String sortBy) {
        return new PagedModel<>(students.findAll(PageRequest.of(page, size, Sort.by(sortBy))));
    }

    @GetMapping("/students/department/{name}")
    public PagedModel<Student> byDepartment(
            @PathVariable("name") String name,
            @RequestParam(name = "page", defaultValue = "0") int page,
            @RequestParam(name = "size", defaultValue = "5") int size) {
        return new PagedModel<>(students.findByDepartmentName(name, PageRequest.of(page, size)));
    }

    @GetMapping("/students/scorers/{min}")
    public List<Student> scorers(@PathVariable("min") double min) {
        return students.findScorers(min);
    }

    @GetMapping("/students/course/{course}")
    public List<Student> byCourse(@PathVariable("course") String course) {
        return students.findByCourse(course);
    }

    @GetMapping("/students/average/{department}")
    public Map<String, Object> average(@PathVariable("department") String department) {
        Double average = students.averageMarks(department);
        return Map.of("department", department, "averageMarks", average == null ? 0.0 : average);
    }
}
