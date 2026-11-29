package com.example.filmbase.Entitys;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.Set;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class Cinema {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private int id;

    @JsonIgnore
    @OneToMany(mappedBy = "cinemas")
    private Set<CinemaUser> cinemaUsers;

    @JsonIgnore
    @OneToMany(mappedBy = "cinema")
    private Set<CinemaEvent> cinemaEvents;

    private String urlimage;
    private String headname;
    private String director;
    private String zhanr;
    private String aboutis;
    @Column(name = "release_year")
    private int year;
    private int marks;
    private float rating;
}
