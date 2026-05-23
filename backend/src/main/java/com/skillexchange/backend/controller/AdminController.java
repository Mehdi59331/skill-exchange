package com.skillexchange.backend.controller;

import com.skillexchange.backend.model.*;
import com.skillexchange.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {
    @Autowired UserRepository userRepository;
    @Autowired StudentRepository studentRepository;
    @Autowired CompetenceRepository competenceRepository;
    @Autowired ReclamationRepository reclamationRepository;
    @Autowired SeanceRepository seanceRepository;
    @Autowired MessageRepository messageRepository;
    @Autowired com.skillexchange.backend.service.NotificationService notificationService;

    // User & Student Management
    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @GetMapping("/students")
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    @PutMapping("/users/{id}/statut")
    public ResponseEntity<?> updateUserStatut(@PathVariable Long id, @RequestParam User.Statut statut) {
        User user = userRepository.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
        user.setStatut(statut);
        userRepository.save(user);
        
        notificationService.createNotification(
            user,
            "Statut de compte mis à jour",
            "Votre compte est désormais : " + statut,
            "SYSTEM",
            user.getId()
        );

        return ResponseEntity.ok("User status updated");
    }

    @PutMapping("/students/{id}/credits")
    public ResponseEntity<?> updateStudentCredits(@PathVariable Long id, @RequestParam Integer credits) {
        Student student = studentRepository.findById(id).orElseThrow(() -> new RuntimeException("Student not found"));
        student.setSoldeCredits(credits);
        studentRepository.save(student);

        notificationService.createNotification(
            student,
            "Mise à jour de crédits",
            "Un administrateur a mis à jour votre solde. Nouveau solde : " + credits + " crédits.",
            "SYSTEM",
            student.getId()
        );

        return ResponseEntity.ok("Student credits updated");
    }

    // Messaging
    @PostMapping("/messages/send")
    public ResponseEntity<?> sendMessage(@RequestParam Long recipientId, @RequestBody String content) {
        User recipient = userRepository.findById(recipientId).orElseThrow(() -> new RuntimeException("Recipient not found"));
        String adminEmail = SecurityContextHolder.getContext().getAuthentication().getName();
        User admin = userRepository.findByEmail(adminEmail).get();

        Message msg = new Message();
        msg.setSender(admin);
        msg.setRecipient(recipient);
        msg.setContent(content);
        messageRepository.save(msg);

        notificationService.createNotification(
            recipient,
            "Message de l'administrateur",
            "Vous avez reçu un nouveau message de l'administration.",
            "MESSAGE",
            msg.getId()
        );

        return ResponseEntity.ok("Message sent");
    }

    @GetMapping("/messages/sent")
    public List<Message> getSentMessages() {
        String adminEmail = SecurityContextHolder.getContext().getAuthentication().getName();
        User admin = userRepository.findByEmail(adminEmail).get();
        return messageRepository.findBySenderOrderBySentAtDesc(admin);
    }

    // Competence Management (CRUD)
    @PostMapping("/competences")
    public Competence createCompetence(@RequestBody Competence competence) {
        return competenceRepository.save(competence);
    }

    @PutMapping("/competences/{id}")
    public Competence updateCompetence(@PathVariable Long id, @RequestBody Competence compDetails) {
        Competence comp = competenceRepository.findById(id).orElseThrow(() -> new RuntimeException("Competence not found"));
        comp.setNomCompetence(compDetails.getNomCompetence());
        comp.setCategorie(compDetails.getCategorie());
        comp.setDescription(compDetails.getDescription());
        return competenceRepository.save(comp);
    }

    @DeleteMapping("/competences/{id}")
    public ResponseEntity<?> deleteCompetence(@PathVariable Long id) {
        competenceRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }

    // Seance (Mission) Verification
    @GetMapping("/seances")
    public List<Seance> getAllSeances() {
        return seanceRepository.findAll();
    }

    @PutMapping("/seances/{id}/statut")
    public ResponseEntity<?> updateSeanceStatut(@PathVariable Long id, @RequestParam Seance.Statut statut) {
        Seance seance = seanceRepository.findById(id).orElseThrow(() -> new RuntimeException("Seance not found"));
        seance.setStatut(statut);
        seanceRepository.save(seance);

        notificationService.createNotification(
            seance.getDemandeur(),
            "Mise à jour de mission",
            "Un administrateur a mis à jour le statut de votre mission : " + statut,
            "SESSION_UPDATE",
            seance.getId()
        );

        return ResponseEntity.ok("Seance status updated");
    }

    // Reclamation Handling
    @GetMapping("/reclamations")
    public List<Reclamation> getAllReclamations() {
        return reclamationRepository.findAll();
    }

    @PutMapping("/reclamations/{id}/reply")
    public ResponseEntity<?> replyToReclamation(@PathVariable Long id, @RequestBody String response) {
        Reclamation rec = reclamationRepository.findById(id).orElseThrow(() -> new RuntimeException("Reclamation not found"));
        String adminEmail = SecurityContextHolder.getContext().getAuthentication().getName();
        User admin = userRepository.findByEmail(adminEmail).get();
        
        rec.setReponse(response);
        rec.setDateReponse(LocalDateTime.now());
        rec.setStatut(Reclamation.Statut.RESOLVED);
        rec.setAdmin(admin);
        reclamationRepository.save(rec);

        notificationService.createNotification(
            rec.getStudent(),
            "Réponse à votre support",
            "Un administrateur a répondu à votre réclamation : " + rec.getSujet(),
            "SUPPORT",
            rec.getId()
        );

        return ResponseEntity.ok("Response sent and reclamation resolved");
    }

    // Statistics
    @GetMapping("/stats")
    public ResponseEntity<?> getStats() {
        return ResponseEntity.ok("{\"totalUsers\":" + userRepository.count() + 
                               ", \"totalCompetences\":" + competenceRepository.count() + 
                               ", \"pendingReclamations\":" + reclamationRepository.findAll().stream().filter(r -> r.getStatut() == Reclamation.Statut.PENDING).count() + 
                               ", \"totalSeances\":" + seanceRepository.count() + "}");
    }
}
