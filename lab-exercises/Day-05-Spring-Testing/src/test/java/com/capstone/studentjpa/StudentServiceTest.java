package com.capstone.studentjpa;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

import java.util.Optional;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {
    @Mock
    private StudentRepository repository;

    @InjectMocks
    private StudentService service;

    private Student sample() {
        Student student = new Student();
        student.setStudentName("Asha");
        student.setEmail("asha@example.com");
        student.setMarks(82.0);
        return student;
    }

    @Test
    void createsStudent() {
        Student student = sample();
        when(repository.existsByEmail("asha@example.com")).thenReturn(false);
        when(repository.save(student)).thenReturn(student);

        assertEquals("Asha", service.create(student).getStudentName());
        verify(repository).save(student);
    }

    @Test
    void rejectsDuplicateEmail() {
        when(repository.existsByEmail("asha@example.com")).thenReturn(true);

        assertThrows(DuplicateStudentException.class, () -> service.create(sample()));
        verify(repository, never()).save(any());
    }

    @Test
    void retrievesStudent() {
        when(repository.findById(1)).thenReturn(Optional.of(sample()));

        assertEquals("Asha", service.getById(1).getStudentName());
    }

    @Test
    void throwsWhenStudentNotFound() {
        when(repository.findById(99)).thenReturn(Optional.empty());

        assertThrows(StudentNotFoundException.class, () -> service.getById(99));
    }

    @Test
    void deletesStudent() {
        Student student = sample();
        when(repository.findById(1)).thenReturn(Optional.of(student));

        service.delete(1);

        verify(repository).delete(student);
    }

    @Test
    void rejectsInvalidMarks() {
        assertThrows(InvalidMarksException.class, () -> service.updateMarks(1, 150));
        verifyNoInteractions(repository);
    }
}
