package com.capstone.studentjpa;

public class InvalidMarksException extends RuntimeException {
    public InvalidMarksException(double marks) { super("Marks must be between 0 and 100, got " + marks); }
}
