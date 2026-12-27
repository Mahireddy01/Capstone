package com.exam.course;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.jwt;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.exam.common.ApiErrors;
import com.exam.common.SecurityConfig;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(CourseController.class)
@Import({SecurityConfig.class, ApiErrors.class})
@TestPropertySource(properties = {"app.jwt.secret=test-only-secret-key-with-32-characters", "eureka.client.enabled=false"})
class CourseSecurityTest {
    private static final String BODY =
            "{\"code\":\"CS1\",\"title\":\"Java\",\"facultyId\":2,\"facultyName\":\"Ravi\"}";

    @Autowired MockMvc mvc;
    @MockitoBean CourseRepository courses;
    @MockitoBean EnrollmentRepository enrollments;
    @MockitoBean ExamRepository exams;

    @Test
    void noTokenIs401() throws Exception {
        mvc.perform(get("/api/courses")).andExpect(status().isUnauthorized());
    }

    @Test
    void studentCannotCreateCourse() throws Exception {
        mvc.perform(post("/api/courses").contentType(MediaType.APPLICATION_JSON).content(BODY)
                        .with(jwt().authorities(new SimpleGrantedAuthority("ROLE_STUDENT"))))
                .andExpect(status().isForbidden());
    }

    @Test
    void adminCanCreateCourse() throws Exception {
        when(courses.save(any())).thenAnswer(call -> call.getArgument(0));

        mvc.perform(post("/api/courses").contentType(MediaType.APPLICATION_JSON).content(BODY)
                        .with(jwt().authorities(new SimpleGrantedAuthority("ROLE_ADMIN"))))
                .andExpect(status().isCreated());
    }
}
