package com.capstone.marksservice;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class MarkService {
    private final MarkRepository repository;

    public MarkService(MarkRepository repository) { this.repository = repository; }

    public List<Mark> getAll() { return repository.findAll(); }

    public Mark getById(Integer id) {
        return repository.findById(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "No record with ID " + id));
    }

    public Mark create(Mark item) {
        item.id = null;
        return repository.save(item);
    }
}
