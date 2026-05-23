package com.skillexchange.backend.service;

import com.skillexchange.backend.model.CreditOperation;
import com.skillexchange.backend.model.Seance;
import com.skillexchange.backend.model.Student;
import com.skillexchange.backend.repository.CreditOperationRepository;
import com.skillexchange.backend.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CreditService {
    @Autowired private StudentRepository studentRepository;
    @Autowired private CreditOperationRepository creditOperationRepository;

    @Transactional
    public void lockCredits(Student demandeur, int credits, Seance seance) {
        if (demandeur.getSoldeCredits() < credits) {
            throw new RuntimeException("Insufficient credits");
        }
        demandeur.setSoldeCredits(demandeur.getSoldeCredits() - credits);
        studentRepository.save(demandeur);

        CreditOperation op = new CreditOperation();
        op.setStudent(demandeur);
        op.setNombreCredits(credits);
        op.setTypeOperation(CreditOperation.TypeOperation.LOCK);
        op.setSeance(seance);
        creditOperationRepository.save(op);
    }

    @Transactional
    public void unlockCredits(Student demandeur, int credits, Seance seance) {
        demandeur.setSoldeCredits(demandeur.getSoldeCredits() + credits);
        studentRepository.save(demandeur);

        CreditOperation op = new CreditOperation();
        op.setStudent(demandeur);
        op.setNombreCredits(credits);
        op.setTypeOperation(CreditOperation.TypeOperation.UNLOCK);
        op.setSeance(seance);
        creditOperationRepository.save(op);
    }

    @Transactional
    public void transferCredits(Student formateur, int credits, Seance seance) {
        formateur.setSoldeCredits(formateur.getSoldeCredits() + credits);
        studentRepository.save(formateur);

        CreditOperation op = new CreditOperation();
        op.setStudent(formateur);
        op.setNombreCredits(credits);
        op.setTypeOperation(CreditOperation.TypeOperation.CREDIT);
        op.setSeance(seance);
        creditOperationRepository.save(op);
    }
}
