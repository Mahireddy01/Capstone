# Day 12: Event-Driven Microservices with Kafka

Student Registration -> Kafka producer -> student-events topic -> Kafka consumer -> Marks Service

## Start Kafka
    docker run -d --name kafka -p 9092:9092 apache/kafka:latest

Register a student with POST http://localhost:8081/students and see the event at
GET http://localhost:8083/marks/events.
