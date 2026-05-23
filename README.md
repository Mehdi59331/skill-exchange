# Skill Exchange Platform

Une plateforme complète d'échange de compétences entre étudiants.

## Architecture
- **Backend**: Java Spring Boot, Spring Security (JWT), Spring Data JPA.
- **Frontend**: React (TypeScript), Tailwind CSS, Lucide-React.
- **Database**: MySQL.

## Structure du Projet
- `skill-exchange/backend`: Code source Spring Boot.
- `skill-exchange/frontend`: Code source React.
- `skill-exchange/database/schema.sql`: Script de création de la base de données.

## Installation et Lancement

### 1. Base de données
- Importer le fichier `database/schema.sql` dans votre serveur MySQL.
- Base de données : `skill_exchange`.

### 2. Backend
- Chemin : `skill-exchange/backend`
- Configuration : Modifier `src/main/resources/application.properties` si nécessaire (username/password MySQL).
- Lancement : `mvn spring-boot:run`

### 3. Frontend
- Chemin : `skill-exchange/frontend`
- Installation : `npm install`
- Lancement : `npm run dev`

## Fonctionnalités Implémentées
- Inscription et Connexion avec JWT.
- Système de Crédits (blocage lors de la demande, transfert lors de la confirmation).
- Dashboard Étudiant avec solde de crédits et profil.
- Modèles de données complets pour les séances, évaluations et réclamations.
