# Day 10: Spring Cloud Gateway

One entry point on port 8080. It uses the Eureka server and services from Day-09.

| Gateway path | Service |
|--------------|---------|
| /api/students/** | student-service |
| /api/courses/** | course-service |
| /api/marks/** | marks-service |

StripPrefix=1 removes /api before forwarding.

## Direct access compared with the gateway
- Direct: the client must know each service's port.
- Gateway: the client knows one address, and the gateway finds services through Eureka.
  It is also the place for shared concerns such as security and logging.
