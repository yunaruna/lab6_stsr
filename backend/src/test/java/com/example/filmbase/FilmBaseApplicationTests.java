package com.example.filmbase;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.hamcrest.Matchers.greaterThanOrEqualTo;
import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class FilmBaseApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void contextLoadsAndInitialDataPresent() throws Exception {
        mockMvc.perform(get("/allfilms"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(greaterThanOrEqualTo(3))));

        mockMvc.perform(get("/allevents"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(greaterThanOrEqualTo(2))));
    }

    @Test
    void authAndEventLifecycleWorks() throws Exception {
        mockMvc.perform(post("/autorization")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"login":"admin","password":"admin"}
                                """))
                .andExpect(status().isOk())
                .andExpect(content().string("AUTH"));

        mockMvc.perform(get("/getprocessuser2"))
                .andExpect(status().isOk())
                .andExpect(content().string("ADMIN"));

        mockMvc.perform(post("/addevent")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "title": "Тестовый кинопоказ",
                                  "hallName": "Зал №3",
                                  "eventDate": "2026-12-10 18:00",
                                  "totalSeats": 10,
                                  "ticketPrice": 15.0,
                                  "description": "Описание тестового показа",
                                  "cinema": {"id": 1}
                                }
                                """))
                .andExpect(status().isOk())
                .andExpect(content().string("1. Мероприятие успешно создано"));

        mockMvc.perform(get("/deauth"))
                .andExpect(status().isOk())
                .andExpect(content().string("DEAUTH"));
    }
}
