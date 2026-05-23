package com.skillexchange.backend.controller;

import com.skillexchange.backend.model.Reclamation;
import com.skillexchange.backend.model.Student;
import com.skillexchange.backend.repository.ReclamationRepository;
import com.skillexchange.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/reclamations")
public class ReclamationController {
    @Autowired ReclamationRepository reclamationRepository;
    @Autowired UserRepository userRepository;
    @Autowired com.skillexchange.backend.service.NotificationService notificationService;

    @PostMapping
    public ResponseEntity<?> sendReclamation(@RequestBody Reclamation reclamation) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Student student = (Student) userRepository.findByEmail(email).get();
        reclamation.setStudent(student);
        reclamation.setStatut(Reclamation.Statut.PENDING);
        Reclamation savedRec = reclamationRepository.save(reclamation);

        // Notify Admin (admin@skill.com)
        userRepository.findByEmail("admin@skill.com").ifPresent(admin -> {
            notificationService.createNotification(
                admin,
                "Nouveau Support",
                "L'étudiant " + student.getPrenom() + " a soumis une nouvelle réclamation : " + savedRec.getSujet(),
                "SUPPORT",
                savedRec.getId()
            );
        });

        return ResponseEntity.ok(savedRec);
    }

    @GetMapping("/my-reclamations")
    public List<Reclamation> getMyReclamations() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Student student = (Student) userRepository.findByEmail(email).get();
        return reclamationRepository.findByStudent(student);
    }
}
