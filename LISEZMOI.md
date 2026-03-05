# Agri-RMS Backend

Ce projet est une application backend développée avec **Spring Boot** et **Kotlin** pour la gestion d'exploitations agricoles (Agri-RMS). Il fournit des API REST pour la gestion des exploitations, des parcelles, des stocks, des activités et des utilisateurs.

## Prérequis

- **Java 17** ou une version ultérieure (Recommandé : Java 24).
- **Gradle** (inclus via le wrapper `./gradlew`).

## Installation et Lancement

1.  **Cloner ou extraire le projet** dans un dossier.
2.  **Ouvrir un terminal** dans le dossier racine du projet.
3.  **Lancer l'application** avec la commande suivante :
    ```bash
    ./gradlew bootRun
    ```
4.  L'application sera accessible sur `http://localhost:8080`.
5.  La documentation de l'API (Swagger UI) sera disponible sur `http://localhost:8080/swagger-ui.html`.

## Base de Données

Le projet utilise **SQLite** (`database.sqlite`). La base de données est automatiquement créée et remplie avec des données de test lors du premier lancement grâce au `DatabaseSeeder`.

### Identifiants par défaut
- **Email** : `admin@example.com`
- **Mot de passe** : `password123`

## Comment partager ce projet

Si vous souhaitez envoyer ce projet à quelqu'un :
1.  **Par Git** : Poussez le code sur un dépôt (GitHub/GitLab) et partagez le lien. (Recommandé)
2.  **Par Archive (ZIP)** : Compressez le dossier racine du projet, en **excluant** les dossiers suivants pour réduire la taille :
    - `.gradle/`
    - `build/`
    - `.idea/`

## Note sur Kotlin
L'utilisation de **Kotlin** n'affecte pas la compatibilité avec d'autres langages comme **Java**. Vous pouvez appeler ces API depuis n'importe quel frontend (Mobile en Kotlin/Swift, Web en React/Kotlin/etc.).

---
*Généré par Antigravity.*
