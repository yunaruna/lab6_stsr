package com.example.filmbase.Repositories;

import com.example.filmbase.Entitys.CinemaEvent;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CinemaEventRepositorie extends JpaRepository<CinemaEvent, Integer> {
    CinemaEvent findById(int id);
    List<CinemaEvent> findByTitleContainingOrHallNameContaining(String title, String hallName);
}
