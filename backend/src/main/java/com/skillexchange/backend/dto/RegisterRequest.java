package com.skillexchange.backend.dto;

import jakarta.validation.constraints.*;

public class RegisterRequest {
    @NotBlank @Size(max = 100) private String nom;
    @NotBlank @Size(max = 100) private String prenom;
    @NotBlank @Size(max = 150) @Email private String email;
    @NotBlank @Size(min = 6, max = 40) private String password;
    private String role; // STUDENT or ADMIN
    
    // Student specific
    private String niveau;
    private String filiere;

    public RegisterRequest() {}

    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String prenom) { this.prenom = prenom; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    public String getNiveau() { return niveau; }
    public void setNiveau(String niveau) { this.niveau = niveau; }
    public String getFiliere() { return filiere; }
    public void setFiliere(String filiere) { this.filiere = filiere; }
}
