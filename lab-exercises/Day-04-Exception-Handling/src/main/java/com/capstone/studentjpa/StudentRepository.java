package com.capstone.studentjpa;

import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student, Integer> {
    boolean existsByEmail(String email);
    boolean existsByEmailAndStudentIdNot(String email, Integer studentId);
}
