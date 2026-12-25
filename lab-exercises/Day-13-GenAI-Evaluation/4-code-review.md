# Exercise 4: AI review of StudentService (Day-12)

| Finding | Why it matters | Improvement |
|---------|----------------|-------------|
| No input validation | A missing name is saved, then Map.of fails with 500 | Add @NotBlank and @Valid |
| No duplicate email check | The same student can register twice | Unique column and 409 response |
| Kafka send result ignored | A lost event goes unnoticed | Log failures from the returned future |
| Database save and event are not atomic | One can succeed without the other | Outbox pattern |
| Entity used as request body | Clients control the shape of the table object | Use a request DTO |
