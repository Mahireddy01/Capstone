package com.exam.marks;

import java.util.List;

public record ExamPaper(Long examId, Long courseId, Long facultyId, String title, int durationMinutes,
                        int passPercent, boolean enrolled, List<Item> questions) {
    public record Item(Long id, String text, String optionA, String optionB, String optionC, String optionD,
                       String correctOption, int marks) { }
}
