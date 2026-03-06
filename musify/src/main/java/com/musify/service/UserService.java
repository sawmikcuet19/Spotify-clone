package com.musify.service;

import com.musify.document.User;
import com.musify.dto.RegisterRequest;
import com.musify.dto.UserResponse;

public interface UserService {

    public UserResponse registerUser(RegisterRequest request);

    public User findUserByEmail(String email);

    public User promoteToAdmin(String email);
}
