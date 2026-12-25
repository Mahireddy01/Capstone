# Exercise 1: REST API test cases (drafted with an AI assistant)

| # | Request | Input | Expected | Actual |
|---|---------|-------|----------|--------|
| 1 | POST :8081/students | name, email, department | 201 | 201 |
| 2 | GET :8081/students/1 | - | 200 | 200 |
| 3 | GET :8081/students/9999 | - | 404 | 404 |
| 4 | POST :8083/marks | studentId 1, courseId 1, score 85 | 201 | 201 |
| 5 | POST :8083/marks | studentId 9999 | 400 | 400 |
| 6 | POST :8083/marks | score 150 | 400 | 400 |
| 7 | POST :8083/marks, course-service stopped | valid body | 503 | 503 |
| 8 | POST :8081/students | body without name | should be 400 | 500 |
