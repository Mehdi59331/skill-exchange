package com.skillexchange.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "students")
@PrimaryKeyJoinColumn(name = "user_id")
public class Student extends User {
    private String niveau;
    private String filiere;
    
    @Column(name = "solde_credits")
    private Integer soldeCredits = 1;

    public Student() {}

    public String getNiveau() { return niveau; }
    public void setNiveau(String niveau) { this.niveau = niveau; }
    public String getFiliere() { return filiere; }
    public void setFiliere(String filiere) { this.filiere = filiere; }
    public Integer getSoldeCredits() { return soldeCredits; }
    public void setSoldeCredits(Integer soldeCredits) { this.soldeCredits = soldeCredits; }
}
