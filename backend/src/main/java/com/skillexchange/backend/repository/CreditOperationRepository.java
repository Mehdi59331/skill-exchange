package com.skillexchange.backend.repository;

import com.skillexchange.backend.model.CreditOperation;
import com.skillexchange.backend.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CreditOperationRepository extends JpaRepository<CreditOperation, Long> {
    List<CreditOperation> findByStudent(Student student);
}
