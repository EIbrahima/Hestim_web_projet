# Hestim_web_projet
Application web de gestion de taches (To-Do list) développée en Javascript.
Voici le contenu complet et mis à jour pour votre fichier **README.md**, en intégrant votre structure personnalisée avec les détails techniques exacts de votre code :


## 🏗️ Architecture du projet
- **`To_do_list.html`** : Point d'entrée de l'application contenant la structure DOM, l'interface de connexion et les styles CSS (incluant la gestion du Dark Mode).
- **`script.js`** : Moteur logique gérant le stockage des données, les opérations de modification et l'algorithme de tri des tâches.
- **`page.js`** : Gestionnaire d'interface s'occupant de l'authentification simulée, du filtrage de recherche et des événements de thème.

## 🧠 Concepts mis en œuvre
- **Manipulation du DOM** : Création dynamique d'éléments de liste et mise à jour en temps réel de l'affichage lors de l'ajout ou de la suppression de tâches.
- **Gestion des États** : Suivi précis du statut des tâches (faites vs restantes) avec un affichage statistique dynamique.
- **Persistance LocalStorage** : Implémentation d'une logique de sauvegarde segmentée par utilisateur (`tasks_nomUtilisateur`) pour conserver les données après déconnexion.
- **Tri Sémantique** : Algorithme plaçant automatiquement les tâches contenant le mot "urgent" en priorité haute avec un style visuel spécifique.

## 📊 Roadmap de développement
-  Interface de base (HTML/CSS)
-  Logique d'ajout/suppression (JS)
-  Système de sauvegarde par utilisateur (LocalStorage)
-  Recherche dynamique et Mode Sombre
-  Ajout de catégories de tâches (En cours)
-  Migration vers une persistance SQL (Prochaine étape)

---
*Projet réalisé dans un cadre académique pour valider les compétences en développement web front-end.*
