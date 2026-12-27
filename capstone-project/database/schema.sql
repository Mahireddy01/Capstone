CREATE DATABASE IF NOT EXISTS exam_student_db;
CREATE DATABASE IF NOT EXISTS exam_course_db;
CREATE DATABASE IF NOT EXISTS exam_marks_db;

CREATE TABLE IF NOT EXISTS exam_student_db.users (
  id BIGINT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(255) NOT NULL, email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL, role VARCHAR(20) NOT NULL);

CREATE TABLE IF NOT EXISTS exam_course_db.courses (
  id BIGINT AUTO_INCREMENT PRIMARY KEY, code VARCHAR(255) NOT NULL UNIQUE, title VARCHAR(255) NOT NULL,
  faculty_id BIGINT NOT NULL, faculty_name VARCHAR(255));
CREATE TABLE IF NOT EXISTS exam_course_db.enrollments (
  id BIGINT AUTO_INCREMENT PRIMARY KEY, course_id BIGINT NOT NULL, student_id BIGINT NOT NULL,
  UNIQUE (course_id, student_id));
CREATE TABLE IF NOT EXISTS exam_course_db.exams (
  id BIGINT AUTO_INCREMENT PRIMARY KEY, course_id BIGINT NOT NULL, title VARCHAR(255) NOT NULL,
  duration_minutes INT NOT NULL, pass_percent INT NOT NULL);
CREATE TABLE IF NOT EXISTS exam_course_db.questions (
  id BIGINT AUTO_INCREMENT PRIMARY KEY, exam_id BIGINT NOT NULL, text VARCHAR(1000) NOT NULL,
  option_a VARCHAR(255) NOT NULL, option_b VARCHAR(255) NOT NULL, option_c VARCHAR(255) NOT NULL,
  option_d VARCHAR(255) NOT NULL, correct_option VARCHAR(1) NOT NULL, marks INT NOT NULL);

CREATE TABLE IF NOT EXISTS exam_marks_db.attempts (
  id BIGINT AUTO_INCREMENT PRIMARY KEY, exam_id BIGINT NOT NULL, student_id BIGINT NOT NULL,
  student_name VARCHAR(255), faculty_id BIGINT NOT NULL, exam_title VARCHAR(255), pass_percent INT,
  answer_key TEXT NOT NULL, deadline DATETIME(6), submitted_at DATETIME(6), score INT, total INT, passed BIT,
  UNIQUE (exam_id, student_id));
CREATE TABLE IF NOT EXISTS exam_marks_db.notifications (
  id BIGINT AUTO_INCREMENT PRIMARY KEY, event_key VARCHAR(255) NOT NULL UNIQUE, user_id BIGINT NOT NULL,
  message VARCHAR(255) NOT NULL, created_at DATETIME(6));
