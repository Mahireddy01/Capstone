package com.exam.marks;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/** Ranks students by their average percentage. Pure logic, easy to unit test. */
public final class Leaderboard {
    private Leaderboard() { }

    public record Entry(Long studentId, String name, int exams, int passed, int average) { }

    public static List<Entry> rank(List<Attempt> submitted, int limit) {
        Map<Long, List<Attempt>> byStudent = new LinkedHashMap<>();
        for (Attempt a : submitted) {
            byStudent.computeIfAbsent(a.studentId, id -> new ArrayList<>()).add(a);
        }
        return byStudent.values().stream()
                .map(Leaderboard::entry)
                .sorted(Comparator.comparingInt(Entry::average).reversed()
                        .thenComparing(Comparator.comparingInt(Entry::exams).reversed())
                        .thenComparing(Entry::name))
                .limit(limit)
                .toList();
    }

    private static Entry entry(List<Attempt> list) {
        double sum = 0;
        int passed = 0;
        for (Attempt a : list) {
            sum += a.total == 0 ? 0 : a.score * 100.0 / a.total;
            if (a.passed) passed++;
        }
        Attempt first = list.get(0);
        String name = first.studentName == null ? "Student" : first.studentName;
        return new Entry(first.studentId, name, list.size(), passed, (int) Math.round(sum / list.size()));
    }
}
