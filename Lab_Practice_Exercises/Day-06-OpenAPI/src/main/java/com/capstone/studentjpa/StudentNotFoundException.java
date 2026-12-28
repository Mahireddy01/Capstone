package com.capstone.studentjpa;

public class StudentNotFoundException extends RuntimeException {
    public StudentNotFoundException(Integer id) { super("No student with ID " + id); }
}
