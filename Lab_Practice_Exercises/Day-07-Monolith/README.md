# Day 07: Introduction to Microservices

A monolithic Student Management application with four modules.

## Architecture
```mermaid
flowchart TB
    Client --> App
    subgraph App[One Spring Boot application]
        Student --> Department
        Marks --> Student
        Marks --> Course
    end
    App --> DB[(One MySQL database)]
```

## Module dependencies
- Student depends on Department (a student must belong to an existing department).
- Marks depends on Student and Course (both must exist).
- Department and Course depend on no other module.

## Monolithic vs microservices
| Point | Monolith | Microservices |
|-------|----------|---------------|
| Deployment | One unit | Each service separately |
| Communication | Method calls | Network calls (REST or events) |
| Database | Usually shared | Usually one per service |
| Scaling | Whole application | Only the busy service |
| Failure | One fault can stop everything | Faults can be isolated if designed for it |
| Complexity | Simpler to build and test | Needs discovery, gateway and monitoring |
