package com.skillexchange.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "competences")
public class Competence {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "nom_competence", nullable = false)
    private String nomCompetence;

    private String categorie;
    private String description;

    public Competence() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getNomCompetence() { return nomCompetence; }
    public void setNomCompetence(String nomCompetence) { this.nomCompetence = nomCompetence; }
    public String getCategorie() { return categorie; }
    public void setCategorie(String categorie) { this.categorie = categorie; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
