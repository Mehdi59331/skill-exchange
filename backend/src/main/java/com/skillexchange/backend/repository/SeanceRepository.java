package com.skillexchange.backend.repository;

import com.skillexchange.backend.model.Seance;
import com.skillexchange.backend.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SeanceRepository extends JpaRepository<Seance, Long> {
    List<Seance> findByFormateur(Student formateur);
    List<Seance> findByDemandeur(Student demandeur);
}
