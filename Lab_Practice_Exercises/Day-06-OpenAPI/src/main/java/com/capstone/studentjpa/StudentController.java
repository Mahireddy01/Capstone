package com.capstone.studentjpa;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/students")
@Tag(name = "Students", description = "Create, read, update and delete students")
public class StudentController {
    private final StudentService service;

    public StudentController(StudentService service) {
        this.service = service;
    }

    @GetMapping
    @Operation(summary = "List all students")
    @ApiResponse(responseCode = "200", description = "Students returned")
    public List<Student> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get one student")
    @ApiResponse(responseCode = "200", description = "Student found")
    @ApiResponse(responseCode = "404", description = "Student not found", content = @Content)
    public Student getOne(@Parameter(description = "Student ID") @PathVariable("id") Integer id) {
        return service.getById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Register a student")
    @ApiResponse(responseCode = "201", description = "Student created")
    @ApiResponse(responseCode = "400", description = "Invalid input", content = @Content)
    @ApiResponse(responseCode = "409", description = "Email already used", content = @Content)
    public Student create(@Valid @RequestBody Student student) {
        return service.create(student);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Replace a student")
    @ApiResponse(responseCode = "200", description = "Student updated")
    @ApiResponse(responseCode = "400", description = "Invalid input", content = @Content)
    @ApiResponse(responseCode = "404", description = "Student not found", content = @Content)
    @ApiResponse(responseCode = "409", description = "Email already used", content = @Content)
    public Student update(@Parameter(description = "Student ID") @PathVariable("id") Integer id,
                          @Valid @RequestBody Student student) {
        return service.update(id, student);
    }

    @PatchMapping("/{id}/marks")
    @Operation(summary = "Update only the marks")
    @ApiResponse(responseCode = "200", description = "Marks updated")
    @ApiResponse(responseCode = "400", description = "Marks outside 0 to 100", content = @Content)
    @ApiResponse(responseCode = "404", description = "Student not found", content = @Content)
    public Student updateMarks(@Parameter(description = "Student ID") @PathVariable("id") Integer id,
                               @Parameter(description = "Marks from 0 to 100") @RequestParam("value") double value) {
        return service.updateMarks(id, value);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Delete a student")
    @ApiResponse(responseCode = "204", description = "Student deleted")
    @ApiResponse(responseCode = "404", description = "Student not found", content = @Content)
    public void delete(@Parameter(description = "Student ID") @PathVariable("id") Integer id) {
        service.delete(id);
    }
}
