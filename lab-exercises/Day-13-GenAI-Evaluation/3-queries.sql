-- Exercise 3: sample SQL queries
SELECT department, COUNT(*) AS students FROM student_db.student GROUP BY department;

SELECT title, credits FROM course_db.course ORDER BY credits DESC;

SELECT student_id, COUNT(*) AS entries, AVG(score) AS average_score
FROM marks_db.mark GROUP BY student_id;

SELECT s.name, c.title, m.score
FROM marks_db.mark m
JOIN student_db.student s ON s.id = m.student_id
JOIN course_db.course c ON c.id = m.course_id
ORDER BY m.score DESC;
-- The last query joins three databases for checking only.
-- A microservice should not do this; it should call the other service.
