# Online Examination and Assessment System

React frontend with Spring Boot microservices, MySQL, Kafka, Eureka, API Gateway,
JWT role-based security and a Resilience4J circuit breaker.

## Needs
Java 21, Node.js, MySQL 8 and Docker Desktop.

## Run (PowerShell, inside capstone-project)
    powershell -ExecutionPolicy Bypass -File .\setup.ps1    # first time only
    powershell -ExecutionPolicy Bypass -File .\run.ps1

Open http://localhost:5173 and log in as admin@exam.com.

| Application | Port |
|-------------|------|
| frontend | 5173 |
| api-gateway | 8080 |
| student-service (Swagger at /swagger-ui.html) | 8081 |
| course-service (Swagger at /swagger-ui.html) | 8082 |
| marks-service (Swagger at /swagger-ui.html) | 8083 |
| eureka-server | 8761 |

## Tests
    .\mvnw.cmd test
    cd frontend; npm test

## Folders
common/ holds security and error handling shared by the three services.
See documentation/ for the architecture, Postman collection, GenAI notes and demo script.
Put screenshots in documentation/screenshots/.
