package com.exam.course;

import jakarta.persistence.*;

@Entity
@Table(name = "courses")
public class Course {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    @Column(nullable = false, unique = true)
    public String code;
    @Column(nullable = false)
    public String title;
    @Column(name = "faculty_id", nullable = false)
    public Long facultyId;
    @Column(name = "faculty_name")
    public String facultyName;
}
