package com.capstone.studentjpa;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface StudentRepository extends JpaRepository<Student, Integer> {
    Page<Student> findByDepartmentName(String name, Pageable pageable);

    @Query("select s from Student s where s.marks >= :min order by s.marks desc")
    List<Student> findScorers(@Param("min") double min);

    @Query("select s from Student s join s.courses c where c.courseName = :course")
    List<Student> findByCourse(@Param("course") String course);

    @Query("select avg(s.marks) from Student s where s.department.name = :name")
    Double averageMarks(@Param("name") String name);
}
