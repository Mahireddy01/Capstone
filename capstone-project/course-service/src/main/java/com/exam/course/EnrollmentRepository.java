package com.exam.course;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.transaction.annotation.Transactional;

public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {
    boolean existsByCourseIdAndStudentId(Long courseId, Long studentId);
    List<Enrollment> findByStudentId(Long studentId);
    @Transactional
    void deleteByCourseId(Long courseId);
}
