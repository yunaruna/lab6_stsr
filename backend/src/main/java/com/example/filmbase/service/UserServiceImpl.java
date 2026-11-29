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
