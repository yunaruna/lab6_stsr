package com.example.filmbase.Controllers;

import com.example.filmbase.Entitys.Cinema;
import com.example.filmbase.Entitys.CinemaEvent;
import com.example.filmbase.Entitys.CinemaUser;
import com.example.filmbase.Entitys.FriendRelationship;
import com.example.filmbase.Entitys.User;
import com.example.filmbase.Repositories.CinameRepositorie;
import com.example.filmbase.Repositories.CinemaEventRepositorie;
import com.example.filmbase.Repositories.CinemaUserRepositorie;
import com.example.filmbase.Repositories.FriendRelationshipRepositorie;
import com.example.filmbase.Repositories.UserRepositorie;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.Collections;
import java.util.List;

@RestController
@RequestMapping("/")
@CrossOrigin
public class HomeController {

    @Autowired
    private UserRepositorie userRepositorie;

    @Autowired
    private CinameRepositorie cinameRepositorie;

    @Autowired
    private CinemaUserRepositorie cinemaUserRepositorie;

    @Autowired
    private FriendRelationshipRepositorie friendRelationshipRepositorie;

    @Autowired
    private CinemaEventRepositorie cinemaEventRepositorie;

    private User processUser;

    @PostMapping("/add")
    public String adder(@RequestBody User user) {
        if (userRepositorie.findByLogin(user.getLogin()) != null) {
            return "ERRORLOGIN";
        }
        if (userRepositorie.findByEmail(user.getEmail()) != null) {
            return "ERROREMAIL";
        }
        user.setShowforaddfr(false);
        user.setShowotherfilms(false);
        userRepositorie.save(user);
        return "GOOD";
    }

    @PostMapping("/autorization")
    public String auth(@RequestBody User user) {
        User found = userRepositorie.findByLogin(user.getLogin());
        if (found != null && found.getLogin().equals(user.getLogin())
                && found.getPassword().equals(user.getPassword())) {
            processUser = found;
            return "AUTH";
        }
        return "NOAUTH";
    }

    @GetMapping("/allmyfriend")
    public List<FriendRelationship> allmyfriend() {
        if (processUser == null) return Collections.emptyList();
        return friendRelationshipRepositorie.findFriendRelationshipsByUsersone_Id(processUser.getId());
    }

    @PostMapping("/allmyfriendsort")
    public List<FriendRelationship> allmyfriendsort(@RequestBody User user) {
        if (processUser == null) return Collections.emptyList();
        return friendRelationshipRepositorie.findFriendRelationshipsByUserstwo_LoginContainingAndUsersone_Id(
                user.getLogin(), processUser.getId());
    }

    @GetMapping("/allusersforfriend")
    public List<User> allusersforfriend() {
        return userRepositorie.findByShowforaddfr(true);
    }

    @PostMapping("/allusersforfriendsort")
    public List<User> allusersforfriendsort(@RequestBody User user) {
        return userRepositorie.findByLoginContainingAndShowforaddfr(user.getLogin(), true);
    }

    @PostMapping("/addmyfriend")
    public String addmyfriend(@RequestBody User user) {
        if (processUser == null) return "NOAUTH";
        if (user.getId() == processUser.getId()) {
            return "ERROR";
        }
        if (friendRelationshipRepositorie.findFriendRelationshipsByUsersone_IdAndUserstwo_Id(
                processUser.getId(), user.getId()) != null) {
            return "ERROR1";
        }
        FriendRelationship friendRelationship = new FriendRelationship();
        friendRelationship.setUsersone(processUser);
        friendRelationship.setUserstwo(userRepositorie.findById(user.getId()));
        friendRelationshipRepositorie.save(friendRelationship);
        return "GOOD";
    }

    @PostMapping("/deleteonmyfriend")
    public String deleteonmyfriend(@RequestBody FriendRelationship friendRelationship) {
        if (processUser == null) return "ERROR";
        FriendRelationship existing = friendRelationshipRepositorie
                .findFriendRelationshipsByUsersone_IdAndUserstwo_Id(
                        processUser.getId(), friendRelationship.getUserstwo().getId());
        if (existing != null) {
            friendRelationshipRepositorie.delete(existing);
            return "GOOD";
        }
        return "ERROR";
    }

    @GetMapping("/deauth")
    public String deauth() {
        processUser = null;
        return "DEAUTH";
    }

    @PostMapping("/savechangemyaccount")
    public String savechangemyaccount(@RequestBody User user) {
        if (processUser == null) return "NOAUTH";
        processUser.setShowotherfilms(user.isShowotherfilms());
        processUser.setShowforaddfr(user.isShowforaddfr());
        userRepositorie.save(processUser);
        return "1. Настройки успешно изменены";
    }

    @PostMapping("/savemynewpass")
    public String savemynewpass(@RequestBody User user) {
        if (processUser == null) return "NOAUTH";
        if (!user.getLogin().equals(processUser.getPassword())) {
            return "2. Старый пароль введен неверно";
        }
        if (!user.getPassword().equals(user.getEmail())) {
            return "3. Новый пароль не совпадает";
        }
        processUser.setPassword(user.getPassword());
        userRepositorie.save(processUser);
        return "1. Пароль успешно изменен";
    }

    @GetMapping("/getprocessuser2")
    public String rs2() {
        if (processUser == null) {
            return "NULL";
        }
        if ("admin".equals(processUser.getLogin())) {
            return "ADMIN";
        }
        return "USER";
    }

    @GetMapping("/getAccount")
    public User getAccount() {
        if (processUser == null) return null;
        User user1 = userRepositorie.findById(processUser.getId());
        if (user1 != null) {
            User copy = new User();
            copy.setId(user1.getId());
            copy.setEmail(user1.getEmail());
            copy.setLogin(user1.getLogin());
            copy.setPassword(" ");
            copy.setShowforaddfr(user1.isShowforaddfr());
            copy.setShowotherfilms(user1.isShowotherfilms());
            return copy;
        }
        return null;
    }

    @GetMapping("/allfilms")
    public List<Cinema> allfilms() {
        return cinameRepositorie.findAll();
    }

    @PostMapping("/allfilmssort")
    public List<Cinema> allfilmssort(@RequestBody Cinema cinema) {
        String q = cinema.getHeadname() == null ? "" : cinema.getHeadname();
        return cinameRepositorie.findByHeadnameContainingOrZhanrContainingOrDirectorContaining(q, q, q);
    }

    @GetMapping("/allmyfilms")
    public List<CinemaUser> allmyfilms() {
        if (processUser == null) return Collections.emptyList();
        return cinemaUserRepositorie.findAllByUsers(processUser);
    }

    @PostMapping("/showusercollection")
    public List<CinemaUser> showusercollection(@RequestBody User user) {
        User user1 = userRepositorie.findById(user.getId());
        if (user1 == null || !user1.isShowotherfilms()) {
            return Collections.emptyList();
        }
        return cinemaUserRepositorie.findAllByUsers(user1);
    }

    @PostMapping("/showusercollectionsort")
    public List<CinemaUser> showusercollectionsort(@RequestBody Cinema cinema) {
        User user1 = userRepositorie.findById(cinema.getId());
        if (user1 == null || !user1.isShowotherfilms()) {
            return Collections.emptyList();
        }
        String q = cinema.getHeadname() == null ? "" : cinema.getHeadname();
        return cinemaUserRepositorie.findCinemaUsersByCinemas_HeadnameContainingAndUsers(q, user1);
    }

    @PostMapping("/allmyfilmssort")
    public List<CinemaUser> allmyfilmssort(@RequestBody Cinema cinema) {
        if (processUser == null) return Collections.emptyList();
        String q = cinema.getHeadname() == null ? "" : cinema.getHeadname();
        return cinemaUserRepositorie.findCinemaUsersByCinemas_HeadnameContainingAndUsers(q, processUser);
    }

    @PostMapping("/addmyfilm")
    public String addmyfilm(@RequestBody Cinema cinema) {
        if (processUser == null) return "NOAUTH";
        Cinema dbCinema = cinameRepositorie.findById(cinema.getId());
        if (dbCinema == null) return "ERROR";
        if (cinemaUserRepositorie.findByCinemasAndUsers(dbCinema, processUser) != null) {
            return "ERROR";
        }
        CinemaUser cinemaUser = new CinemaUser();
        cinemaUser.setCinemas(dbCinema);
        cinemaUser.setUsers(processUser);
        cinemaUser.setStatuscinema("Без статуса просмотра");
        cinemaUser.setRatinguser(0);
        cinemaUserRepositorie.save(cinemaUser);
        return "GOOD";
    }

    @PostMapping("/addnewfilm")
    public String addnewfilm(@RequestBody Cinema cinema) {
        if (!cinameRepositorie.findByHeadnameAndYear(cinema.getHeadname(), cinema.getYear()).isEmpty()) {
            return "Этот фильм уже есть в базе";
        }
        cinameRepositorie.save(cinema);
        return "1. Фильм успешно добавлен в каталог";
    }

    @PostMapping("/editfilm")
    public String editfilm(@RequestBody Cinema cinema) {
        Cinema cinema1 = cinameRepositorie.findById(cinema.getId());
        if (cinema1 == null) return "Фильм не найден";
        cinema1.setHeadname(cinema.getHeadname());
        cinema1.setAboutis(cinema.getAboutis());
        cinema1.setDirector(cinema.getDirector());
        cinema1.setUrlimage(cinema.getUrlimage());
        cinema1.setYear(cinema.getYear());
        cinema1.setZhanr(cinema.getZhanr());
        cinameRepositorie.save(cinema1);
        return "1. Изменения успешно сохранены";
    }

    @PostMapping("/deleteonemyfilm")
    public String deleteonemyfilm(@RequestBody Cinema cinema) {
        if (processUser == null) return "Произошла ошибка, повторите попытку позже";
        Cinema dbCinema = cinameRepositorie.findById(cinema.getId());
        if (dbCinema == null) return "Произошла ошибка, повторите попытку позже";
        CinemaUser cinemaUser = cinemaUserRepositorie.findByCinemasAndUsers(dbCinema, processUser);
        if (cinemaUser != null) {
            cinemaUserRepositorie.delete(cinemaUser);
            return "1. Фильм успешно удален из вашего каталога";
        }
        return "Произошла ошибка, повторите попытку позже";
    }

    @PostMapping("/savechangemyfilm")
    public String savechangemyfilm(@RequestBody CinemaUser cinemaUser) {
        CinemaUser cinemaUser1 = cinemaUserRepositorie.findById(cinemaUser.getId());
        if (cinemaUser1 != null) {
            if (cinemaUser.getRatinguser() != 0) {
                Cinema cinema = cinemaUser1.getCinemas();
                int kolvoocenok = cinema.getMarks();
                float ocenka = cinema.getRating();
                float promocenka = cinemaUser1.getRatinguser();
                if (kolvoocenok == 0) {
                    cinema.setRating(cinemaUser.getRatinguser());
                    cinema.setMarks(1);
                } else if (promocenka != 0) {
                    cinema.setRating((kolvoocenok * ocenka + cinemaUser.getRatinguser() - promocenka) / kolvoocenok);
                } else {
                    cinema.setRating((kolvoocenok * ocenka + cinemaUser.getRatinguser()) / (kolvoocenok + 1));
                    cinema.setMarks(kolvoocenok + 1);
                }
                cinemaUser1.setCinemas(cinema);
                cinemaUser1.setRatinguser(cinemaUser.getRatinguser());
            }
            cinemaUser1.setStatuscinema(cinemaUser.getStatuscinema());
            cinemaUserRepositorie.save(cinemaUser1);
            return "1. Изменения успешно сохранены";
        }
        return "Произошла ошибка, повторите попытку позже";
    }

    // ==================== МЕРОПРИЯТИЯ И КИНОЗАЛЫ (ЗАДАНИЕ ЛР №6) ====================

    @GetMapping("/allevents")
    public List<CinemaEvent> allevents() {
        return cinemaEventRepositorie.findAll();
    }

    @PostMapping("/alleventssort")
    public List<CinemaEvent> alleventssort(@RequestBody CinemaEvent event) {
        String q = event.getTitle() == null ? "" : event.getTitle();
        return cinemaEventRepositorie.findByTitleContainingOrHallNameContaining(q, q);
    }

    @PostMapping("/addevent")
    public String addevent(@RequestBody CinemaEvent event) {
        if (processUser == null) {
            return "Требуется авторизация";
        }
        if (event.getTotalSeats() <= 0) {
            return "Количество мест должно быть больше нуля";
        }
        if (event.getCinema() != null && event.getCinema().getId() > 0) {
            Cinema linked = cinameRepositorie.findById(event.getCinema().getId());
            event.setCinema(linked);
        }
        event.setBookedSeats(0);
        event.setOrganizer(processUser);
        cinemaEventRepositorie.save(event);
        return "1. Мероприятие успешно создано";
    }

    @PostMapping("/bookevent")
    public String bookevent(@RequestBody CinemaEvent event) {
        if (processUser == null) {
            return "Требуется авторизация";
        }
        CinemaEvent existing = cinemaEventRepositorie.findById(event.getId());
        if (existing == null) {
            return "Мероприятие не найдено";
        }
        if (existing.getBookedSeats() >= existing.getTotalSeats()) {
            return "Свободных мест в зале нет";
        }
        existing.setBookedSeats(existing.getBookedSeats() + 1);
        cinemaEventRepositorie.save(existing);
        return "1. Место успешно забронировано";
    }

    @PostMapping("/cancelbookevent")
    public String cancelbookevent(@RequestBody CinemaEvent event) {
        if (processUser == null) {
            return "Требуется авторизация";
        }
        CinemaEvent existing = cinemaEventRepositorie.findById(event.getId());
        if (existing == null) {
            return "Мероприятие не найдено";
        }
        if (existing.getBookedSeats() <= 0) {
            return "Нет забронированных мест для отмены";
        }
        existing.setBookedSeats(existing.getBookedSeats() - 1);
        cinemaEventRepositorie.save(existing);
        return "1. Бронь отменена";
    }

    @PostMapping("/deleteevent")
    public String deleteevent(@RequestBody CinemaEvent event) {
        if (processUser == null) {
            return "Требуется авторизация";
        }
        CinemaEvent existing = cinemaEventRepositorie.findById(event.getId());
        if (existing == null) {
            return "Мероприятие не найдено";
        }
        boolean isAdmin = "admin".equals(processUser.getLogin());
        boolean isOrganizer = existing.getOrganizer() != null
                && existing.getOrganizer().getId() == processUser.getId();
        if (!isAdmin && !isOrganizer) {
            return "Удалить мероприятие может только организатор или администратор";
        }
        cinemaEventRepositorie.delete(existing);
        return "1. Мероприятие удалено";
    }
}
