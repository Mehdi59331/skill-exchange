package com.skillexchange.backend.controller;

import com.skillexchange.backend.dto.JwtResponse;
import com.skillexchange.backend.dto.LoginRequest;
import com.skillexchange.backend.dto.RegisterRequest;
import com.skillexchange.backend.model.Student;
import com.skillexchange.backend.model.User;
import com.skillexchange.backend.repository.StudentRepository;
import com.skillexchange.backend.repository.UserRepository;
import com.skillexchange.backend.security.JwtUtils;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/auth")
public class AuthController {
    @Autowired AuthenticationManager authenticationManager;
    @Autowired UserRepository userRepository;
    @Autowired StudentRepository studentRepository;
    @Autowired PasswordEncoder encoder;
    @Autowired JwtUtils jwtUtils;

    @PostMapping("/signin")
    public ResponseEntity<?> authenticateUser(@Valid @RequestBody LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword()));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateJwtToken(authentication);
        
        User user = userRepository.findByEmail(loginRequest.getEmail()).get();
        return ResponseEntity.ok(new JwtResponse(jwt, user.getId(), user.getEmail(), user.getRole().name()));
    }

    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@Valid @RequestBody RegisterRequest signUpRequest) {
        if (userRepository.existsByEmail(signUpRequest.getEmail())) {
            return ResponseEntity.badRequest().body("Error: Email is already in use!");
        }

        User.Role role = (signUpRequest.getRole() != null && signUpRequest.getRole().equalsIgnoreCase("ADMIN")) 
                        ? User.Role.ADMIN : User.Role.STUDENT;

        if (role == User.Role.STUDENT) {
            Student student = new Student();
            student.setNom(signUpRequest.getNom());
            student.setPrenom(signUpRequest.getPrenom());
            student.setEmail(signUpRequest.getEmail());
            student.setMotDePasse(encoder.encode(signUpRequest.getPassword()));
            student.setRole(role);
            student.setNiveau(signUpRequest.getNiveau());
            student.setFiliere(signUpRequest.getFiliere());
            studentRepository.save(student);
        } else {
            User user = new User();
            user.setNom(signUpRequest.getNom());
            user.setPrenom(signUpRequest.getPrenom());
            user.setEmail(signUpRequest.getEmail());
            user.setMotDePasse(encoder.encode(signUpRequest.getPassword()));
            user.setRole(role);
            userRepository.save(user);
        }

        return ResponseEntity.ok("User registered successfully!");
    }
}
