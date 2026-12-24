# Day 09: Eureka and OpenFeign

Start eureka-server first (port 8761), then student-service, course-service and marks-service.
Marks Service finds the other services by name through Eureka and calls them with OpenFeign;
Spring Cloud LoadBalancer picks the instance.

Dashboard: http://localhost:8761
