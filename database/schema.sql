CREATE DATABASE IF NOT EXISTS skill_exchange;
USE skill_exchange;

-- Table: users
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    mot_de_passe VARCHAR(255) NOT NULL,
    role ENUM('STUDENT', 'ADMIN') NOT NULL,
    statut ENUM('ACTIVE', 'INACTIVE') DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: students
CREATE TABLE IF NOT EXISTS students (
    user_id INT PRIMARY KEY,
    niveau VARCHAR(50),
    filiere VARCHAR(100),
    solde_credits INT DEFAULT 5,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Table: competences
CREATE TABLE IF NOT EXISTS competences (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom_competence VARCHAR(100) NOT NULL,
    categorie VARCHAR(100),
    description TEXT
);

-- Table: student_competences
CREATE TABLE IF NOT EXISTS student_competences (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    competence_id INT NOT NULL,
    type ENUM('PROPOSED', 'REQUESTED') NOT NULL,
    niveau VARCHAR(50),
    FOREIGN KEY (student_id) REFERENCES students(user_id) ON DELETE CASCADE,
    FOREIGN KEY (competence_id) REFERENCES competences(id) ON DELETE CASCADE
);

-- Table: seances
CREATE TABLE IF NOT EXISTS seances (
    id INT AUTO_INCREMENT PRIMARY KEY,
    formateur_id INT NOT NULL,
    demandeur_id INT NOT NULL,
    competence_id INT NOT NULL,
    date_seance DATE NOT NULL,
    heure_debut TIME NOT NULL,
    duree INT NOT NULL, -- in minutes
    mode ENUM('ONLINE', 'IN_PERSON') NOT NULL,
    lieu_ou_lien VARCHAR(255),
    statut ENUM('PENDING', 'ACCEPTED', 'REJECTED', 'COMPLETED', 'CANCELLED') DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (formateur_id) REFERENCES students(user_id),
    FOREIGN KEY (demandeur_id) REFERENCES students(user_id),
    FOREIGN KEY (competence_id) REFERENCES competences(id)
);

-- Table: evaluations
CREATE TABLE IF NOT EXISTS evaluations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    seance_id INT NOT NULL,
    evaluator_id INT NOT NULL,
    evaluated_id INT NOT NULL,
    note_ponctualite INT CHECK (note_ponctualite BETWEEN 1 AND 5),
    note_qualite_cours INT CHECK (note_qualite_cours BETWEEN 1 AND 5),
    note_respect_temps INT CHECK (note_respect_temps BETWEEN 1 AND 5),
    commentaire TEXT,
    date_evaluation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (seance_id) REFERENCES seances(id) ON DELETE CASCADE,
    FOREIGN KEY (evaluator_id) REFERENCES students(user_id),
    FOREIGN KEY (evaluated_id) REFERENCES students(user_id)
);

-- Table: credit_operations
CREATE TABLE IF NOT EXISTS credit_operations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    nombre_credits INT NOT NULL,
    type_operation ENUM('CREDIT', 'DEBIT', 'LOCK', 'UNLOCK') NOT NULL,
    seance_id INT,
    date_operation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(user_id),
    FOREIGN KEY (seance_id) REFERENCES seances(id)
);

-- Table: reclamations
CREATE TABLE IF NOT EXISTS reclamations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    admin_id INT,
    sujet VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    statut ENUM('PENDING', 'RESOLVED') DEFAULT 'PENDING',
    date_reclamation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(user_id),
    FOREIGN KEY (admin_id) REFERENCES users(id)
);

-- Initial Competences (optional)
INSERT IGNORE INTO competences (nom_competence, categorie) VALUES 
('Java Programming', 'Computer Science'),
('English Conversation', 'Languages'),
('Mathematics', 'Sciences'),
('Graphic Design', 'Arts');
