# Rapport des tests

Vérifications sous Windows, avec Python 3.11 et Node.js 20. Les tests utilisent une base SQLite temporaire ou des événements de test en mémoire.

| Contrôle | Résultat | Vérifications |
| --- | --- | --- |
| JavaScript et contenu | 10 tests réussis | 83 cours, 2 490 questions uniques, 360 questions de niveau C1 avec corrigés dans les deux langues, 100 questions au nouveau diagnostic, 80 pour la relecture de l’ancienne version, notation sur 10 et séparation des caches par profil. |
| Python et SQLite | 12 tests réussis | Migration du premier profil, mots de passe, sessions et données après redémarrage, refus des accès d’un autre profil, réinitialisation par profil, idempotence, fichiers autorisés et streaming audio partiel. |
| Corpus IELTS | Vérifié par les tests JavaScript | Le parcours d’examen blanc garde 40 questions en Listening et 40 en Reading, deux tâches en Writing et trois parties en Speaking. Deux séries supplémentaires se trouvent dans l’entraînement. |
| Supports du dossier local | 11 fichiers disponibles | Les 11 ressources autorisées existent, dont les quatre pistes audio à double extension `.mp3.mpeg`. |
| Lanceur et Docker | Vérifiés | Le script Windows transmet `--help` au serveur et Docker Compose valide sa configuration. |

Le premier passage Chrome a vérifié les cours, les nouvelles séries, le diagnostic de 100 questions, les notes, la navigation mobile et le changement de langue. Il a mis en évidence le problème de lecture des pistes à double extension. Le contrôle de streaming Python repasse avec cette extension. La relance complète de Chrome a été refusée. La migration, l’isolation et la reprise après redémarrage ont donc été vérifiées avec les suites Python et JavaScript.

La base d’étude existante a été contrôlée en lecture seule. Elle contenait un diagnostic et une tentative d’exercice au moment du contrôle.
