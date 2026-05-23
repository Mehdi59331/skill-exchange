package com.skillexchange.backend.repository;

import com.skillexchange.backend.model.StudentCompetence;
import com.skillexchange.backend.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentCompetenceRepository extends JpaRepository<StudentCompetence, Long> {
    List<StudentCompetence> findByStudent(Student student);
    List<StudentCompetence> findByCompetenceIdAndType(Long competenceId, StudentCompetence.Type type);
}
