package com.skillexchange.backend.controller;

import com.skillexchange.backend.dto.SeanceRequest;
import com.skillexchange.backend.model.Competence;
import com.skillexchange.backend.model.Seance;
import com.skillexchange.backend.model.Student;
import com.skillexchange.backend.repository.CompetenceRepository;
import com.skillexchange.backend.repository.SeanceRepository;
import com.skillexchange.backend.repository.StudentRepository;
import com.skillexchange.backend.repository.UserRepository;
import com.skillexchange.backend.service.CreditService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/seances")
public class SeanceController {
    @Autowired SeanceRepository seanceRepository;
    @Autowired StudentRepository studentRepository;
    @Autowired UserRepository userRepository;
    @Autowired CompetenceRepository competenceRepository;
    @Autowired CreditService creditService;
    @Autowired com.skillexchange.backend.service.NotificationService notificationService;

    @PostMapping
    public ResponseEntity<?> createSeance(@RequestBody SeanceRequest request) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Student demandeur = (Student) userRepository.findByEmail(email).get();
        Student formateur = studentRepository.findById(request.getFormateurId()).get();
        Competence comp = competenceRepository.findById(request.getCompetenceId()).get();

        int requiredCredits = (int) Math.ceil(request.getDuree() / 60.0);
        if (demandeur.getSoldeCredits() < requiredCredits) {
            return ResponseEntity.badRequest().body("Insufficient credits");
        }

        Seance seance = new Seance();
        seance.setDemandeur(demandeur);
        seance.setFormateur(formateur);
        seance.setCompetence(comp);
        seance.setDateSeance(request.getDateSeance());
        seance.setHeureDebut(request.getHeureDebut());
        seance.setDuree(request.getDuree());
        seance.setMode(request.getMode());
        seance.setLieuOuLien(request.getLieuOuLien());
        seance.setStatut(Seance.Statut.PENDING);

        Seance savedSeance = seanceRepository.save(seance);
        creditService.lockCredits(demandeur, requiredCredits, savedSeance);

        notificationService.createNotification(
            formateur, 
            "Nouvelle demande de session", 
            demandeur.getPrenom() + " " + demandeur.getNom() + " souhaite une session de " + comp.getNomCompetence(),
            "SESSION_REQUEST",
            savedSeance.getId()
        );

        return ResponseEntity.ok(savedSeance);
    }

    @GetMapping("/my-sessions")
    public ResponseEntity<?> getMySessions() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Student student = (Student) userRepository.findByEmail(email).get();
        List<Seance> asFormateur = seanceRepository.findByFormateur(student);
        List<Seance> asDemandeur = seanceRepository.findByDemandeur(student);
        asFormateur.addAll(asDemandeur);
        return ResponseEntity.ok(asFormateur);
    }

    @PutMapping("/{id}/accept")
    public ResponseEntity<?> acceptSeance(@PathVariable Long id) {
        Seance seance = seanceRepository.findById(id).get();
        seance.setStatut(Seance.Statut.ACCEPTED);
        seanceRepository.save(seance);

        notificationService.createNotification(
            seance.getDemandeur(),
            "Session acceptée",
            seance.getFormateur().getPrenom() + " a accepté votre demande pour " + seance.getCompetence().getNomCompetence(),
            "SESSION_UPDATE",
            seance.getId()
        );

        return ResponseEntity.ok("Session accepted");
    }

    @PutMapping("/{id}/reject")
    public ResponseEntity<?> rejectSeance(@PathVariable Long id) {
        Seance seance = seanceRepository.findById(id).get();
        seance.setStatut(Seance.Statut.REJECTED);
        seanceRepository.save(seance);
        
        int credits = (int) Math.ceil(seance.getDuree() / 60.0);
        creditService.unlockCredits(seance.getDemandeur(), credits, seance);
        
        notificationService.createNotification(
            seance.getDemandeur(),
            "Session refusée",
            seance.getFormateur().getPrenom() + " a refusé votre demande pour " + seance.getCompetence().getNomCompetence(),
            "SESSION_UPDATE",
            seance.getId()
        );

        return ResponseEntity.ok("Session rejected");
    }

    @PutMapping("/{id}/confirm")
    public ResponseEntity<?> confirmSeance(@PathVariable Long id) {
        Seance seance = seanceRepository.findById(id).get();
        seance.setStatut(Seance.Statut.COMPLETED);
        seanceRepository.save(seance);
        
        int credits = (int) Math.ceil(seance.getDuree() / 60.0);
        creditService.transferCredits(seance.getFormateur(), credits, seance);
        
        notificationService.createNotification(
            seance.getFormateur(),
            "Session terminée",
            seance.getDemandeur().getPrenom() + " a confirmé la fin de la session. " + credits + " crédits ont été transférés.",
            "SESSION_UPDATE",
            seance.getId()
        );

        return ResponseEntity.ok("Session completed and credits transferred");
    }
}
