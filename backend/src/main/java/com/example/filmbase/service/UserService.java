package com.example.filmbase.service;

import com.example.filmbase.Entitys.User;

import java.util.List;

public interface UserService {
    User saveUser(User user);
    List<User> getAllUser();
}
