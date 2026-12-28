# Online Examination and Assessment System (ExamSphere)

A full stack application where admins manage courses and faculty, faculty create timed exams,
and students take them and see their results.

## Problem statement
Manual exams are slow to conduct and evaluate. This system runs exams online, scores them
automatically and keeps results and notifications in one place.

## Technology
- Frontend: React, Vite, React Router
- Backend: Java 21, Spring Boot, Spring Cloud (Eureka, API Gateway), Spring Security with JWT
- Database: MySQL with Spring Data JPA
- Messaging and resilience: Apache Kafka, Resilience4J circuit breaker

## Features
- Admin, Faculty and Student roles
- Course management and enrollment
- Timed multiple choice exams with automatic submission and scoring
- Dashboards with charts, leaderboard, certificates, CSV export, dark mode
- Kafka notifications for registration and results

## Folder structure
    Capstone_Project/
      Frontend/        React application
      Backend/         common, eureka-server, api-gateway,
                       student-service, course-service, marks-service
      database/        SQL script
      documentation/   architecture, Postman collection, GenAI notes, demo script, screenshots
      run.ps1          starts everything

## Services
| Application | Port |
|-------------|------|
| Frontend | 5173 |
| api-gateway | 8080 |
| student-service | 8081 |
| course-service | 8082 |
| marks-service | 8083 |
| eureka-server | 8761 |

## How to run (Windows PowerShell)
Needs Java 21, Node.js, MySQL 8 and Docker Desktop.

    cd Capstone_Project\Frontend
    npm install                  # first time only
    cd ..
    powershell -ExecutionPolicy Bypass -File .\run.ps1

Open http://localhost:5173. The first admin is admin@exam.com with the password you type at startup.

## Tests
    cd Backend
    .\mvnw.cmd test
    cd ..\Frontend
    npm test

## More
- [Architecture](documentation/architecture.md)
- [Use of GenAI](documentation/genai.md)
- [Screenshots](documentation/screenshots/)
