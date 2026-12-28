package com.exam.marks;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.List;
import org.junit.jupiter.api.Test;

class LeaderboardTest {
    private static Attempt attempt(long student, String name, int score, int total) {
        Attempt a = new Attempt();
        a.studentId = student;
        a.studentName = name;
        a.score = score;
        a.total = total;
        a.passed = score * 100 >= 40 * total;
        return a;
    }

    @Test
    void ranksByAveragePercentage() {
        List<Leaderboard.Entry> top = Leaderboard.rank(List.of(
                attempt(1, "Asha", 5, 10), attempt(2, "Mahi", 9, 10), attempt(1, "Asha", 10, 10)), 10);
        assertEquals("Mahi", top.get(0).name());
        assertEquals(75, top.get(1).average());
        assertEquals(2, top.get(1).exams());
    }
}
