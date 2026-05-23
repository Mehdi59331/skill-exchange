package com.skillexchange.backend.controller;

import com.skillexchange.backend.model.Message;
import com.skillexchange.backend.model.User;
import com.skillexchange.backend.model.Seance;
import com.skillexchange.backend.model.Reclamation;
import com.skillexchange.backend.repository.MessageRepository;
import com.skillexchange.backend.repository.UserRepository;
import com.skillexchange.backend.repository.SeanceRepository;
import com.skillexchange.backend.repository.ReclamationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/messages")
public class MessageController {
    @Autowired MessageRepository messageRepository;
    @Autowired UserRepository userRepository;
    @Autowired SeanceRepository seanceRepository;
    @Autowired ReclamationRepository reclamationRepository;
    @Autowired com.skillexchange.backend.service.NotificationService notificationService;

    @PostMapping
    public ResponseEntity<?> sendMessage(@RequestBody Message messageRequest) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User sender = userRepository.findByEmail(email).get();
        
        // Handle recipient lookup based on context or explicit ID
        User recipient = null;
        if (messageRequest.getRecipient() != null && messageRequest.getRecipient().getId() != null) {
            recipient = userRepository.findById(messageRequest.getRecipient().getId()).get();
        } else if (messageRequest.getSeance() != null && messageRequest.getSeance().getId() != null) {
            Seance s = seanceRepository.findById(messageRequest.getSeance().getId()).get();
            recipient = (s.getDemandeur().getId().equals(sender.getId())) ? s.getFormateur() : s.getDemandeur();
        } else if (messageRequest.getReclamation() != null && messageRequest.getReclamation().getId() != null) {
            Reclamation r = reclamationRepository.findById(messageRequest.getReclamation().getId()).get();
            if (r.getStudent().getId().equals(sender.getId())) {
                recipient = (r.getAdmin() != null) ? r.getAdmin() : userRepository.findByEmail("admin@skill.com").orElse(null);
            } else {
                recipient = r.getStudent();
            }
        }

        if (recipient == null) return ResponseEntity.badRequest().body("Recipient not found");

        Message message = new Message();
        message.setSender(sender);
        message.setRecipient(recipient);
        message.setContent(messageRequest.getContent());
        message.setSentAt(java.time.LocalDateTime.now());
        message.setRead(false);
        
        if (messageRequest.getSeance() != null) message.setSeance(messageRequest.getSeance());
        if (messageRequest.getReclamation() != null) message.setReclamation(messageRequest.getReclamation());

        Message savedMessage = messageRepository.save(message);

        notificationService.createNotification(
            recipient,
            "Nouveau message",
            sender.getPrenom() + " vous a envoyé un message.",
            "MESSAGE",
            savedMessage.getId()
        );

        return ResponseEntity.ok(savedMessage);
    }

    @GetMapping("/seance/{seanceId}")
    public List<Message> getSeanceMessages(@PathVariable Long seanceId) {
        Seance s = seanceRepository.findById(seanceId).get();
        return messageRepository.findBySeanceOrderBySentAtAsc(s);
    }

    @GetMapping("/reclamation/{reclamationId}")
    public List<Message> getReclamationMessages(@PathVariable Long reclamationId) {
        Reclamation r = reclamationRepository.findById(reclamationId).get();
        return messageRepository.findByReclamationOrderBySentAtAsc(r);
    }

    @GetMapping("/global")
    public List<Message> getMyGlobalMessages() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email).get();
        return messageRepository.findByRecipientAndSeanceIsNullAndReclamationIsNullOrderBySentAtDesc(user);
    }

    @GetMapping("/my-messages")
    public List<Message> getMyMessages() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(email).get();
        return messageRepository.findByRecipientOrderBySentAtDesc(user);
    }

    @PutMapping("/{id}/read")
    public ResponseEntity<?> markAsRead(@PathVariable Long id) {
        Message msg = messageRepository.findById(id).orElseThrow(() -> new RuntimeException("Message not found"));
        msg.setRead(true);
        messageRepository.save(msg);
        return ResponseEntity.ok().build();
    }
}
