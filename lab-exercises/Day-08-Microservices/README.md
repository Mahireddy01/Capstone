# Day 08: Monolith to Microservices

| Service | Port | Database |
|---------|------|----------|
| student-service | 8081 | student_db |
| course-service | 8082 | course_db |
| marks-service | 8083 | marks_db |

Each service runs and stores data independently. In each folder:

    $env:DB_PASSWORD = "<your MySQL password>"
    .\mvnw.cmd spring-boot:run
