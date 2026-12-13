# English Mastery IELTS

Application éducative gratuite pour progresser de A1 à C1 et préparer l’IELTS Academic. Elle propose des cours de grammaire, conjugaison, vocabulaire, exercices corrigés, diagnostics, examens blancs et suivi personnel.

[![Tests](https://img.shields.io/badge/tests-Python%20%2B%20JavaScript-green)](tests/)
[![Python](https://img.shields.io/badge/Python-3.10%2B-blue)](https://www.python.org/)

## Installation rapide depuis GitHub

Le dépôt contient le code dans le sous-dossier `english-mastery`. Sous Windows :

```powershell
git clone https://github.com/Medash69/English-Mastery-IELTS.git
cd English-Mastery-IELTS\english-mastery
python --version
python backend\server.py --open
```

Ouvre ensuite `http://127.0.0.1:8765/`. Si la commande `python` n’existe pas, utilise `py -3 backend\server.py --open`. Python 3.10 ou plus récent est nécessaire. Node.js 20 ou plus récent est seulement nécessaire pour exécuter les tests JavaScript.

Les supports PDF/audio privés ne sont pas inclus dans Git. Pour obtenir toutes les ressources, copie `materials/` depuis ton ordinateur source dans le dossier cloné. Sans ce dossier, l’application fonctionne mais les ressources locales ne seront pas disponibles.

Parcours personnel d’anglais de A1 à C1 et préparation à l’IELTS Academic. Les cours, corrections et menus sont accessibles en français ou en anglais via le bouton **EN / FR**.

## Démarrer sous Windows

Installer **Python 3.10 ou supérieur** depuis [python.org](https://www.python.org/downloads/windows/) et cocher « Add Python to PATH ». Utiliser un navigateur récent. Double-cliquer sur **Lancer-English-Mastery.cmd** ou ouvrir PowerShell et adapter le chemin au dossier copié.

```powershell
cd ".\english-mastery"
python backend/server.py --open
```

La commande est volontairement relative. Elle fonctionne aussi si le dossier principal est copié, renommé ou déplacé, par exemple dans `D:\Education\English-Mastery-IELTS`.

Ouvrir [English Mastery](http://127.0.0.1:8765/) dans le navigateur. Garder la fenêtre du serveur ouverte pendant l’étude. Ctrl+C arrête le serveur. La commande `python backend/server.py --port 8766` change le port.

Si Windows reconnaît seulement le lanceur Python, utiliser `py -3 backend/server.py --open`. Python suffit pour lancer le site. Node.js est utile pour les tests et Docker est une option de lancement.

## Utilisation conseillée

1. Crée ton profil dans **Mon profil**.
2. Passe le diagnostic général de 100 questions et le diagnostic IELTS.
3. Consulte les recommandations dans **Mon parcours** et **Mes points faibles**.
4. Étudie une règle, puis fais les séries **Identifier**, **Appliquer** et **En contexte**.
5. Travaille Listening, Reading, Writing et Speaking avec les examens blancs.
6. Consulte **Historique des tests** et exporte régulièrement ta progression depuis **Paramètres**.

Chaque question vaut un point. Les exercices sont notés sur 10. La progression est enregistrée dans `data/progress.sqlite3` et synchronisée avec le navigateur du profil connecté.

## Hébergement et GitHub Pages

GitHub peut héberger le dépôt et publier une version **statique** avec GitHub Pages. En revanche, GitHub Pages ne peut pas exécuter `backend/server.py` ni Python côté serveur. GitHub Pages est destiné aux fichiers statiques et ne prend pas en charge les langages serveur comme Python ([documentation GitHub Pages](https://docs.github.com/en/enterprise-cloud%40latest/pages/getting-started-with-github-pages/creating-a-github-pages-site)).

- GitHub Pages convient pour une démonstration des cours statiques.
- GitHub Pages ne convient pas à la version complète avec profils, historique, SQLite et API.
- Pour la version complète, déploie Docker ou le serveur Python sur Render, Railway, Fly.io ou un VPS.

Pour activer Pages, ouvre **Settings → Pages → Build and deployment**, choisis **GitHub Actions**, puis publie uniquement une version statique. GitHub recommande une action qui publie un artefact statique après chaque push ([configuration Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-github-pages-site)). Cette version n’aura pas le backend ni la sauvegarde des profils.

Pour lancer la version complète avec Docker :

```powershell
cd English-Mastery-IELTS\english-mastery
docker compose up --build
```

Le déploiement public doit utiliser HTTPS, une sauvegarde persistante de `data/`, des variables secrètes hors du dépôt et des supports dont les licences autorisent la redistribution.

### Déployer la version complète avec Render

1. Crée un compte sur [Render](https://render.com/).
2. Choisis **New → Web Service**.
3. Connecte le dépôt `Medash69/English-Mastery-IELTS`.
4. Comme **Root Directory**, indique `english-mastery`.
5. Choisis **Docker** comme environnement.
6. Lance le déploiement.

Le serveur lit automatiquement la variable `PORT` fournie par Render. Pour conserver les profils et les résultats après un redémarrage, ajoute un disque persistant monté sur `/app/data`. Sans disque persistant, le site fonctionne mais la base SQLite peut être perdue lors d’un nouveau déploiement.

Les supports privés dans `materials/` ne sont pas envoyés par le dépôt public. Pour les utiliser sur Render, utilise un dépôt privé ou un stockage privé autorisé. Ne publie pas de PDF, audio ou données d’utilisateurs sans vérifier les droits.

## Où commencer

Si le site tournait déjà avant cette mise à jour, arrête-le avec Ctrl+C et relance-le depuis le même dossier. Ouvre **Mon profil** et crée un profil avec ton nom et un mot de passe. Pour récupérer ta progression existante, garde l’option de rattachement cochée lors de la création du premier profil. Au lancement suivant, utilise le même profil si une connexion est demandée.

Passe le **Test de niveau** de 100 questions ou ouvre **Grammaire**, puis travaille une règle en trois séries de dix questions. Chaque bonne réponse rapporte un point et les notes s’affichent sur 10. **Historique des tests** regroupe tes évaluations et tes exercices. La page **Paramètres** permet d’exporter ou de réimporter la progression.

## Les interfaces et leur rôle

| Page | Utilisation |
|---|---|
| [Tableau de bord](http://127.0.0.1:8765/#home) | Voir la progression, l’activité récente et l’objectif IELTS. |
| [Test de niveau](http://127.0.0.1:8765/#diagnostic) | Passer le diagnostic général de 100 questions ou le diagnostic IELTS à six volets. Chaque bilan recommande des cours et des exercices. |
| [Grammaire](http://127.0.0.1:8765/#grammar) et [Exercices](http://127.0.0.1:8765/#exercises) | Ouvrir une carte de chapitre, consulter les règles et exemples ou lancer une série corrigée. |
| [Conjugaison](http://127.0.0.1:8765/#conjugation), [Verbes irréguliers](http://127.0.0.1:8765/#verbs) et [Vocabulaire](http://127.0.0.1:8765/#vocabulary) | Taper ou sélectionner un verbe du catalogue, comparer ses formes et réviser les mots avec les flashcards. |
| [IELTS Academic](http://127.0.0.1:8765/#ielts) et [Examens blancs](http://127.0.0.1:8765/#mock) | Travailler les quatre épreuves ou les passer en temps limité. Listening et Reading ont une correction automatique. Writing et Speaking proposent des grilles d’autoévaluation. |
| [Map Descriptions](http://127.0.0.1:8765/#lesson/map-descriptions) | Comparer deux plans, étudier un exemple de rédaction et faire trois séries de dix questions. |
| [Mon parcours](http://127.0.0.1:8765/#path), [Mes points faibles](http://127.0.0.1:8765/#weak) et [Planning](http://127.0.0.1:8765/#plan) | Organiser tes révisions à partir des résultats et des erreurs. |
| [Historique des tests](http://127.0.0.1:8765/#tests), [Profil](http://127.0.0.1:8765/#profile) et [Paramètres](http://127.0.0.1:8765/#settings) | Revoir les tentatives, gérer la connexion et exporter ou importer la progression. |
| [Ressources IELTS et C1](http://127.0.0.1:8765/#resources) | Ouvrir les PDF et les pistes fournies, consulter les ressources externes et rechercher un mot. |

## Technologies, fichiers et API

- `frontend/` contient les pages, le CSS, les modules JavaScript natifs et les cours, questions et corrigés dans `frontend/content/`. Le site se lance directement avec ces fichiers. React, Vite et une étape de compilation sont superflus pour ce projet.
- `backend/server.py` sert l’interface et les API avec la bibliothèque standard de Python. `backend/materials.json` associe les identifiants des supports aux fichiers locaux autorisés.
- `data/progress.sqlite3` est la base SQLite. Elle conserve les profils, les empreintes protégées des mots de passe, les sessions et les événements de progression, dont les réponses, résultats, brouillons et réglages. Le serveur rouvre cette base au redémarrage.
- Le navigateur garde une copie locale de la progression et utilise un service worker pour mettre en cache l’interface. Les enregistrements du micro restent dans IndexedDB sur le navigateur où ils ont été faits. Les pistes des sujets sont des fichiers audio du dossier source. La lecture de certains exemples utilise la synthèse vocale du navigateur.

| Route | Rôle |
|---|---|
| `GET /api/session` | Lire l’état du profil et de la session. |
| `POST /api/register`, `/api/login`, `/api/logout` | Créer un profil, ouvrir ou fermer une session. |
| `GET /api/progress`, `POST /api/progress` | Lire et synchroniser les événements d’étude. |
| `GET /api/materials` | Lister les supports disponibles sur ce PC. |
| `GET /api/materials/<id>` | Ouvrir un PDF ou lire une piste audio. Les requêtes partielles permettent d’avancer dans une piste. |

Le dictionnaire appelle [Free Dictionary API](https://dictionaryapi.dev/) lorsqu’un mot est recherché. Les liens externes incluent les [exemples IELTS Academic](https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test), les [examens blancs du British Council](https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic) et les [exemples Cambridge C1](https://www.cambridgeenglish.org/exams-and-tests/qualifications/advanced/preparation/).

## Transférer le projet sur un autre PC

1. Sur le PC source, synchronise ta progression puis exporte si besoin le JSON depuis **Paramètres**. Arrête le serveur avec **Ctrl+C** avant de copier la base.
2. Copie le dossier `english-mastery` sur le nouveau PC. Conserve cette arborescence.

   ```text
   english-mastery/
   ├── backend/          serveur et manifeste des supports
   ├── frontend/content/ cours et exercices
   ├── materials/
   │   ├── ANGLAIS/
   │   ├── Bourse Dreem/
   │   ├── img-test/
   │   └── Navigate B1/       supports Navigate réunis
   ├── data/             SQLite et progression personnelle
   ├── docs/
   ├── tests/
   └── Lancer-English-Mastery.cmd
   ```

3. Inclus le dossier `data/` pour conserver les profils et résultats. Pour recommencer, laisse Python créer une base vide. Le JSON s’importe depuis **Paramètres**. Le TXT est un relevé lisible des cours consultés et des évaluations. Les fichiers du micro peuvent être téléchargés séparément depuis **Historique**.
4. Installe Python puis double-clique sur **Lancer-English-Mastery.cmd**. Tu peux aussi lancer `python backend/server.py --open` depuis le nouveau dossier.

### Ajouter un support ou préparer Git

- Pour ajouter une ressource privée, range le fichier dans `materials/` et inscris son chemin dans `backend/materials.json`. Les chemins sans préfixe sont relatifs à `materials/ANGLAIS/`. Les chemins commençant par `Bourse Dreem/` ou `Navigate B1/` sont relatifs à `materials/`.
- Pour modifier un cours, commence dans `frontend/content/`. Les synthèses Navigate B1 sont dans `navigate.js`.
- Initialise Git depuis `english-mastery/`. Le dossier `materials/`, la base privée dans `data/` et `node_modules/` sont ignorés. Distribue les supports privés séparément selon tes droits.
- Le navigateur conserve une copie de la progression dans LocalStorage. Le cookie est réservé à la session. SQLite synchronise et protège la progression entre les sessions. Les sauvegardes JSON et TXT se téléchargent à la demande.

Commandes Git recommandées, à exécuter dans `english-mastery/` après avoir vérifié `git status` :

```powershell
git init
git branch -M main
git status --short
git add .
git commit -m "Initial English Mastery IELTS platform"
# Après création d’un dépôt vide sur GitHub ou GitLab :
git remote add origin https://github.com/UTILISATEUR/english-mastery.git
git push -u origin main
```

Le premier commit n’inclut pas les supports privés, la base SQLite, les secrets ni `node_modules/`, car ils sont ignorés par `.gitignore`. Pour partager le projet sur un autre PC, transfère `materials/` séparément et exporte la progression depuis **Paramètres**. Si les PDF/audio sont libres de redistribution, retire `/materials/` de `.gitignore` après vérification de leurs licences, puis ajoute-les explicitement.

### Les trois dossiers voisins

- `english-mastery/` est le projet à lancer et à versionner. Il contient le serveur Python, l’interface, les cours, la base `data/` et les supports `materials/`.
- `tmp/` est un espace de travail temporaire créé pendant l’OCR, la conversion ou les vérifications. Il n’est pas utilisé par le serveur et peut être vidé après validation.
- `.english-mastery-translation/` contient l’outillage local de traduction et son modèle Argos/ CTranslate2. Il sert à fabriquer ou corriger les traductions, pas à lancer le site. Il est volumineux et doit rester hors de Git.

Ces deux derniers dossiers peuvent rester à côté du projet. Pour déplacer le site, copie seulement `english-mastery/` et, si nécessaire, les supports privés qui sont dans `english-mastery/materials/`.

### Variante Docker

Installer Docker Desktop avec Compose, puis exécuter `docker compose up --build` depuis le projet. Les deux dossiers de supports sont montés en lecture seule. Docker utilise le volume `english-progress` pour la base et le serveur Python lancé directement utilise le dossier `data\` du projet. Pour transférer la progression de Docker via l’interface, exporter le JSON depuis l’ancien site puis l’importer dans le profil du nouveau site.

## Vérifier le projet

```powershell
python -m unittest discover -s tests -p "test_*.py" -v
npm test
```

Les commandes JavaScript nécessitent Node.js 20 ou supérieur.

Le scénario navigateur est facultatif pour le démarrage du site. Pour le rejouer, installe Playwright avec `npm install --no-save playwright` et utilise `node --test tests/browser.test.cjs`. Le test utilise Chrome et une base temporaire. Si Chrome est installé ailleurs, renseigne `ENGLISH_CHROME` avec le chemin de son exécutable.

## Documentation

- [Sources](docs/SOURCES.md)
- [Couverture par fichier](docs/CONTENT_COVERAGE.md)
- [Nouveaux dossiers et vérification IELTS](docs/NEW_CONTENT_COVERAGE.md)
- [Feuille de route et limites](docs/ROADMAP.md)
- [Architecture technique](docs/TECHNIQUE.md)
- [Rapport des tests](docs/TESTS.md)
