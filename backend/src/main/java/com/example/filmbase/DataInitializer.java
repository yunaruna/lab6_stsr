package com.example.filmbase;

import com.example.filmbase.Entitys.Cinema;
import com.example.filmbase.Entitys.CinemaEvent;
import com.example.filmbase.Entitys.User;
import com.example.filmbase.Repositories.CinameRepositorie;
import com.example.filmbase.Repositories.CinemaEventRepositorie;
import com.example.filmbase.Repositories.UserRepositorie;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(
            UserRepositorie userRepositorie,
            CinameRepositorie cinameRepositorie,
            CinemaEventRepositorie cinemaEventRepositorie) {
        return args -> {
            User admin = userRepositorie.findByLogin("admin");
            if (admin == null) {
                admin = new User();
                admin.setLogin("admin");
                admin.setPassword("admin");
                admin.setEmail("admin@filmbase.local");
                admin.setShowforaddfr(true);
                admin.setShowotherfilms(true);
                admin = userRepositorie.save(admin);
            }

            if (cinameRepositorie.count() == 0) {
                Cinema c1 = new Cinema();
                c1.setHeadname("Титаник");
                c1.setDirector("Джеймс Кэмерон");
                c1.setZhanr("Драма");
                c1.setYear(1997);
                c1.setAboutis("История любви на фоне крушения легендарного лайнера.");
                c1.setUrlimage("https://upload.wikimedia.org/wikipedia/ru/1/19/Titanic_%28Official_Film_Poster%29.png");
                c1.setMarks(5);
                c1.setRating(4.6f);
                c1 = cinameRepositorie.save(c1);

                Cinema c2 = new Cinema();
                c2.setHeadname("Интерстеллар");
                c2.setDirector("Кристофер Нолан");
                c2.setZhanr("Фантастика");
                c2.setYear(2014);
                c2.setAboutis("Путешествие сквозь черную дыру ради спасения человечества.");
                c2.setUrlimage("https://upload.wikimedia.org/wikipedia/ru/c/c3/Interstellar_2014.jpg");
                c2.setMarks(4);
                c2.setRating(4.8f);
                c2 = cinameRepositorie.save(c2);

                Cinema c3 = new Cinema();
                c3.setHeadname("Начало");
                c3.setDirector("Кристофер Нолан");
                c3.setZhanr("Триллер");
                c3.setYear(2010);
                c3.setAboutis("Профессиональный вор извлекает секреты из подсознания во время сна.");
                c3.setUrlimage("https://upload.wikimedia.org/wikipedia/ru/b/bc/Poster_Inception_film_2010.jpg");
                c3.setMarks(3);
                c3.setRating(4.7f);
                c3 = cinameRepositorie.save(c3);

                if (cinemaEventRepositorie.count() == 0) {
                    CinemaEvent ev1 = new CinemaEvent();
                    ev1.setTitle("Ночной показ: Интерстеллар");
                    ev1.setHallName("Зал №1 IMAX");
                    ev1.setEventDate("2026-12-05 21:00");
                    ev1.setTotalSeats(40);
                    ev1.setBookedSeats(12);
                    ev1.setTicketPrice(18.5);
                    ev1.setDescription("Специальный показ в формате IMAX с обсуждением фильма после сеанса.");
                    ev1.setCinema(c2);
                    ev1.setOrganizer(admin);
                    cinemaEventRepositorie.save(ev1);

                    CinemaEvent ev2 = new CinemaEvent();
                    ev2.setTitle("Киноклуб: Классика 90-х");
                    ev2.setHallName("Зал №2 VIP");
                    ev2.setEventDate("2026-12-08 19:00");
                    ev2.setTotalSeats(20);
                    ev2.setBookedSeats(5);
                    ev2.setTicketPrice(25.0);
                    ev2.setDescription("Уютный вечерний просмотр фильма «Титаник» в VIP-зале.");
                    ev2.setCinema(c1);
                    ev2.setOrganizer(admin);
                    cinemaEventRepositorie.save(ev2);
                }
            }
        };
    }
}
