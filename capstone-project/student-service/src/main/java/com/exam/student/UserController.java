package com.exam.student;

import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/students")
@PreAuthorize("hasRole('ADMIN')")
public class UserController {
    private final UserService service;
    private final UserRepository users;

    public UserController(UserService service, UserRepository users) {
        this.service = service;
        this.users = users;
    }

    @GetMapping
    public List<Dtos.UserView> list(@RequestParam(name = "role", defaultValue = "STUDENT") Role role) {
        return users.findByRole(role).stream().map(Dtos.UserView::of).toList();
    }

    @PostMapping("/faculty")
    @ResponseStatus(HttpStatus.CREATED)
    public Dtos.UserView addFaculty(@Valid @RequestBody Dtos.Register request) {
        return Dtos.UserView.of(service.create(request, Role.FACULTY));
    }
}
