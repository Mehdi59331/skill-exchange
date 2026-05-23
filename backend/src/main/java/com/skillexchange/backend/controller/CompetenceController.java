package com.skillexchange.backend.controller;

import com.skillexchange.backend.model.Competence;
import com.skillexchange.backend.model.StudentCompetence;
import com.skillexchange.backend.repository.CompetenceRepository;
import com.skillexchange.backend.repository.StudentCompetenceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/competences")
public class CompetenceController {
    @Autowired CompetenceRepository competenceRepository;
    @Autowired StudentCompetenceRepository studentCompetenceRepository;

    @GetMapping
    public List<Competence> getAllCompetences() {
        return competenceRepository.findAll();
    }

    @GetMapping("/search")
    public List<Competence> searchCompetences(@RequestParam String query) {
        return competenceRepository.findByNomCompetenceContainingIgnoreCase(query);
    }

    @GetMapping("/{id}/students")
    public List<StudentCompetence> getStudentsByCompetence(@PathVariable Long id, @RequestParam String type) {
        StudentCompetence.Type enumType = StudentCompetence.Type.valueOf(type.toUpperCase());
        return studentCompetenceRepository.findByCompetenceIdAndType(id, enumType);
    }
}
