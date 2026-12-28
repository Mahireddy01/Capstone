package com.exam.marks;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

/** Pure scoring logic, easy to unit test. */
public final class Scoring {
    private Scoring() { }

    public record Result(int score, int total, boolean passed) { }

    public static String key(List<ExamPaper.Item> items) {
        return items.stream().map(q -> q.id() + ":" + q.correctOption() + ":" + q.marks())
                .collect(Collectors.joining(";"));
    }

    public static Result score(String key, Map<Long, String> answers, int passPercent) {
        int score = 0;
        int total = 0;
        for (String entry : key.split(";")) {
            String[] part = entry.split(":");
            int marks = Integer.parseInt(part[2]);
            total += marks;
            if (part[1].equals(answers.get(Long.valueOf(part[0])))) score += marks;
        }
        return new Result(score, total, total > 0 && score * 100 >= passPercent * total);
    }
}
