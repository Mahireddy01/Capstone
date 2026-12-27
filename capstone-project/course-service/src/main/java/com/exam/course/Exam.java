package com.exam.course;

import jakarta.persistence.*;

@Entity
@Table(name = "exams")
public class Exam {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    @Column(name = "course_id", nullable = false)
    public Long courseId;
    @Column(nullable = false)
    public String title;
    @Column(name = "duration_minutes", nullable = false)
    public int durationMinutes;
    @Column(name = "pass_percent", nullable = false)
    public int passPercent;
}
