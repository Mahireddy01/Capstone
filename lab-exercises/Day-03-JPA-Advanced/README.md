# Day 03: Advanced JPA

Pagination, sorting, entity relationships and custom JPQL queries.

## Relationships
- Student and Address: one-to-one
- Department and Students: one-to-many
- Students and Courses: many-to-many

## Run (PowerShell)
    $env:DB_PASSWORD = "<your MySQL password>"
    .\mvnw.cmd spring-boot:run
