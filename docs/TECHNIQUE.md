# Architecture et stockage

## Emplacements

- Serveur HTTP local et API dans `backend/server.py`. Python utilise le module standard `sqlite3`.
- Base de données dans `data/progress.sqlite3`. La base est **SQLite, une base SQL**, stockée dans un fichier. Les réponses et les détails de chaque activité sont encodés en JSON dans une colonne SQL.
- Cours, consignes, textes, corrigés, vocabulaire et traductions dans `frontend/content/`.
- Supports PDF, audio et images dans `materials/ANGLAIS/`, `materials/Bourse Dreem/`, `materials/Navigate B1/` et `materials/img-test/`. Le serveur les lit à la demande, par identifiants autorisés dans `backend/materials.json`.

## Tables SQLite

| Table | Contenu |
| --- | --- |
| `profiles` | Nom du profil, identifiant, sel et empreinte du mot de passe calculée avec PBKDF2-HMAC-SHA256. |
| `sessions` | Empreinte du jeton de session, compte associé et expiration. Le navigateur reçoit un cookie HttpOnly. |
| `progress_events` | Identifiant du profil, identifiant de l’événement, date, type et détails JSON. Le serveur lit et enregistre les événements dans le périmètre du profil connecté. |

Les événements comprennent les tentatives, leurs réponses et corrections, les diagnostics, les examens blancs, les résultats de pratique externe saisis sur le site, les productions textuelles, les brouillons, les visites, les séances, les flashcards et les préférences. La base conserve les nombres de bonnes réponses et de questions. La note s’affiche sur 10 et se recalcule à partir de ces nombres, y compris pour les tentatives de l’ancienne version. Une bonne réponse vaut un point dans une série de dix questions. Le diagnostic a 100 questions et une note ramenée sur 10. Le Band IELTS reste exprimé sur son échelle dédiée.

Le mot de passe en clair, les cours complets et les PDF/audio de référence ne font pas partie de la base. Une recherche envoyée au dictionnaire externe ne crée pas d’entrée dans l’historique. Les **fichiers** produits par un enregistrement Speaking sont dans IndexedDB, dans le navigateur qui les a créés. La base conserve le lien, le moment et la durée de l’enregistrement, ainsi que les textes ou transcriptions enregistrés. Les fichiers audio peuvent être téléchargés dans l’historique.

## Redémarrage et reprise de l’ancienne base

Le même fichier SQLite est rouvert à chaque lancement. Les profils et les données survivent à l’arrêt du serveur et à la fermeture du navigateur. Au passage depuis la version sans profils, le serveur transfère la table `events` vers `progress_events` dans une transaction. Les entrées restent sous le profil historique jusqu’à la création du premier compte. Le formulaire propose **Rattacher à ce profil l’historique enregistré avant la création du compte**. Avec cette option, l’historique est transféré au premier profil. En la décochant, les anciennes lignes restent dans SQLite sans être visibles dans les nouveaux profils.

Le cache LocalStorage conserve une copie et les écritures en attente pour le profil actif. Le mode hors ligne synchronise les changements quand le serveur est joignable. Une déconnexion explicite retire la copie de ce profil de LocalStorage après synchronisation. Les exports JSON et CSV permettent une sauvegarde portable. Les enregistrements audio se téléchargent séparément.

## API

- `GET /api/session`, puis `POST /api/register`, `/api/login` et `/api/logout` pour le profil.
- `GET /api/progress` et `POST /api/progress` pour lire et fusionner des événements version 1.
- `GET /api/materials` et `GET /api/materials/<id>` pour les supports locaux autorisés. Les requêtes partielles permettent la lecture audio.
- Free Dictionary API fournit des définitions et de la phonétique à la demande dans **Ressources IELTS et C1**. Seul le mot recherché est transmis à ce service.

## Exécution

Par défaut le serveur écoute sur 127.0.0.1. Les fonctions de base utilisent Python et SQLite sans paquet Python externe ni clé API. Le cache du service worker permet de revoir les cours après un premier chargement complet. Les identifiants et PDF/audio locaux s’utilisent avec le serveur démarré.

Le conteneur facultatif se lance avec `docker compose up --build`. Il publie uniquement sur l’interface de bouclage, utilise le volume `english-progress` pour sa base et monte `./materials` en lecture seule. Le volume Docker est distinct de la base du lanceur Windows.
