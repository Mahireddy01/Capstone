package com.capstone.studentjpa;

import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class StudentService {
    private final StudentRepository repository;

    public StudentService(StudentRepository repository) {
        this.repository = repository;
    }

    public List<Student> getAll() {
        return repository.findAll();
    }

    public Student getById(Integer id) {
        return repository.findById(id).orElseThrow(() -> new StudentNotFoundException(id));
    }

    public Student create(Student student) {
        if (repository.existsByEmail(student.getEmail())) {
            throw new DuplicateStudentException(student.getEmail());
        }
        student.setStudentId(null);
        return repository.save(student);
    }

    public Student update(Integer id, Student student) {
        getById(id);
        if (repository.existsByEmailAndStudentIdNot(student.getEmail(), id)) {
            throw new DuplicateStudentException(student.getEmail());
        }
        student.setStudentId(id);
        return repository.save(student);
    }

    public Student updateMarks(Integer id, double marks) {
        if (!(marks >= 0 && marks <= 100)) {
            throw new InvalidMarksException(marks);
        }
        Student student = getById(id);
        student.setMarks(marks);
        return repository.save(student);
    }

    public void delete(Integer id) {
        repository.delete(getById(id));
    }
}
