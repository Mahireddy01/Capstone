package com.capstone.marksservice;

import feign.FeignException;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class MarkService {
    private final MarkRepository repository;
    private final StudentClient students;
    private final CourseClient courses;

    public MarkService(MarkRepository repository, StudentClient students, CourseClient courses) {
        this.repository = repository;
        this.students = students;
        this.courses = courses;
    }

    public List<Mark> getAll() { return repository.findAll(); }

    public Mark getById(Integer id) {
        return repository.findById(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "No record with ID " + id));
    }

    public Mark create(Mark mark) {
        if (mark.studentId == null || mark.courseId == null || mark.score < 0 || mark.score > 100) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid mark");
        }
        try {
            students.getStudent(mark.studentId);
            courses.getCourse(mark.courseId);
        } catch (FeignException.NotFound e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Unknown student or course");
        } catch (FeignException e) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "A required service is unavailable");
        }
        mark.id = null;
        return repository.save(mark);
    }
}
