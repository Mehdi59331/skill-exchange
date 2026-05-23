package com.skillexchange.backend.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "evaluations")
public class Evaluation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "seance_id", nullable = false)
    private Seance seance;

    @ManyToOne
    @JoinColumn(name = "evaluator_id", nullable = false)
    private Student evaluator;

    @ManyToOne
    @JoinColumn(name = "evaluated_id", nullable = false)
    private Student evaluated;

    @Column(name = "note_ponctualite")
    private Integer notePonctualite;

    @Column(name = "note_qualite_cours")
    private Integer noteQualiteCours;

    @Column(name = "note_respect_temps")
    private Integer noteRespectTemps;

    private String commentaire;

    @Column(name = "date_evaluation")
    private LocalDateTime dateEvaluation = LocalDateTime.now();

    public Evaluation() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Seance getSeance() { return seance; }
    public void setSeance(Seance seance) { this.seance = seance; }
    public Student getEvaluator() { return evaluator; }
    public void setEvaluator(Student evaluator) { this.evaluator = evaluator; }
    public Student getEvaluated() { return evaluated; }
    public void setEvaluated(Student evaluated) { this.evaluated = evaluated; }
    public Integer getNotePonctualite() { return notePonctualite; }
    public void setNotePonctualite(Integer notePonctualite) { this.notePonctualite = notePonctualite; }
    public Integer getNoteQualiteCours() { return noteQualiteCours; }
    public void setNoteQualiteCours(Integer noteQualiteCours) { this.noteQualiteCours = noteQualiteCours; }
    public Integer getNoteRespectTemps() { return noteRespectTemps; }
    public void setNoteRespectTemps(Integer noteRespectTemps) { this.noteRespectTemps = noteRespectTemps; }
    public String getCommentaire() { return commentaire; }
    public void setCommentaire(String commentaire) { this.commentaire = commentaire; }
    public LocalDateTime getDateEvaluation() { return dateEvaluation; }
    public void setDateEvaluation(LocalDateTime dateEvaluation) { this.dateEvaluation = dateEvaluation; }
}
