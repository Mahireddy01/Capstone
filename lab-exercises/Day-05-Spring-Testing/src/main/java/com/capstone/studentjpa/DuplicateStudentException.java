package com.capstone.studentjpa;

public class DuplicateStudentException extends RuntimeException {
    public DuplicateStudentException(String email) { super("A student already uses " + email); }
}
