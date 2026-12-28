package com.exam.course;

import jakarta.persistence.*;

@Entity
@Table(name = "questions")
public class Question {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;
    @Column(name = "exam_id", nullable = false)
    public Long examId;
    @Column(nullable = false, length = 1000)
    public String text;
    @Column(name = "option_a", nullable = false)
    public String optionA;
    @Column(name = "option_b", nullable = false)
    public String optionB;
    @Column(name = "option_c", nullable = false)
    public String optionC;
    @Column(name = "option_d", nullable = false)
    public String optionD;
    @Column(name = "correct_option", nullable = false, length = 1)
    public String correctOption;
    @Column(nullable = false)
    public int marks;
}
