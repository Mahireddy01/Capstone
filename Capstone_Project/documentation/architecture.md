# Architecture

## Problem statement
Paper-based or manual exams are slow to conduct and evaluate. This system lets an admin manage
courses, faculty create timed multiple-choice exams, and students take them and get results at once.

## Diagram
```mermaid
flowchart LR
    R[React app 5173] -->|/api| G[API Gateway 8080]
    G --> S[Student Service 8081]
    G --> C[Course Service 8082]
    G --> M[Marks Service 8083]
    M -->|OpenFeign + circuit breaker| C
    S -->|student-registered| K[(Kafka)]
    M -->|result-published| K
    K --> M
    S --> D1[(exam_student_db)]
    C --> D2[(exam_course_db)]
    M --> D3[(exam_marks_db)]
    E[Eureka 8761] -.- G
    E -.- S
    E -.- C
    E -.- M
```

## Frontend modules
Login, Student Registration, Dashboard, Course and Exam Management, Take Exam, Marks Management,
Users (admin).

## Database design
```mermaid
erDiagram
    COURSES ||--o{ ENROLLMENTS : has
    COURSES ||--o{ EXAMS : has
    EXAMS ||--o{ QUESTIONS : has
    USERS ||..o{ ENROLLMENTS : "student_id"
    USERS ||..o{ ATTEMPTS : "student_id"
    EXAMS ||..o{ ATTEMPTS : "exam_id"
    USERS ||..o{ NOTIFICATIONS : "user_id"
```
Solid lines are inside one database. Dotted lines are ids that cross services.

## REST endpoints
| Method and path | Role |
|-----------------|------|
| POST /api/auth/register, /login, /logout | Public |
| GET /api/auth/me | Logged in |
| GET /api/students, POST /api/students/faculty | Admin |
| GET /api/courses | Logged in |
| POST /api/courses, DELETE /api/courses/{id} | Admin |
| POST /api/courses/{id}/enroll | Student |
| GET /api/exams?courseId= | Enrolled student, owning faculty, admin |
| POST /api/exams, GET and POST /api/exams/{id}/questions | Owning faculty, admin |
| POST /api/marks/attempts, /api/marks/attempts/{id}/submit | Student |
| GET /api/marks/results | Own results, own courses, or all |
| PUT /api/marks/results/{id} | Owning faculty, admin |
| GET /api/notifications | Logged in (own only) |

## Kafka events
| Topic | Producer | Consumer | Purpose |
|-------|----------|----------|---------|
| student-registered | Student Service | Marks Service | Welcome notification |
| result-published | Marks Service | Marks Service | Result notification |

## Security
- BCrypt password hashes. JWT (HS256, 2 hours) in an HttpOnly, SameSite=Strict cookie.
- Every service verifies the token and role itself.
- Correct answers are never sent to students; scoring happens on the server.
- /internal/exams is not routed by the gateway and needs a shared internal key.

## When Course Service is down
Starting an exam returns a clear 503 message. Submitting still works, because the answer key is
saved with the attempt when the exam starts.

## Known limitations
- HTTP only; a real deployment needs HTTPS and a secure cookie.
- Logout clears the cookie but does not revoke the token before it expires.
- Database save and Kafka publish are not atomic (an outbox would fix this).
- Notifications are handled inside Marks Service rather than a separate service.

## Added features

- `GET /api/marks/leaderboard` (any logged-in user): top 10 students by average percentage.
- Frontend: dashboard charts, leaderboard, exam screen with question palette and flags, certificates, CSV export, dark mode.
- The tab-switch counter on the exam screen only informs the student; it is not anti-cheating enforcement.
