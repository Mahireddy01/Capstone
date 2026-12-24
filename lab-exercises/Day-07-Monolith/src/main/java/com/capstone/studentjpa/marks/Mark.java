package com.capstone.studentjpa.marks;

import jakarta.persistence.*;

@Entity
public class Mark {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Integer id;
    public Integer studentId;
    public Integer courseId;
    public double score;
}
