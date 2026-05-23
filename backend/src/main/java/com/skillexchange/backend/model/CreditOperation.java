package com.skillexchange.backend.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "credit_operations")
public class CreditOperation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    @Column(name = "nombre_credits", nullable = false)
    private Integer nombreCredits;

    @Enumerated(EnumType.STRING)
    @Column(name = "type_operation", nullable = false)
    private TypeOperation typeOperation;

    @ManyToOne
    @JoinColumn(name = "seance_id")
    private Seance seance;

    @Column(name = "date_operation")
    private LocalDateTime dateOperation = LocalDateTime.now();

    public enum TypeOperation {
        CREDIT, DEBIT, LOCK, UNLOCK
    }

    public CreditOperation() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Student getStudent() { return student; }
    public void setStudent(Student student) { this.student = student; }
    public Integer getNombreCredits() { return nombreCredits; }
    public void setNombreCredits(Integer nombreCredits) { this.nombreCredits = nombreCredits; }
    public TypeOperation getTypeOperation() { return typeOperation; }
    public void setTypeOperation(TypeOperation typeOperation) { this.typeOperation = typeOperation; }
    public Seance getSeance() { return seance; }
    public void setSeance(Seance seance) { this.seance = seance; }
    public LocalDateTime getDateOperation() { return dateOperation; }
    public void setDateOperation(LocalDateTime dateOperation) { this.dateOperation = dateOperation; }
}
