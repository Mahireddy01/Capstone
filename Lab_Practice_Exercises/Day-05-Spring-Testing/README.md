# Day 05: Spring Testing and Mocking

- StudentServiceTest: JUnit 5 and Mockito unit tests (no database).
- StudentControllerTest: MockMvc integration tests against MySQL, rolled back after each test.

## Run (PowerShell)
    $env:DB_PASSWORD = "<your MySQL password>"
    .\mvnw.cmd test
