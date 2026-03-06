package com.musify.service.Impl;

import com.musify.document.User;
import com.musify.dto.RegisterRequest;
import com.musify.dto.UserResponse;
import com.musify.repository.UserRepository;
import com.musify.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public UserResponse registerUser(RegisterRequest request) {
        //if email exist?
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        //create new user
        User newUser = User.builder()
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(User.Role.USER)
                .build();

        userRepository.save(newUser);

        return UserResponse.builder()
                .id(newUser.getId())
                .email(newUser.getEmail())
                .role(UserResponse.Role.valueOf(newUser.getRole().name()))
                .build();
    }

    @Override
    public User findUserByEmail(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));

        return user;
    }

    @Override
    public User promoteToAdmin(String email) {
        User existingUser = findUserByEmail(email);
        existingUser.setRole(User.Role.ADMIN);
        return  userRepository.save(existingUser);
    }
}
