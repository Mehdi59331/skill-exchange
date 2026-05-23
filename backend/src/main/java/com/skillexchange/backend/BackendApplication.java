package com.skillexchange.backend;

import com.skillexchange.backend.model.Competence;
import com.skillexchange.backend.model.User;
import com.skillexchange.backend.repository.CompetenceRepository;
import com.skillexchange.backend.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Arrays;

@SpringBootApplication
public class BackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(BackendApplication.class, args);
	}

	@Bean
	public CommandLineRunner initData(UserRepository userRepository, CompetenceRepository competenceRepository, PasswordEncoder encoder) {
		return args -> {
			System.err.println("RUNNING DATA INITIALIZATION...");
			userRepository.findByEmail("admin@skill.com").ifPresentOrElse(
				admin -> {
					admin.setMotDePasse(encoder.encode("admin123"));
					userRepository.save(admin);
					System.err.println("Admin password reset to: admin123");
				},
				() -> {
					User admin = new User();
					admin.setNom("Admin");
					admin.setPrenom("System");
					admin.setEmail("admin@skill.com");
					admin.setMotDePasse(encoder.encode("admin123"));
					admin.setRole(User.Role.ADMIN);
					admin.setStatut(User.Statut.ACTIVE);
					userRepository.save(admin);
					System.err.println("Admin user created: admin@skill.com / admin123");
				}
			);

			if (competenceRepository.count() == 0) {
				Competence c1 = new Competence(); c1.setNomCompetence("Java Programming"); c1.setCategorie("Computer Science");
				Competence c2 = new Competence(); c2.setNomCompetence("English Conversation"); c2.setCategorie("Languages");
				Competence c3 = new Competence(); c3.setNomCompetence("Calculus"); c3.setCategorie("Mathematics");
				Competence c4 = new Competence(); c4.setNomCompetence("UI/UX Design"); c4.setCategorie("Arts");
				competenceRepository.saveAll(Arrays.asList(c1, c2, c3, c4));
				System.err.println("Initial competences created.");
			}
		};
	}
}
