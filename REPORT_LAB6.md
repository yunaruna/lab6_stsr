Министерство образования Республики Беларусь  
БЕЛОРУССКИЙ ГОСУДАРСТВЕННЫЙ УНИВЕРСИТЕТ ИНФОРМАТИКИ И РАДИОЭЛЕКТРОНИКИ  
Факультет инженерно-экономический  
Кафедра экономической информатики  

Дисциплина: «Современные технологии серверной разработки»  

# ОТЧЕТ ПО ЛАБОРАТОРНОЙ РАБОТЕ №6  
**Тема:** «Реализация клиент-серверного приложения с использованием Spring Boot, React JS, MySQL»

| | |
|---|---|
| Выполнил: | ст. гр. 424402 Юрченко А.Н. |
| Проверил: | преподаватель кафедры ЭИ Пономарёва Екатерина Игоревна |

Минск 2026

---

## 1. Цель работы
Изучить и применить на практике принципы разработки полнофункционального клиент-серверного (full-stack) веб-приложения «FilmBase» для ведения персональной коллекции фильмов с использованием фреймворка Spring Boot (Java 21) на стороне сервера, библиотеки React JS и Material UI на стороне клиента и реляционной СУБД MySQL для хранения данных.

## 2. Задачи
1. Инициализировать серверную часть приложения на базе Spring Boot (Spring WebMVC, Spring Data JPA, Lombok, MySQL Connector/J) и настроить подключение к базе данных MySQL (`met1`).
2. Спроектировать реляционную модель данных в виде JPA-сущностей (`User`, `Cinema`, `CinemaUser`, `FriendRelationship`) со связями «один ко многим» и «многие к одному» с автоматической генерацией схемы БД (`hibernate.ddl-auto=update`).
3. Реализовать слой доступа к данным на базе интерфейсов `JpaRepository` (`UserRepositorie`, `CinameRepositorie`, `CinemaUserRepositorie`, `FriendRelationshipRepositorie`) и сервисный слой (`UserService`, `UserServiceImpl`).
4. Разработать REST-контроллер `HomeController`, обеспечивающий регистрацию, авторизацию, управление каталогом фильмов, личной коллекцией, оценками, настройками приватности и списком друзей.
5. Инициализировать клиентскую часть на React JS с подключением `react-router-dom` и `@mui/material`, реализовать маршрутизацию (`App.js`, `mainer.js`) и компоненты пользовательского интерфейса (`AccountMenu`, `SignIn`, `SignUp`, `Allfilms`, `Myfilms`, `Myonefilm`, `Addnewfilm`, `Editfilm`, `Searchfriend`, `Myfriends`, `Showusercollection`, `Settingsaccount`).
6. Выполнить блок «Задания»: модифицировать приложение, добавив новую таблицу БД `CinemaEvent` (мероприятия и управление кинозалами), репозиторий `CinemaEventRepositorie`, серверные эндпоинты создания, поиска, бронирования/отмены мест и удаления мероприятий, а также клиентскую страницу `Events.js`.

## 3. Листинг кода

### 1) Конфигурация и сущности базы данных (`application.properties`, Entity-классы)

```properties
# application.properties
spring.application.name=FilmBase
spring.jpa.hibernate.ddl-auto=update
spring.datasource.url=jdbc:mysql://localhost:3306/met1?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=admin
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.jackson.serialization.fail-on-empty-beans=false
spring.jackson.deserialization.fail-on-null-for-primitives=false
server.port=8080
```

```java
// User.java
package com.example.filmbase.Entitys;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import java.util.Set;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private int id;

    @JsonIgnore
    @OneToMany(mappedBy = "users")
    private Set<CinemaUser> cinemaUsers;

    @JsonIgnore
    @OneToMany(mappedBy = "usersone")
    private Set<FriendRelationship> friendRelationships;

    @JsonIgnore
    @OneToMany(mappedBy = "userstwo")
    private Set<FriendRelationship> friendRelationships2;

    @JsonIgnore
    @OneToMany(mappedBy = "organizer")
    private Set<CinemaEvent> organizedEvents;

    private String email;
    private String login;
    private String password;
    private boolean showotherfilms;
    private boolean showforaddfr;
}
```

```java
// Cinema.java
package com.example.filmbase.Entitys;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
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
```

```java
// CinemaUser.java
package com.example.filmbase.Entitys;

import jakarta.persistence.*;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class CinemaUser {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private int id;

    @ManyToOne
    @JoinColumn(name = "cinemaid")
    private Cinema cinemas;

    @ManyToOne
    @JoinColumn(name = "userid")
    private User users;

    private String statuscinema;
    private int ratinguser;
}
```

### 2) Слой доступа к данным (Repositories и Service)

```java
// UserRepositorie.java
package com.example.filmbase.Repositories;

import com.example.filmbase.Entitys.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface UserRepositorie extends JpaRepository<User, Integer> {
    User findByLogin(String a);
    User findById(int i);
    List<User> findByShowforaddfr(boolean v);
    List<User> findByLoginContainingAndShowforaddfr(String a, boolean v);
    User findByEmail(String a);
}
```

```java
// CinameRepositorie.java
package com.example.filmbase.Repositories;

import com.example.filmbase.Entitys.Cinema;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CinameRepositorie extends JpaRepository<Cinema, Integer> {
    Cinema findById(int t);
    List<Cinema> findByHeadnameContainingOrZhanrContainingOrDirectorContaining(String a, String b, String c);
    List<Cinema> findByHeadnameAndYear(String a, int b);
}
```

```java
// UserServiceImpl.java
package com.example.filmbase.service;

import com.example.filmbase.Entitys.User;
import com.example.filmbase.Repositories.UserRepositorie;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class UserServiceImpl implements UserService {
    @Autowired
    private UserRepositorie userRepositorie;

    @Override
    public User saveUser(User user) {
        return userRepositorie.save(user);
    }

    @Override
    public List<User> getAllUser() {
        return userRepositorie.findAll();
    }
}
```

### 3) REST-контроллер сервера (`HomeController.java`, фрагмент основных эндпоинтов)

```java
// HomeController.java (фрагмент)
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
        if (userRepositorie.findByLogin(user.getLogin()) != null) return "ERRORLOGIN";
        if (userRepositorie.findByEmail(user.getEmail()) != null) return "ERROREMAIL";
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

    @GetMapping("/allfilms")
    public List<Cinema> allfilms() {
        return cinameRepositorie.findAll();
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
}
```

### 4) Клиентская часть на React JS (`App.js`)

```javascript
// App.js
import * as React from 'react';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import Mainer from './mainer';
import Mainpage from './Mainpage';
import SignIn from './SignIn';
import SignUp from './SignUp';
import Logout from './Logout';
import Allfilms from './Allfilms';
import Myfilms from './Myfilms';
import Myonefilm from './Myonefilm';
import Addnewfilm from './Addnewfilm';
import Editfilm from './Editfilm';
import Searchfriend from './Searchfriend';
import Myfriends from './Myfriends';
import Showusercollection from './Showusercollection';
import Settingsaccount from './Settingsaccount';
import Events from './Events';
import Error from './Error';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Mainer />}>
        <Route index element={<Mainpage />} />
        <Route path="signin" element={<SignIn />} />
        <Route path="signup" element={<SignUp />} />
        <Route path="logout" element={<Logout />} />
        <Route path="myfriends" element={<Myfriends />} />
        <Route path="settingsaccount" element={<Settingsaccount />} />
        <Route path="allfilms" element={<Allfilms />} />
        <Route path="editfilm" element={<Editfilm />} />
        <Route path="showusercollection" element={<Showusercollection />} />
        <Route path="myfilms" element={<Myfilms />} />
        <Route path="addnewfilm" element={<Addnewfilm />} />
        <Route path="searchfriend" element={<Searchfriend />} />
        <Route path="myonefilm" element={<Myonefilm />} />
        <Route path="events" element={<Events />} />
        <Route path="*" element={<Error />} />
      </Route>
    </Routes>
  );
}

export default App;
```

### 5) Реализация блока «Задания» (Новая сущность `CinemaEvent` — мероприятия и управление кинозалами)

```java
// CinemaEvent.java (Entity)
package com.example.filmbase.Entitys;

import jakarta.persistence.*;
import lombok.*;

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
```

```java
// CinemaEventRepositorie.java (Repository)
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
```

```java
// Методы управления мероприятиями в HomeController.java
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
    if (processUser == null) return "Требуется авторизация";
    if (event.getTotalSeats() <= 0) return "Количество мест должно быть больше нуля";
    if (event.getCinema() != null && event.getCinema().getId() > 0) {
        event.setCinema(cinameRepositorie.findById(event.getCinema().getId()));
    }
    event.setBookedSeats(0);
    event.setOrganizer(processUser);
    cinemaEventRepositorie.save(event);
    return "1. Мероприятие успешно создано";
}

@PostMapping("/bookevent")
public String bookevent(@RequestBody CinemaEvent event) {
    if (processUser == null) return "Требуется авторизация";
    CinemaEvent existing = cinemaEventRepositorie.findById(event.getId());
    if (existing == null) return "Мероприятие не найдено";
    if (existing.getBookedSeats() >= existing.getTotalSeats()) return "Свободных мест в зале нет";
    existing.setBookedSeats(existing.getBookedSeats() + 1);
    cinemaEventRepositorie.save(existing);
    return "1. Место успешно забронировано";
}

@PostMapping("/cancelbookevent")
public String cancelbookevent(@RequestBody CinemaEvent event) {
    if (processUser == null) return "Требуется авторизация";
    CinemaEvent existing = cinemaEventRepositorie.findById(event.getId());
    if (existing == null) return "Мероприятие не найдено";
    if (existing.getBookedSeats() <= 0) return "Нет забронированных мест для отмены";
    existing.setBookedSeats(existing.getBookedSeats() - 1);
    cinemaEventRepositorie.save(existing);
    return "1. Бронь отменена";
}

@PostMapping("/deleteevent")
public String deleteevent(@RequestBody CinemaEvent event) {
    if (processUser == null) return "Требуется авторизация";
    CinemaEvent existing = cinemaEventRepositorie.findById(event.getId());
    if (existing == null) return "Мероприятие не найдено";
    boolean isAdmin = "admin".equals(processUser.getLogin());
    boolean isOrganizer = existing.getOrganizer() != null
            && existing.getOrganizer().getId() == processUser.getId();
    if (!isAdmin && !isOrganizer) {
        return "Удалить мероприятие может только организатор или администратор";
    }
    cinemaEventRepositorie.delete(existing);
    return "1. Мероприятие удалено";
}
```

## 4. Вывод
В ходе выполнения лабораторной работы №6 было разработано полнофункциональное клиент-серверное веб-приложение «FilmBase» на стеке Spring Boot, React JS и MySQL. На практике освоены и применены:
1. **Spring Data JPA и Hibernate** — автоматическое создание и обновление реляционных таблиц в MySQL на основе объектной модели сущностей и связей `@OneToMany` / `@ManyToOne`.
2. **REST API и CORS** — организация взаимодействия между клиентом и сервером через JSON-запросы (`@RestController`, `@PostMapping`, `@GetMapping`, `@CrossOrigin`).
3. **React JS, React Router и Material UI** — построение одностраничного приложения (SPA) с вложенной маршрутизацией (`Outlet`), хуками состояния (`useState`, `useEffect`, `useNavigate`) и асинхронными запросами `fetch`.
4. **Расширение функциональности (блок «Задания»)** — добавлена новая сущность и таблица БД `CinemaEvent`, позволяющая создавать кинопоказы с привязкой к фильму из каталога, указывать кинозал, дату и количество мест, выполнять поиск, бронировать и отменять билеты, а также удалять мероприятия через страницу `/events`. Приложение успешно протестировано и собрано.
