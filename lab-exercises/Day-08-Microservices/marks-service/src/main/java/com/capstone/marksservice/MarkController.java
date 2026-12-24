package com.capstone.marksservice;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/marks")
public class MarkController {
    private final MarkService service;

    public MarkController(MarkService service) { this.service = service; }

    @GetMapping
    public List<Mark> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public Mark getOne(@PathVariable("id") Integer id) { return service.getById(id); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Mark create(@RequestBody Mark item) { return service.create(item); }
}
