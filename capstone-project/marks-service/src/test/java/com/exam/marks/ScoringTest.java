package com.exam.marks;

import static org.junit.jupiter.api.Assertions.*;

import java.util.Map;
import org.junit.jupiter.api.Test;

class ScoringTest {
    private static final String KEY = "1:A:5;2:C:5";

    @Test
    void addsMarksForCorrectAnswersOnly() {
        Scoring.Result result = Scoring.score(KEY, Map.of(1L, "A", 2L, "B"), 50);
        assertEquals(5, result.score());
        assertEquals(10, result.total());
        assertTrue(result.passed());
    }

    @Test
    void failsBelowPassPercent() {
        assertFalse(Scoring.score(KEY, Map.of(1L, "A"), 60).passed());
    }

    @Test
    void noAnswersScoreZero() {
        assertEquals(0, Scoring.score(KEY, Map.of(), 40).score());
    }
}
