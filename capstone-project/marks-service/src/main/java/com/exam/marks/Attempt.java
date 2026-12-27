package com.exam.marks;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "attempts", uniqueConstraints = @UniqueConstraint(columnNames = {"exam_id", "student_id"}))
public class Attempt {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    @Column(name = "exam_id", nullable = false)
    public Long examId;
    @Column(name = "student_id", nullable = false)
    public Long studentId;
    @Column(name = "student_name")
    public String studentName;
    @Column(name = "faculty_id", nullable = false)
    public Long facultyId;
    @Column(name = "exam_title")
    public String examTitle;
    @Column(name = "pass_percent")
    public int passPercent;
    /** Snapshot "questionId:option:marks;..." taken at the start, so scoring needs no other service. */
    @Column(name = "answer_key", nullable = false, columnDefinition = "TEXT")
    public String answerKey;
    public Instant deadline;
    @Column(name = "submitted_at")
    public Instant submittedAt;
    public int score;
    public int total;
    public boolean passed;
}
