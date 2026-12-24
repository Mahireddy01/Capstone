package com.capstone.studentjpa;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class StudentControllerTest {
    @Autowired
    private MockMvc mockMvc;

    private static final String BODY = """
            {"studentName": "Ravi", "department": "CSE", "email": "ravi.test@example.com", "marks": 70}
            """;

    @Test
    void createReturns201() throws Exception {
        mockMvc.perform(post("/students").contentType(MediaType.APPLICATION_JSON).content(BODY))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.studentName").value("Ravi"));
    }

    @Test
    void duplicateReturns409() throws Exception {
        mockMvc.perform(post("/students").contentType(MediaType.APPLICATION_JSON).content(BODY))
                .andExpect(status().isCreated());
        mockMvc.perform(post("/students").contentType(MediaType.APPLICATION_JSON).content(BODY))
                .andExpect(status().isConflict());
    }

    @Test
    void invalidBodyReturns400() throws Exception {
        mockMvc.perform(post("/students").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"studentName\": \"\", \"email\": \"bad\", \"marks\": 150}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void unknownIdReturns404() throws Exception {
        mockMvc.perform(get("/students/999999"))
                .andExpect(status().isNotFound());
    }
}
