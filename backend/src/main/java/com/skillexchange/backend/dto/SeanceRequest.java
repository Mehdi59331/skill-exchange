package com.skillexchange.backend.dto;

import com.skillexchange.backend.model.Seance;
import java.time.LocalDate;
import java.time.LocalTime;

public class SeanceRequest {
    private Long formateurId;
    private Long competenceId;
    private LocalDate dateSeance;
    private LocalTime heureDebut;
    private Integer duree;
    private Seance.Mode mode;
    private String lieuOuLien;

    public SeanceRequest() {}

    public Long getFormateurId() { return formateurId; }
    public void setFormateurId(Long formateurId) { this.formateurId = formateurId; }
    public Long getCompetenceId() { return competenceId; }
    public void setCompetenceId(Long competenceId) { this.competenceId = competenceId; }
    public LocalDate getDateSeance() { return dateSeance; }
    public void setDateSeance(LocalDate dateSeance) { this.dateSeance = dateSeance; }
    public LocalTime getHeureDebut() { return heureDebut; }
    public void setHeureDebut(LocalTime heureDebut) { this.heureDebut = heureDebut; }
    public Integer getDuree() { return duree; }
    public void setDuree(Integer duree) { this.duree = duree; }
    public Seance.Mode getMode() { return mode; }
    public void setMode(Seance.Mode mode) { this.mode = mode; }
    public String getLieuOuLien() { return lieuOuLien; }
    public void setLieuOuLien(String lieuOuLien) { this.lieuOuLien = lieuOuLien; }
}
