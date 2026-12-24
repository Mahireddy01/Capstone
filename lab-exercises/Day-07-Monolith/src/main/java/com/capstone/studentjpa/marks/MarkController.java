package com.capstone.studentjpa.marks;

import com.capstone.studentjpa.course.CourseRepository;
import com.capstone.studentjpa.student.StudentRepository;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/marks")
public class MarkController {
    private final MarkRepository marks;
    private final StudentRepository students;
    private final CourseRepository courses;

    public MarkController(MarkRepository marks, StudentRepository students, CourseRepository courses) {
        this.marks = marks;
        this.students = students;
        this.courses = courses;
    }

    @GetMapping
    public List<Mark> all() { return marks.findAll(); }

    @PostMapping
    public Mark add(@RequestBody Mark mark) {
        if (mark.studentId == null || !students.existsById(mark.studentId)
                || mark.courseId == null || !courses.existsById(mark.courseId)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Unknown student or course");
        }
        if (mark.score < 0 || mark.score > 100) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Score must be 0 to 100");
        }
        mark.id = null;
        return marks.save(mark);
    }
}
