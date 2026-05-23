package com.skillexchange.backend.repository;

import com.skillexchange.backend.model.Notification;
import com.skillexchange.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findByRecipientOrderByCreatedAtDesc(User recipient);
    long countByRecipientAndRead(User recipient, boolean read);
}
