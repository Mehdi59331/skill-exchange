INSERT INTO competences (nom_competence, categorie, description) VALUES 
('Java Programming', 'Computer Science', 'Introduction to Java and OOP'),
('English Conversation', 'Languages', 'Practice speaking with a peer'),
('Calculus', 'Mathematics', 'Derivatives and integrals'),
('Python for Data Science', 'Computer Science', 'Pandas, Numpy and Matplotlib'),
('UI/UX Design', 'Arts', 'Figma and design principles');

-- Create an admin user (password: admin123)
-- Hash for 'admin123' is '$2a$10$8.UnVuG9HHgffUDAlk8qfOuVGkqRzgVymGe07xd00DMxs.TVuHGC2'
INSERT INTO users (nom, prenom, email, mot_de_passe, role, statut) VALUES 
('Admin', 'System', 'admin@skill.com', '$2a$10$8.UnVuG9HHgffUDAlk8qfOuVGkqRzgVymGe07xd00DMxs.TVuHGC2', 'ADMIN', 'ACTIVE');
