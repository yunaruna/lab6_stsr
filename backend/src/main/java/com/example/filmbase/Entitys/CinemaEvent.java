package com.example.filmbase.Entitys;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class CinemaEvent {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private int id;

    private String title;
    private String hallName;
    private String eventDate;
    private int totalSeats;
    private int bookedSeats;
    private double ticketPrice;
    private String description;

    @ManyToOne
    @JoinColumn(name = "cinemaid")
    private Cinema cinema;

    @ManyToOne
    @JoinColumn(name = "organizerid")
    private User organizer;
}
