package com.skillexchange.backend.controller;

import com.skillexchange.backend.model.Student;
import com.skillexchange.backend.model.StudentCompetence;
import com.skillexchange.backend.repository.StudentCompetenceRepository;
import com.skillexchange.backend.repository.StudentRepository;
import com.skillexchange.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/students")
public class StudentController {
    @Autowired UserRepository userRepository;
    @Autowired StudentRepository studentRepository;
    @Autowired StudentCompetenceRepository studentCompetenceRepository;

    @GetMapping("/profile")
    public ResponseEntity<?> getMyProfile() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .map(user -> ResponseEntity.ok(user))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/competences")
    public ResponseEntity<?> addCompetence(@RequestBody StudentCompetence studentComp) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Student student = (Student) userRepository.findByEmail(email).get();
        studentComp.setStudent(student);
        return ResponseEntity.ok(studentCompetenceRepository.save(studentComp));
    }

    @DeleteMapping("/competences/{id}")
    public ResponseEntity<?> removeCompetence(@PathVariable Long id) {
        studentCompetenceRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/my-competences")
    public List<StudentCompetence> getMyCompetences() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Student student = (Student) userRepository.findByEmail(email).get();
        return studentCompetenceRepository.findByStudent(student);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getStudentProfile(@PathVariable Long id) {
        return ResponseEntity.ok(studentRepository.findById(id).get());
    }
}
