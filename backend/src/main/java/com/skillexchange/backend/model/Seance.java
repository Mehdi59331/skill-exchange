package com.skillexchange.backend.model;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.LocalDateTime;

@Entity
@Table(name = "seances")
public class Seance {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "formateur_id", nullable = false)
    private Student formateur;

    @ManyToOne
    @JoinColumn(name = "demandeur_id", nullable = false)
    private Student demandeur;

    @ManyToOne
    @JoinColumn(name = "competence_id", nullable = false)
    private Competence competence;

    @Column(name = "date_seance", nullable = false)
    private LocalDate dateSeance;

    @Column(name = "heure_debut", nullable = false)
    private LocalTime heureDebut;

    @Column(nullable = false)
    private Integer duree; // in minutes

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Mode mode;

    @Column(name = "lieu_ou_lien")
    private String lieuOuLien;

    @Enumerated(EnumType.STRING)
    private Statut statut = Statut.PENDING;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    public enum Mode {
        ONLINE, IN_PERSON
    }

    public enum Statut {
        PENDING, ACCEPTED, REJECTED, COMPLETED, CANCELLED
    }

    public Seance() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Student getFormateur() { return formateur; }
    public void setFormateur(Student formateur) { this.formateur = formateur; }
    public Student getDemandeur() { return demandeur; }
    public void setDemandeur(Student demandeur) { this.demandeur = demandeur; }
    public Competence getCompetence() { return competence; }
    public void setCompetence(Competence competence) { this.competence = competence; }
    public LocalDate getDateSeance() { return dateSeance; }
    public void setDateSeance(LocalDate dateSeance) { this.dateSeance = dateSeance; }
    public LocalTime getHeureDebut() { return heureDebut; }
    public void setHeureDebut(LocalTime heureDebut) { this.heureDebut = heureDebut; }
    public Integer getDuree() { return duree; }
    public void setDuree(Integer duree) { this.duree = duree; }
    public Mode getMode() { return mode; }
    public void setMode(Mode mode) { this.mode = mode; }
    public String getLieuOuLien() { return lieuOuLien; }
    public void setLieuOuLien(String lieuOuLien) { this.lieuOuLien = lieuOuLien; }
    public Statut getStatut() { return statut; }
    public void setStatut(Statut statut) { this.statut = statut; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
