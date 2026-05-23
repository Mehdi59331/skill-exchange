package com.skillexchange.backend.repository;

import com.skillexchange.backend.model.Message;
import com.skillexchange.backend.model.User;
import com.skillexchange.backend.model.Seance;
import com.skillexchange.backend.model.Reclamation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {
    List<Message> findByRecipientOrderBySentAtDesc(User recipient);
    List<Message> findBySenderOrderBySentAtDesc(User sender);
    List<Message> findByRecipientAndReadOrderBySentAtDesc(User recipient, boolean read);
    List<Message> findBySeanceOrderBySentAtAsc(Seance seance);
    List<Message> findByReclamationOrderBySentAtAsc(Reclamation reclamation);
    List<Message> findByRecipientAndSeanceIsNullAndReclamationIsNullOrderBySentAtDesc(User recipient);
}
