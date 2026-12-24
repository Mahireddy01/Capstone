package com.capstone.studentservice;

import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import tools.jackson.databind.ObjectMapper;

@Service
public class StudentService {
    private final StudentRepository repository;
    private final KafkaTemplate<String, String> kafka;
    private final ObjectMapper mapper;

    public StudentService(StudentRepository repository, KafkaTemplate<String, String> kafka,
                          ObjectMapper mapper) {
        this.repository = repository;
        this.kafka = kafka;
        this.mapper = mapper;
    }

    public List<Student> getAll() { return repository.findAll(); }

    public Student getById(Integer id) {
        return repository.findById(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "No record with ID " + id));
    }

    public Student create(Student student) {
        student.id = null;
        Student saved = repository.save(student);
        String event = mapper.writeValueAsString(
                Map.of("type", "STUDENT_REGISTERED", "studentId", saved.id, "name", saved.name));
        kafka.send("student-events", String.valueOf(saved.id), event);
        return saved;
    }
}
