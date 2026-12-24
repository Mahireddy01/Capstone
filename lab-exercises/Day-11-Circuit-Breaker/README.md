# Day 11: Circuit Breaker with Resilience4J

Student Service calls Course Service through a circuit breaker (GET /students/courses).

| Setting | Value |
|---------|-------|
| Window | 5 calls |
| Failure threshold | 50% |
| Wait in OPEN | 15 seconds |
| Trial calls in HALF_OPEN | 2 |

- CLOSED: calls go through.
- OPEN: calls are not sent; the fallback answers immediately.
- HALF_OPEN: a few trial calls decide whether to close or reopen.

Needs Eureka and course-service from Day-09.
