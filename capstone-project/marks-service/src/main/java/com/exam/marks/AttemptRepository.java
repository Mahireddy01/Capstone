package com.exam.marks;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AttemptRepository extends JpaRepository<Attempt, Long> {
    Optional<Attempt> findByExamIdAndStudentId(Long examId, Long studentId);
    List<Attempt> findByStudentIdAndSubmittedAtNotNull(Long studentId);
    List<Attempt> findByFacultyIdAndSubmittedAtNotNull(Long facultyId);
    List<Attempt> findBySubmittedAtNotNull();
}
