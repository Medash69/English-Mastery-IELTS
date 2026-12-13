function rows(block) {
  return block.trim().split('\n').map(line => line.trim().split(' | '));
}

function lesson(module, data) {
  return {
    ...data,
    module,
    examples: rows(data.examples),
    exercises: data.exercises.map(block => rows(block).map(([prompt, answer, reason, alternatives]) => (
      alternatives ? [prompt, answer, reason, alternatives.split(' ~ ')] : [prompt, answer, reason]
    ))),
  };
}

const conditionals = [
  lesson('conditionals', {
    id: 'zero-conditional', title: 'Zero conditional : faits et routines', level: 'B1',
    objective: 'Expliquer une conséquence habituelle ou une règle de fonctionnement.',
    explanation: 'Le zero conditional relie une condition répétable à ce qui se produit en général dans cette situation. Mets habituellement les deux verbes au présent simple. La proposition introduite par if peut ouvrir la phrase et prendre une virgule, ou se placer après le résultat. When convient quand le sens est « chaque fois que ». Pour une décision ponctuelle liée à demain, le first conditional est plus adapté.',
    formulas: ['Affirmation : if [s:Sujet] [v:présent simple], [s:sujet] [v:présent simple]', 'Négation : if [s:Sujet] [a:do/does] [n:not] [v:V1], [s:sujet] [v:présent simple]', 'Question : [a:Do/Does] [s:sujet] [v:V1] if [s:sujet] [v:présent simple]?', 'Question négative : [a:Doesn’t] [s:sujet] [v:V1] if [s:sujet] [v:présent simple]?'],
    examples: `If the humidity rises, the sensor sends an alert. | Si l’humidité augmente, le capteur envoie une alerte. | Deux présents décrivent le fonctionnement régulier du capteur.
    The screen goes dark if you leave it idle. | L’écran s’éteint si tu le laisses inactif. | If suit le résultat, donc la virgule est inutile ici.
    If I skip lunch, I lose focus by three. | Si je saute le déjeuner, je me déconcentre vers trois heures. | La personne décrit une habitude qu’elle a observée.
    When a file is too large, the portal rejects it. | Quand un fichier est trop volumineux, le portail le refuse. | When indique « chaque fois que » dans cette règle technique.
    Does the graph update if a new row appears? | Le graphique se met-il à jour si une nouvelle ligne apparaît ? | Does forme la question dans la proposition principale.`,
    important: ['Vérifie le -s de troisième personne dans chaque proposition.', 'Une proposition en if placée au début se termine généralement par une virgule.'],
    exception: 'Le résultat peut exprimer une capacité générale avec can ou can’t. Exemple original : If the lid is locked, you can’t open the box.',
    error: ['If the router overheats, it stop working.', 'If the router overheats, it stops working.', 'It impose le -s sur stops au présent simple.'],
    hint: 'Ajoute « chaque fois que » mentalement. Si le sens tient, pense au zero conditional.',
    source: ['conditional-pdf', 'toolkit', 'bc-cond'],
    exercises: [`If you close the tab, the counter ___ to zero every time. | goes | Every time indique un résultat systématique. It prend goes. | went ~ goes ~ would go
    Which phrase introduces a rule that happens every time? | When the reader detects a card | When au présent introduit ici un déclencheur régulier. | If the reader had detected a card ~ If the reader were broken ~ When the reader detects a card
    The alarm ___ if the door is left open for more than one minute. | sounds | L’alarme est le sujet singulier d’une règle répétable. | sounds ~ sound ~ had sounded
    Choose the usual punctuation. | If a key expires, the server refuses it. | La condition précède le résultat, donc une virgule sépare les deux blocs. | If a key expires, the server refuses it. ~ If a key expires the server, refuses it. ~ If, a key expires the server refuses it.
    If the pipe gets cold enough, the liquid ___ . | freezes | C’est une conséquence physique régulière. | frozen ~ froze ~ freezes`,
    `The spreadsheet ___ (recalculate) if I edit a value. | recalculates | Le sujet singulier commande le -s.
    If the lift ___ (not move), a warning appears. | does not move | Après does not, move reste à sa base. | doesn't move
    When the temperature reaches the limit, the two fans ___ (start). | start | Le sujet pluriel two fans prend la base sans -s.
    If I leave my badge at home, I ___ (have) to sign in at reception. | have | I garde la forme have pour cette règle d’accès.
    Does the printer beep if it ___ (run) out of paper? | runs | L’inversion concerne la principale. La condition garde it runs.`,
    `Rewrite with if first: The room gets stuffy if we close both windows. | If we close both windows, the room gets stuffy. | Le déplacement de la condition ajoute la virgule.
    Correct: If the password expire, access ends. | If the password expires, access ends. | Password est singulier, donc expires prend -s.
    Replace when with if: When he rushes, he makes mistakes. | If he rushes, he makes mistakes. | Les deux conjonctions introduisent ici le même déclencheur habituel.
    Correct: If the app does not opens, I restart the tablet. | If the app does not open, I restart the tablet. | Does porte l’accord. Open reste à la base. | If the app doesn't open, I restart the tablet.
    Rewrite with the result first: If the battery is low, a light flashes. | A light flashes if the battery is low. | Après la principale, la condition se lit sans virgule.`],
  }),
  lesson('conditionals', {
    id: 'first-conditional', title: 'First conditional : possibilité réelle', level: 'B1',
    objective: 'Relier une situation future possible à une décision, une prévision ou une consigne.',
    explanation: 'Le first conditional présente un événement particulier que tu juges possible, puis sa conséquence. Dans le modèle courant, if est suivi du présent simple et le résultat contient will + base verbale. La négation de chaque bloc se construit séparément. Pour une question sur le résultat, place will avant son sujet. Le zero conditional décrit plutôt un résultat général qui se répète.',
    formulas: ['Affirmation : if [s:sujet] [v:présent simple], [s:sujet] [a:will] [v:V1]', 'Négation : [s:sujet] [a:will] [n:not] [v:V1] if [s:sujet] [a:does] [n:not] [v:V1]', 'Question : [a:Will] [s:sujet] [v:V1] if [s:sujet] [v:présent simple]?', 'Question négative : [a:Won’t] [s:sujet] [v:V1] if [s:sujet] [v:présent simple]?'],
    examples: `If the forecast improves, we’ll hike on Saturday. | Si les prévisions s’améliorent, nous ferons une randonnée samedi. | Saturday et we’ll indiquent un projet précis et conditionnel.
    I won’t submit the paper if the references are incomplete. | Je ne soumettrai pas l’article si les références sont incomplètes. | Won’t annonce une décision négative qui dépend d’un état possible.
    If the lecturer approves the topic, I might study online privacy. | Si l’enseignant valide le sujet, j’étudierai peut-être la vie privée en ligne. | Might indique que la conséquence est elle-même incertaine.
    If the lab is locked, ask the caretaker for a key. | Si le laboratoire est fermé, demande une clé au gardien. | Le résultat est une consigne à l’impératif.
    Will you take notes if the tutor speaks quickly? | Prendras-tu des notes si le tuteur parle vite ? | Will passe devant you dans la principale.`,
    important: ['Dans la condition ordinaire, if prend le présent, même devant un repère futur comme tomorrow.', 'La principale accepte aussi can, may, might ou un impératif selon le sens.'],
    exception: 'Dans un autre emploi, will peut exprimer la volonté après if, comme dans une demande polie. Le modèle de prévision de cette leçon emploie le présent après if.',
    error: ['If the campus will close tomorrow, I’ll work from home.', 'If the campus closes tomorrow, I’ll work from home.', 'La condition donne l’événement possible au présent. Will reste dans le résultat.'],
    hint: 'Dans une hypothèse ouverte sur l’avenir, surligne will dans le résultat et vérifie que le bloc if a son présent.',
    source: ['conditional-pdf', 'toolkit', 'bc-cond'],
    exercises: [`For tomorrow’s journey: If the rail strike goes ahead, we ___ a coach. | will take | Tomorrow annonce une décision liée à un futur possible. | had taken ~ will take ~ would have taken
    If the server ___ tonight, call the support desk. | fails | La condition future ordinaire conserve le présent simple. | will fail ~ fail ~ fails
    Choose the standard question. | Will they cancel if the venue closes? | Will ouvre la principale et closes reste au présent après if. | Will they cancel if the venue closes? ~ Do they will cancel if the venue closes? ~ Will they cancel if will the venue close?
    Which result expresses future uncertainty? | we might postpone the demo | Might ajoute une incertitude sur la conséquence. | we postponed the demo ~ we might postpone the demo ~ we have postponed the demo
    If Lina ___ the deadline, she won’t get feedback this week. | misses | Le sujet Lina prend le -s au présent de la condition. | missed ~ misses ~ will miss`,
    `If we finish this chapter today, I ___ (will / start) the next one tomorrow. | will start | Will et la base start signalent le résultat prévu. | 'll start
    We won’t eat outdoors if the wind ___ (get) stronger. | gets | If introduit la condition au présent. Wind est singulier.
    If he ___ (not agree), we’ll look for another room. | does not agree | Does not construit la condition négative au présent. | doesn't agree
    Will you bring a charger if the table ___ (have) a socket? | has | Has s’accorde avec table. Will reste dans la principale.
    If the microphone stops working, ___ (imperative: switch) to the backup. | switch | La conséquence est une instruction à la base verbale.`,
    `Correct: If you will arrive early, we’ll get a seat. | If you arrive early, we’ll get a seat. | La prévision emploie will dans le résultat. | If you arrive early, we will get a seat.
    Make a question: You will email the tutor if the file is missing. | Will you email the tutor if the file is missing? | Will passe devant you. Le bloc if garde son ordre.
    Make the result negative: If the room is full, we will enter. | If the room is full, we won’t enter. | Won’t nie la décision d’entrer. | If the room is full, we will not enter.
    Put the condition first: I’ll check the timetable if the app works. | If the app works, I’ll check the timetable. | La condition en tête est suivie d’une virgule. | If the app works, I will check the timetable.
    Correct: If will Mina finish by six, she can join us. | If Mina finishes by six, she can join us. | If prend l’ordre sujet + présent. Can exprime la possibilité qui en résulte.`],
  }),
  lesson('conditionals', {
    id: 'second-conditional', title: 'Second conditional : hypothèse présente ou future', level: 'B1',
    objective: 'Imaginer une réalité différente et formuler des conseils hypothétiques.',
    explanation: 'Le second conditional sert à imaginer une situation actuelle ou future dont tu considères la réalisation comme peu probable, lointaine ou contraire aux faits. Le past simple après if crée cette distance, même avec now ou tomorrow. Place would, could ou might devant la base verbale dans le résultat. Le first conditional présente une possibilité plus ouverte du point de vue du locuteur.',
    formulas: ['Affirmation : if [s:sujet] [v:prétérit], [s:sujet] [a:would/could/might] [v:V1]', 'Négation : if [s:sujet] [a:did] [n:not] [v:V1], [s:sujet] [a:would] [n:not] [v:V1]', 'Question : [a:Would] [s:sujet] [v:V1] if [s:sujet] [v:prétérit]?', 'Question négative : [a:Wouldn’t] [s:sujet] [v:V1] if [s:sujet] [v:prétérit]?'],
    examples: `If my studio had space, I would buy a bigger desk. | Si mon studio était plus grand, j’achèterais un bureau plus grand. | Had imagine une situation différente de celle d’aujourd’hui.
    If I were you, I would explain the graph before quoting figures. | À ta place, j’expliquerais le graphique avant de citer les chiffres. | If I were you est une formule de conseil.
    We could meet more often if you lived nearby. | Nous pourrions nous voir plus souvent si tu habitais près d’ici. | Could exprime la possibilité créée par l’hypothèse.
    If the city lowered the fare, more commuters might take the tram. | Si la ville baissait le tarif, davantage de navetteurs prendraient peut-être le tram. | Might présente la conséquence comme incertaine.
    Would you apply if the course were taught online? | Candidaterais-tu si le cours était donné en ligne ? | Would ouvre la question et were signale l’hypothèse.`,
    important: ['Le past simple de la condition marque souvent la distance par rapport à la réalité actuelle ou future.', 'Pour un conseil, retiens le bloc complet If I were you, I would…'],
    exception: 'On entend was avec I/he/she/it dans des conditions hypothétiques informelles. Were convient à tous les sujets dans un registre soigné.',
    error: ['If I would have more space, I would store the bike inside.', 'If I had more space, I would store the bike inside.', 'Had porte l’hypothèse. Would introduit sa conséquence.'],
    hint: 'Relis la condition avec « imaginons que ». Avec would + V1 et une hypothèse actuelle, cherche le prétérit après if.',
    source: ['conditional-pdf', 'toolkit', 'bc-cond'],
    exercises: [`I live far away. If I ___ closer, I would cycle to class. | lived | L’hypothèse contredit ma situation actuelle. | live ~ would live ~ lived
    Choose the usual form for giving advice. | If I were you, I would ask for a receipt. | If I were you est la formule conventionnelle. | If I am you, I will ask for a receipt. ~ If I were you, I would ask for a receipt. ~ If I would be you, I asked for a receipt.
    If we had a larger budget next year, we ___ an extra tutor. | could hire | Could + V1 montre une possibilité hypothétique. | could hire ~ had hired ~ could have hired
    Which part describes the imagined condition? | if the data were available | If ouvre la condition, ici présentée comme éloignée de la réalité. | the report might be stronger ~ if the data were available ~ the report is stronger
    They would move if rent ___ cheaper elsewhere. | were | Were signale une hypothèse au présent dans le registre soigné. | would be ~ is ~ were`,
    `If he ___ (know) the answer, he would raise his hand. | knew | Knew est le prétérit de know dans l’hypothèse.
    We ___ (would / not / rent) the van if we had a car. | would not rent | Would not précède la base rent. | wouldn't rent
    If I ___ (be, formal) in your position, I would keep a copy. | were | Were est la forme soignée pour une situation imaginée avec I.
    If I ___ (not work) evenings, I could join the class. | did not work | Did porte le prétérit de la négation. | didn't work
    Would you agree if they ___ (offer) free training? | offered | Le résultat interrogatif commence par would. Offered reste dans la condition.`,
    `Correct: If he would own a bike, he would cycle to work. | If he owned a bike, he would cycle to work. | Owned crée l’hypothèse actuelle et would cycle son résultat. | If he owned a bike, he’d cycle to work.
    Make a question: You would study abroad if you had enough money. | Would you study abroad if you had enough money? | Would passe devant le sujet de la principale.
    Put the condition last: If I knew her number, I would call her. | I would call her if I knew her number. | La condition finale suit le résultat sans virgule. | I’d call her if I knew her number.
    Correct: If we didn’t lived abroad, we would visit you more often. | If we didn’t live abroad, we would visit you more often. | Après didn’t, live reste à la base. | If we did not live abroad, we would visit you more often.
    Make a hypothetical suggestion beginning “If I were you” from: Check the train times. | If I were you, I would check the train times. | If I were you transforme une consigne en conseil. | If I were you, I’d check the train times.`],
  }),
  lesson('conditionals', {
    id: 'third-conditional', title: 'Third conditional : passé irréel', level: 'B2',
    objective: 'Décrire un passé alternatif et distinguer sa condition de son résultat.',
    explanation: 'Le third conditional imagine ce qui se serait produit si un événement passé avait été différent. Il permet de formuler un regret, une analyse rétrospective ou une conséquence évitée. Le bloc if contient had + participe passé et le résultat would have + participe passé. Les deux événements sont passés. Si la conséquence imaginée concerne aujourd’hui, étudie la structure mixte.',
    formulas: ['Affirmation : if [s:sujet] [a:had] [v:V3], [s:sujet] [a:would have] [v:V3]', 'Négation : if [s:sujet] [a:had] [n:not] [v:V3], [s:sujet] [a:would] [n:not] [a:have] [v:V3]', 'Question : [a:Would] [s:sujet] [a:have] [v:V3] if [s:sujet] [a:had] [v:V3]?', 'Question négative : [a:Wouldn’t] [s:sujet] [a:have] [v:V3] if [s:sujet] [a:had] [v:V3]?'],
    examples: `If I had scanned the receipt, I would have claimed the refund. | Si j’avais scanné le reçu, j’aurais demandé le remboursement. | Le scan et la demande appartiennent à un scénario passé alternatif.
    We wouldn’t have missed the talk if the email had included the room number. | Nous n’aurions pas manqué la conférence si le courriel avait indiqué le numéro de salle. | Le résultat irréel est négatif. En réalité, la conférence a été manquée.
    If Noor had kept the raw data, she could have checked the outliers. | Si Noor avait gardé les données brutes, elle aurait pu vérifier les valeurs aberrantes. | Could have met l’accent sur une possibilité perdue.
    If you hadn’t switched seats, you might have seen the demonstration. | Si tu n’avais pas changé de place, tu aurais peut-être vu la démonstration. | Might have ne garantit pas le résultat imaginé.
    Would you have joined the workshop if the fee had been lower? | Aurais-tu participé à l’atelier si les frais avaient été moins élevés ? | Would s’inverse avec you dans la question.`,
    important: ['Repère deux participes passés dans le modèle standard. Vérifie surtout les formes irrégulières comme seen, written et taken.', 'Dans I’d known, ’d signifie had. Dans I’d have checked, ’d signifie would.'],
    exception: 'Dans un style formel, Had we checked… équivaut à If we had checked… L’inversion permet d’omettre if.',
    error: ['If I would have checked the address, I would have found the office.', 'If I had checked the address, I would have found the office.', 'La condition prend had + V3. Would have + V3 donne la conséquence.'],
    hint: 'Imagine deux colonnes, « j’avais fait » et « j’aurais fait ». Place had dans la première et would have dans la seconde.',
    source: ['conditional-pdf', 'toolkit', 'bc-mixed'],
    exercises: [`If the builders ___ the slope, the drain would have worked. | had checked | La vérification passée n’a pas eu lieu. Had checked ouvre le scénario alternatif. | would have checked ~ had checked ~ checked
    The files were lost. I would have copied them if I ___ about the fault. | had known | Known est le participe de know et suit had. | knew ~ had knew ~ had known
    If we had frozen the samples, we ___ them yesterday. | could have reused | Could have + V3 exprime une possibilité passée non réalisée. | could reuse ~ could have reused ~ can have reused
    Which answer reports both a past condition and a past result? | If I had set an alarm, I would have arrived yesterday. | Les deux blocs utilisent un participe passé avec had ou would have. | If I set an alarm, I will arrive tomorrow. ~ If I had set an alarm, I would have arrived yesterday. ~ If I had set an alarm, I would be awake now.
    We wouldn’t have bought the tickets if we ___ the reviews. | had read | Le résultat passé alternatif renvoie à une autre action passée après if. | read tomorrow ~ had read ~ would have read`,
    `If I ___ (save) the draft, I would have restored it. | had saved | Had saved situe la condition dans le passé irréel. | 'd saved
    He would have arrived earlier if he ___ (not take) the wrong tram. | had not taken | Taken est V3 et not suit had. | hadn't taken
    If she had checked the map, she might have ___ (choose) a safer path. | chosen | Choose donne chose au prétérit et chosen au participe.
    If we had found the leak, we ___ (would / prevent) the flood. | would have prevented | Would have + V3 construit le résultat alternatif. | 'd have prevented
    Would they have ___ (come) if the invitation had arrived? | come | Come est à la fois la base et le participe du verbe.`,
    `Correct: If I had saw the notice, I would have replied. | If I had seen the notice, I would have replied. | See a pour V3 seen, tandis que saw est V2. | If I’d seen the notice, I’d have replied.
    Correct: We would have took a taxi if the buses had stopped. | We would have taken a taxi if the buses had stopped. | Après would have, take devient taken. | We’d have taken a taxi if the buses had stopped.
    Put the condition first: I could have sent help if I had known your address. | If I had known your address, I could have sent help. | Une virgule sépare la condition placée en tête.
    Make the condition negative: If she had clicked the link, she would have seen the message. | If she had not clicked the link, she would have seen the message. | Had not + V3 place la négation dans la condition. | If she hadn’t clicked the link, she would have seen the message.
    Make a question: They would have changed seats if you had asked. | Would they have changed seats if you had asked? | Would s’inverse avec they. Le reste de la structure demeure après le sujet.`],
  }),
  lesson('conditionals', {
    id: 'mixed-conditionals', title: 'Mixed conditionals : croiser passé et présent', level: 'B2',
    objective: 'Choisir la forme de chaque proposition d’après son propre repère temporel.',
    explanation: 'Le conditionnel mixte relie une situation passée à un résultat actuel, ou une caractéristique actuelle et durable à un résultat passé imaginé. Pour le premier sens, place had + V3 dans la condition et would + V1 dans la principale. Pour le second, place le prétérit dans la condition et would have + V3 dans la principale. Vérifie les deux repères avant de choisir les formes.',
    formulas: ['Passé → présent : if [s:sujet] [a:had] [v:V3], [s:sujet] [a:would] [v:V1] [t:now]', 'Présent durable → passé : if [s:sujet] [v:prétérit], [s:sujet] [a:would have] [v:V3] [t:yesterday]', 'Négation : if [s:sujet] [a:had] [n:not] [v:V3], [s:sujet] [a:would] [v:V1]', 'Question : [a:Would] [s:sujet] [v:V1] [t:now] if [s:sujet] [a:had] [v:V3]?'],
    examples: `If I had chosen that flat, I would live near the station now. | Si j’avais choisi cet appartement, j’habiterais près de la gare maintenant. | Un choix passé a un effet imaginé dans le présent.
    If she were more confident, she would have answered the examiner yesterday. | Si elle avait davantage confiance en elle, elle aurait répondu à l’examinateur hier. | Un trait durable explique une réaction passée.
    If the update hadn’t failed, the dashboard would be online now. | Si la mise à jour n’avait pas échoué, le tableau de bord serait en ligne maintenant. | Hadn’t failed vise l’incident passé, would be l’état actuel.
    If I knew how to swim, I would have joined the rescue practice last week. | Si je savais nager, j’aurais participé à l’exercice de sauvetage la semaine dernière. | Knew décrit une compétence actuelle et durable supposée.
    Would you feel safer now if you had changed the lock? | Te sentirais-tu plus en sécurité maintenant si tu avais changé la serrure ? | Le changement passé aurait un effet sur le sentiment actuel.`,
    important: ['Trace une flèche entre le moment de la condition et celui du résultat.', 'Were ou knew peuvent décrire un état durable qui existait déjà au moment de la conséquence passée.'],
    exception: 'Le présent hypothétique peut être en cours avec would be + V-ing, comme dans If we had caught the train, we would be travelling now.',
    error: ['If I had installed the update, the tool would worked now.', 'If I had installed the update, the tool would work now.', 'Le résultat actuel prend would + base verbale.'],
    hint: 'Écris « avant » ou « maintenant » au-dessus de chaque proposition avant de conjuguer.',
    source: ['conditional-pdf', 'bc-mixed'],
    exercises: [`If I had set up automatic backups, I ___ the record now. | would have | Have est ici la base du verbe « posséder ». Le résultat est actuel. | had had ~ would have had yesterday ~ would have
    If he were fluent in Arabic, he ___ at last night’s meeting. | could have interpreted | La compétence durable permet un résultat alternatif hier. | could interpret tomorrow ~ could have interpreted ~ can interpret
    We ___ at the coast now if the train hadn’t been cancelled. | would be | La condition est passée et now situe le résultat dans le présent. | had been ~ would be ~ would be yesterday
    Which condition is about an earlier event? | if I had booked in April | Had booked vise un événement antérieur. | if I knew the route well ~ if I were a member ~ if I had booked in April
    If her eyesight ___ better, she would have read the sign last night. | were | L’hypothèse porte sur son état habituel et prend were. | is ~ would be ~ were`,
    `If the university had offered funding, I ___ (would / study, continuous) there now. | would be studying | Le résultat est une activité en cours aujourd’hui. | 'd be studying
    If I ___ (be, formal) more organised, I would have sent the form yesterday. | were | La condition décrit une caractéristique durable.
    If you ___ (not leave) the door open last night, the room would be warm now. | had not left | Le geste d’hier prend le past perfect. | hadn't left
    If we spoke German, we ___ (could / understand) the guide yesterday. | could have understood | Could have + V3 place la compréhension imaginée dans le passé.
    Had I trained last year, I ___ (would / feel) stronger now. | would feel | L’inversion Had I trained situe la condition dans le passé. Now situe le résultat au présent. | 'd feel`,
    `Correct using a present result: If we had taken the shortcut, we would are home now. | If we had taken the shortcut, we would be home now. | Après would, be reste à la base pour décrire l’état actuel. | If we’d taken the shortcut, we’d be home now.
    Correct the result for yesterday: If I had better hearing, I would hear your warning yesterday. | If I had better hearing, I would have heard your warning yesterday. | Yesterday place l’action imaginaire dans le passé. | If I had better hearing, I’d have heard your warning yesterday.
    Put the result first: If I had studied design, I would understand this diagram now. | I would understand this diagram now if I had studied design. | La condition finale se place sans virgule. | I’d understand this diagram now if I had studied design.
    Make a question: You would have accepted the offer last year if you liked city life. | Would you have accepted the offer last year if you liked city life? | Would précède you et have accepted situe le résultat dans le passé.
    Correct for a current result: I would worked here now if I had accepted the offer. | I would work here now if I had accepted the offer. | Après would, la base work donne ici le résultat présent. | I’d work here now if I had accepted the offer.`],
  }),
  lesson('conditionals', {
    id: 'condition-links', title: 'Unless, as long as, provided that et in case', level: 'B2',
    objective: 'Distinguer condition, exception et précaution.',
    explanation: 'Unless introduit l’exception à un résultat attendu. Il correspond souvent à if…not. As long as et provided (that) imposent une condition, avec provided plus formel. In case présente le risque qui motive une précaution prise en avance. Le bloc peut ouvrir la phrase, avec une virgule après lui, ou suivre la principale. Devant une hypothèse future, mets généralement le verbe de ce bloc au présent.',
    formulas: ['Exception : [s:sujet] [v:résultat] unless [s:sujet] [v:condition]', 'Condition : as long as / provided that [s:sujet] [v:condition], [s:sujet] [v:résultat]', 'Précaution : [s:sujet] [v:action préventive] in case [s:sujet] [v:événement possible]'],
    examples: `I’ll go by bike unless the road is icy. | J’irai à vélo sauf si la route est verglacée. | Le verglas représente l’exception qui change le plan.
    You can use the lab as long as you sign the register. | Tu peux utiliser le laboratoire à condition de signer le registre. | La signature autorise l’accès.
    Provided that the figures are accurate, we can publish the report. | À condition que les chiffres soient exacts, nous pouvons publier le rapport. | Provided that convient à une condition formelle.
    Save the map offline in case you lose your connection. | Enregistre la carte hors ligne au cas où tu perdrais ta connexion. | L’enregistrement a lieu avant une panne éventuelle.
    I’ll only print the handout if you need a copy. | J’imprimerai le document seulement si tu as besoin d’un exemplaire. | Contrairement à une précaution, l’impression dépend du besoin réel.`,
    important: ['Évite d’ajouter not dans une reformulation de if…not en unless lorsque cela change le sens.', 'Après in case, la précaution se prépare même si le risque ne se concrétise jamais.'],
    exception: 'As long as peut aussi parler d’une durée, comme dans You can wait here as long as you like.',
    error: ['Take a torch in case the power will go out.', 'Take a torch in case the power goes out.', 'Le présent exprime ici un risque futur après in case.'],
    hint: 'Demande-toi si tu agis déjà pour parer au risque. Si oui, pense à in case.', source: ['toolkit', 'bc-cond', 'cambridge-grammar'],
    exercises: [`Bring a spare key ___ the receptionist has already left. | in case | La clé est prise à l’avance par précaution. | unless ~ in case ~ provided that
    We’ll cycle ___ the route is flooded. | unless | Une route inondée empêche le trajet prévu. | because ~ unless ~ provided that
    You can join the trial ___ you sign the consent form. | as long as | La signature est la condition d’accès. | in case ~ whereas ~ as long as
    The grant may be renewed, ___ the report is submitted on time. | provided that | Le dépôt à temps est la condition officielle. | provided that ~ unless ~ in case
    Which sentence describes an action you take before the problem occurs? | Download the map in case you lose signal. | In case signale une préparation faite avant l’événement. | Download the map if the guide asks for it. ~ Download the map in case you lose signal.`,
    `We won’t start ___ the chair arrives. (except if) | unless | L’arrivée est l’exception à l’attente.
    Keep the receipt ___ you need to return the item. (precaution) | in case | La preuve d’achat se conserve avant un retour éventuel.
    Unless the weather ___ (change), the flight will leave on time. | changes | Unless introduit la condition au présent.
    Provided that both speakers ___ (agree), we can record the session. | agree | Le pluriel both speakers prend agree.
    Bring a jacket in case it ___ (get) cold later. | gets | L’éventualité future prend le présent après in case.`,
    `Use unless: We won’t update the chart if the source doesn’t change. | We won’t update the chart unless the source changes. | Unless intègre la négation de la condition. | We will not update the chart unless the source changes.
    Express a precaution starting “Take cash”: The card reader might break. | Take cash in case the card reader breaks. | L’argent est pris avant une panne possible.
    Replace as long as with provided that: We can publish as long as the authors agree. | We can publish provided that the authors agree. | Le second marqueur exprime la même condition dans un registre plus formel.
    Correct: I’ll stay here unless the room will close. | I’ll stay here unless the room closes. | La condition future prend le présent. | I will stay here unless the room closes.
    Put the condition first: You can borrow the bicycle as long as you return it by six. | As long as you return it by six, you can borrow the bicycle. | La condition placée en tête prend une virgule.`],
  }),
  lesson('conditionals', {
    id: 'wish-if-only-rather-time', title: 'Wish, if only, would rather et it’s time', level: 'B2',
    objective: 'Exprimer un regret, un souhait irréel, une préférence ou un changement attendu.',
    explanation: 'Avec wish ou if only, utilise le prétérit pour une réalité actuelle à changer et had + V3 pour un regret passé. Wish + would vise souvent un comportement dont tu attends le changement. Après would rather, garde la base verbale pour ton propre choix et emploie sujet + prétérit pour la préférence qui porte sur l’action d’autrui. It’s time + sujet + prétérit indique une action attendue maintenant.',
    formulas: ['Souhait actuel : [s:sujet] wish + [s:sujet] [v:prétérit]', 'Regret passé : if only [s:sujet] [a:had] [v:V3]', 'Changement souhaité : [s:sujet] wish [s:sujet] [a:would] [v:V1]', 'Préférence / urgence : would rather [v:V1] ou [s:sujet] [v:prétérit] · it’s time [s:sujet] [v:prétérit]'],
    examples: `I wish the lecture notes were available online. | J’aimerais que le cours soit disponible en ligne. | Were décrit un état actuel souhaité.
    If only I had renewed my pass last week! | Si seulement j’avais renouvelé mon abonnement la semaine dernière ! | Had renewed exprime un regret sur une action passée.
    I wish my neighbour would turn down the music. | J’aimerais que mon voisin baisse la musique. | Would vise un changement de comportement.
    I’d rather you sent the link by email. | Je préférerais que tu envoies le lien par courriel. | La personne qui agit est you, donc sent suit ce sujet.
    It’s time we made a decision. | Il est temps que nous prenions une décision. | Made indique une action qu’il faut entreprendre maintenant.`,
    important: ['If only exprime souvent un souhait plus fort que I wish.', 'Pour un résultat futur réellement espéré, emploie souvent hope : I hope they reply tomorrow.'],
    exception: 'It’s time to leave convient lorsqu’aucun sujet distinct n’est précisé. Would rather not + V1 nie une préférence personnelle.',
    error: ['I’d rather to wait outside.', 'I’d rather wait outside.', 'Le verbe qui suit would rather directement reste à la base sans to.'],
    hint: 'Repère d’abord qui agit et quand. Puis choisis entre base, prétérit ou had + V3.', source: ['conditional-pdf', 'cambridge-grammar'],
    exercises: [`I forgot my badge yesterday. If only I ___ it! | had brought | Le regret sur hier exige had + participe. | bring ~ brought tomorrow ~ had brought
    I’d rather ___ the train than drive. | take | Le même sujet exprime son propre choix avec la base. | to take ~ take ~ took
    It’s time we ___ the meeting. We’re already late. | started | Après it’s time + sujet, le prétérit exprime une urgence actuelle. | started ~ would start ~ had started
    You keep interrupting. I wish you ___ me finish. | would let | Would vise le changement attendu chez l’interlocuteur. | will let ~ had let yesterday ~ would let
    I wish I ___ how to edit audio. I don’t know how. | knew | Knew exprime le souhait d’une capacité actuelle. | knew ~ know ~ had known last year`,
    `If only I ___ (not delete) the recording last night. | had not deleted | Le regret d’hier prend le past perfect négatif. | hadn't deleted
    I’d rather Sara ___ (wait) in the lobby tomorrow. | waited | Quand quelqu’un d’autre agit, would rather se construit avec le sujet puis le prétérit.
    It’s time to ___ (leave). | leave | Après to infinitif, utilise la base.
    I wish the screen ___ (be, formal) larger. | were | Were convient à une réalité actuelle imaginée.
    We’d rather ___ (not share) the link publicly. | not share | Not précède la base dans une préférence négative.`,
    `Correct: I wish I have more time today. | I wish I had more time today. | Le prétérit had crée une distance avec la réalité actuelle.
    Begin with If only: I regret missing yesterday’s lecture. | If only I had not missed yesterday’s lecture! | La situation souhaitée dans le passé est de ne pas avoir manqué le cours. | If only I hadn’t missed yesterday’s lecture!
    Start with I’d rather: I prefer to stay inside. | I’d rather stay inside. | Would rather suivi du même sujet implicite prend une base. | I would rather stay inside.
    Start with It’s time we: We should go home now. | It’s time we went home. | Went correspond à une action qui devrait commencer maintenant. | It is time we went home.
    Correct: I’d rather you don’t mention the typo. | I’d rather you didn’t mention the typo. | La préférence porte sur you et prend le prétérit négatif après ce sujet. | I would rather you did not mention the typo.`],
  }),
];

const patterns = [
  lesson('patterns', {
    id: 'ing-infinitive', title: 'Gérondif et infinitif : choisir la forme', level: 'B1',
    objective: 'Construire le complément de enjoy, avoid, mind, suggest, finish, want, decide, hope, plan et agree.',
    explanation: 'Le gérondif est une forme en -ing utilisée comme nom ou comme complément. Il peut occuper la place du sujet et suit une préposition. Après un autre verbe, la forme dépend du premier verbe. On dit enjoy doing et decide to do. To + base verbale peut également indiquer le but d’une action. Ces modèles s’apprennent avec le premier verbe, en phrases courtes.',
    formulas: ['Gérondif : [s:sujet] [v:enjoy/avoid/mind/suggest/finish] [v:V-ing]', 'Infinitif : [s:sujet] [v:want/decide/hope/plan/agree] to [v:V1]', 'Après préposition : [c:préposition] [v:V-ing]', 'But : [s:sujet] [v:action] to [v:V1]'],
    examples: `I enjoy editing photographs. | J’aime retoucher des photos. | Enjoy sélectionne une forme en -ing.
    We plan to expand the survey. | Nous prévoyons d’élargir l’enquête. | Plan sélectionne to + base.
    She suggested using a smaller dataset. | Elle a suggéré d’utiliser un jeu de données plus petit. | Suggest peut être suivi directement de V-ing.
    He left without saying goodbye. | Il est parti sans dire au revoir. | Without est une préposition et exige saying.
    Reading widely helps you write better. | Lire des textes variés aide à mieux écrire. | Reading est le sujet de helps.`,
    important: ['En anglais, le choix du complément ne se déduit pas de l’infinitif français.', 'Après look forward to, to est une préposition : ajoute V-ing.'],
    exception: 'Like, love, hate et prefer acceptent souvent les deux formes avec des nuances. Would like prend to + V1.',
    error: ['I suggest to change the label.', 'I suggest changing the label.', 'Suggest suivi directement d’un verbe prend V-ing. Suggest that we change… est une autre construction.'],
    hint: 'Mémorise des groupes complets comme enjoy reading et decide to read.', source: ['toolkit', 'cambridge-grammar'],
    exercises: [`She avoids ___ personal details in public. | sharing | Avoid est suivi d’une forme en -ing. | to share ~ sharing ~ share
    We agreed ___ the meeting online. | to hold | Agree prend to + infinitif quand le sujet s’engage à agir. | holding ~ hold ~ to hold
    Do you mind ___ the window? | opening | Mind prend V-ing. | opening ~ to open ~ open
    He decided ___ for financial aid. | to apply | Le complément de decide est un infinitif avec to. | apply ~ applying ~ to apply
    They suggested ___ another route. | taking | Suggest prend directement une forme en -ing. | taking ~ to take ~ take`,
    `I hope ___ (receive) the result today. | to receive | Hope exprime ici un souhait avec to + V1.
    We finished ___ (label) the boxes. | labelling | Finish se construit avec V-ing. | labeling
    She wants ___ (study) abroad. | to study | Want suivi de l’action du même sujet prend to + base.
    He is interested in ___ (design) accessible forms. | designing | In impose la forme en -ing.
    I opened the document ___ (check) the title. (purpose) | to check | To check exprime le but de l’ouverture.`,
    `Correct: Do they enjoy to travel by train? | Do they enjoy travelling by train? | Enjoy sélectionne le gérondif. | Do they enjoy traveling by train?
    Correct: We agreed sharing the costs. | We agreed to share the costs. | Agree + to annonce l’engagement pris.
    Correct: He finished to write the abstract. | He finished writing the abstract. | Après finish, l’action terminée s’écrit en -ing.
    Correct: I look forward to hear from you. | I look forward to hearing from you. | Le to de look forward to est prépositionnel.
    Join with a purpose infinitive: I called reception. I wanted to book a room. | I called reception to book a room. | To book explique le but de l’appel.`],
  }),
  lesson('patterns', {
    id: 'verb-object-infinitive', title: 'Verbe + objet + infinitif, make et let', level: 'B1',
    objective: 'Construire une demande, une autorisation ou une contrainte avec un autre acteur.',
    explanation: 'Lorsque tu demandes, souhaites ou conseilles une action à une autre personne, des verbes comme ask, tell, want, advise et allow placent généralement l’objet avant to + base. Let et make à la voix active prennent le même ordre, avec l’infinitif nu, c’est-à-dire sans to. Les modaux prennent eux aussi une base sans to, directement après le modal.',
    formulas: ['Objet + infinitif : [s:sujet] [v:ask/tell/want/allow] [c:objet] to [v:V1]', 'Négation du complément : [v:tell] [c:objet] [n:not] to [v:V1]', 'Infinitif nu : [s:sujet] [v:make/let] [c:objet] [v:V1]', 'Modal : [s:sujet] [a:can/must/should] [v:V1]'],
    examples: `The tutor asked us to compare the two graphs. | Le tuteur nous a demandé de comparer les deux graphiques. | Us réalise l’action exprimée par to compare.
    I want you to read the instructions first. | Je veux que tu lises d’abord les consignes. | Want introduit un autre acteur avant to read.
    She told him not to open the case. | Elle lui a dit de ne pas ouvrir la mallette. | Not précède to quand la consigne porte sur une action à éviter.
    The guard let us leave early. | Le gardien nous a laissé partir plus tôt. | Let exprime la permission et prend la base leave.
    The error made me check the formula again. | L’erreur m’a poussé à vérifier à nouveau la formule. | Make introduit la cause et check est un infinitif nu.`,
    important: ['Après le premier verbe, utilise me/us/him/her/them quand cet acteur occupe la place de complément.', 'Au passif, make reprend to : I was made to wait.'],
    exception: 'Help accepte couramment les deux constructions : help me check et help me to check.',
    error: ['The librarian let us to use the printer.', 'The librarian let us use the printer.', 'Après let + objet, use est à l’infinitif nu.'],
    hint: 'Souligne l’objet. Si le verbe qui le précède est make ou let à l’actif, saute to.', source: ['toolkit', 'cambridge-grammar'],
    exercises: [`The adviser encouraged me ___ for the award. | to apply | Encourage + objet prend un infinitif avec to. | to apply ~ apply ~ applying
    My tutor made me ___ the introduction. | rewrite | Au présent modèle actif, make + objet est suivi de la base. | to rewrite ~ rewriting ~ rewrite
    They asked ___ to stay. | us | Après asked, le pronom occupe la place d’objet. | we ~ us ~ ours
    The new system allows users ___ files offline. | to edit | Allow + personne utilise to + base. | edit ~ editing ~ to edit
    Will the owner let us ___ our bikes inside? | park | Let prend l’infinitif nu. | park ~ to park ~ parking`,
    `She told me ___ (not open) the attachment. | not to open | La négation de l’action se place devant to.
    They made us ___ (check) every date. | check | Make actif prend V1 directement après l’objet.
    I was made ___ (wait) outside. | to wait | Au passif, make est suivi de to + V1.
    The doctor advised me ___ (drink) more water. | to drink | Advise + objet est suivi d’un infinitif avec to.
    We should ___ (leave) soon. | leave | Après should, la base s’écrit sans to.`,
    `Correct: I want she to show me the chart. | I want her to show me the chart. | Le pronom après want est à la forme objet.
    Correct: They let me to borrow a cable. | They let me borrow a cable. | Let + objet exige la base sans to.
    Correct: The trainer made us to practise. | The trainer made us practise. | Make actif prend l’infinitif nu. | The trainer made us practice.
    Report the order using told me: “Don’t move the table.” | She told me not to move the table. | Après told me, not to + base rapporte l’interdiction. | He told me not to move the table. ~ They told me not to move the table.
    Correct: Our guide allowed us take photographs. | Our guide allowed us to take photographs. | Allow + objet demande to avant l’infinitif.`],
  }),
  lesson('patterns', {
    id: 'verb-pattern-meaning', title: 'Stop, remember, forget, regret et try : le sens change', level: 'B2',
    objective: 'Déduire le sens d’une phrase à partir du complément en -ing ou avec to.',
    explanation: 'Avec certains verbes, la forme suivante change le rapport entre les deux actions. Stop doing signifie cesser une activité, stop to do signifie faire une pause pour agir. Remember ou forget doing concerne le souvenir d’une action passée, remember ou forget to do concerne une tâche à accomplir ou omise. Try doing teste une méthode, try to do décrit une tentative. Regret doing exprime un remords, regret to say ou to inform introduit une mauvaise nouvelle dans un registre formel.',
    formulas: ['Arrêt : [v:stop] [v:V-ing] · Pause avec but : [v:stop] to [v:V1]', 'Souvenir / remords : [v:remember/forget/regret] [v:V-ing]', 'Tâche / annonce : [v:remember/forget/regret] to [v:V1]', 'Méthode : [v:try] [v:V-ing] · Tentative : [v:try] to [v:V1]'],
    examples: `We stopped taking notes and listened. | Nous avons cessé de prendre des notes et écouté. | Taking notes est l’activité interrompue.
    We stopped to take a picture of the bridge. | Nous nous sommes arrêtés pour photographier le pont. | To take exprime l’objectif de la pause.
    I forgot to attach the photo. | J’ai oublié de joindre la photo. | La tâche d’ajout n’a pas été faite.
    Try changing the filter if the view looks blurry. | Essaie de changer le filtre si l’image est floue. | Changer le filtre est une méthode à tester.
    We regret to inform you that the course is full. | Nous regrettons de vous informer que le cours est complet. | To inform introduit l’annonce qui suit.`,
    important: ['Repère l’action qui a déjà eu lieu et celle qu’il reste à faire.', 'Avec try + V-ing, tu proposes de tester une méthode. Try + to présente l’objectif qu’on tente d’atteindre.'],
    exception: 'Forget doing apparaît souvent dans des phrases comme I’ll never forget meeting her. Pour une tâche oubliée, garde forget to do.',
    error: ['Remember sending the email before you leave.', 'Remember to send the email before you leave.', 'La consigne concerne un courriel à envoyer ensuite. Remember + V-ing évoquerait un souvenir passé.'],
    hint: 'Pour remember, demande « souvenir ou chose à faire ? ». Pour stop, demande « activité arrêtée ou but de la pause ? ».', source: ['toolkit', 'cambridge-grammar'],
    exercises: [`The phone is slow. Try ___ it as a possible fix. | restarting | Restarting est une méthode à tester. | restarting ~ to have restarted ~ restart
    I will never forget ___ the ocean for the first time. | seeing | La scène déjà vécue est gardée en mémoire. | to see ~ see ~ seeing
    We stopped ___ lunch on the way to Lyon. | to buy | L’achat est le but de l’arrêt pendant le trajet. | buying ~ to buy ~ buy
    I regret ___ that message yesterday. | sending | Le remords vise l’envoi déjà réalisé. | to send ~ send ~ sending
    Remember ___ the lights off when you leave tonight. | to turn | Il s’agit d’une tâche encore à faire. | to turn ~ turning ~ turn`,
    `I stopped ___ (check) my work email at weekends. (ceased the habit) | checking | Checking est l’habitude abandonnée.
    They tried ___ (open) the safe but could not. (attempt) | to open | L’ouverture est l’objectif qui n’a pas été atteint.
    We regret ___ (announce) that the event has been cancelled. | to announce | L’infinitif introduit une annonce formelle.
    I remember ___ (meet) you in Leeds. (memory) | meeting | Meeting représente la rencontre passée dont je me souviens.
    He forgot ___ (lock) the door, so it stayed unlocked. | to lock | L’action à faire a été omise.`,
    `Correct the reminder: Remember charging the tablet tonight. | Remember to charge the tablet tonight. | Le chargement reste à faire.
    Begin “She stopped”: She no longer drinks coffee. | She stopped drinking coffee. | Drinking est l’action qu’elle a cessé de faire.
    Begin “They stopped”: They paused their walk in order to check the route. | They stopped to check the route. | To check indique la raison de l’arrêt.
    Begin “I regret”: I feel sorry that I deleted the message. | I regret deleting the message. | Deleting représente l’acte passé que je regrette. | I regret having deleted the message.
    Begin “Try”: Clearing the cache could be a useful test. | Try clearing the cache. | Le nettoyage est proposé comme méthode de dépannage.`],
  }),
];

const articles = [
  lesson('articles', {
    id: 'articles-a-an-the-zero', title: 'A, an, the et article zéro', level: 'B1',
    objective: 'Choisir un article selon le son initial et l’identification du nom.',
    explanation: 'A/an introduit un membre encore non identifié d’une catégorie et s’emploie devant un nom dénombrable singulier. Le choix dépend du son qui suit immédiatement, y compris celui d’un adjectif. The indique un référent identifiable grâce au contexte, à une précision ou à une mention précédente. L’article zéro convient souvent aux pluriels ou aux noms indénombrables quand on parle en général.',
    formulas: ['Indéfini : a/an + [c:adjectif éventuel + nom dénombrable singulier]', 'Défini : the + [c:nom identifié]', 'Général : Ø + [c:pluriel ou indénombrable]'],
    examples: `He is an honest reviewer. | C’est un évaluateur honnête. | Honest commence par un son voyelle, avec un h muet.
    We found a university course on robotics. | Nous avons trouvé un cours universitaire sur la robotique. | University commence avec le son /j/.
    I borrowed a camera. The camera came with two lenses. | J’ai emprunté un appareil photo. L’appareil était livré avec deux objectifs. | La seconde mention rend l’appareil identifiable.
    Water evaporates more quickly in dry air. | L’eau s’évapore plus vite dans l’air sec. | Water et air décrivent des matières en général.
    The information in your email was useful. | Les renseignements dans ton courriel ont été utiles. | In your email délimite les renseignements.`,
    important: ['Au singulier, un nom dénombrable prend habituellement un déterminant.', 'Avec un possessif comme my ou their, l’article est déjà remplacé par ce déterminant.'],
    exception: 'The peut décrire une catégorie dans certains emplois génériques, par exemple The violin is hard to learn. Le pluriel sans article reste une stratégie simple pour une généralisation.',
    error: ['She is an European researcher.', 'She is a European researcher.', 'European commence par le son consonne /j/.'],
    hint: 'Pour a/an, prononce le mot qui vient juste après. Pour the, demande si ton lecteur sait de quoi tu parles.', source: ['toolkit', 'cambridge-grammar'],
    exercises: [`He is ___ MBA student. | an | La lettre M se prononce /em/, avec un son voyelle initial. | a ~ an ~ the
    We found ___ useful guide. | a | Useful commence par le son /j/. | an ~ no article ~ a
    I bought a charger. ___ charger broke yesterday. | The | La première phrase identifie déjà le chargeur. | The ~ An ~ No article
    ___ trees absorb carbon dioxide. (general statement) | No article | Le pluriel trees représente la catégorie en général. | The ~ A ~ No article
    Can you close ___ only window in this room? | the | Only window signale une fenêtre unique dans le contexte. | a ~ the ~ an`,
    `She waited for ___ hour. | an | Hour a un h muet.
    He wrote ___ useful summary. | a | Useful commence par /j/.
    Please send me ___ file we discussed. | the | We discussed détermine le fichier.
    ___ music helps me focus. (general; write Ø for no article) | Ø | Music au sens général s’emploie sans article. | no article ~ zero article
    They moved into ___ flat I showed you. | the | I showed you précise l’appartement.`,
    `Correct: I bought book on the train. | I bought a book on the train. | Book au singulier demande un déterminant pour cette première mention.
    Correct: He’s a honest man. | He’s an honest man. | Honest commence par un son voyelle. | He is an honest man.
    Correct: My the headphones are broken. | My headphones are broken. | My occupe déjà la place de déterminant.
    Make a general statement about birds: The birds need water. | Birds need water. | Sans article, birds devient une catégorie générale.
    Correct the article: We used an one-page form. | We used a one-page form. | One commence par le son /w/.`],
  }),
  lesson('articles', {
    id: 'noun-types-place-names', title: 'Noms, possessifs et articles des lieux', level: 'B2',
    objective: 'Compter des unités, former un groupe nominal et choisir l’article dans des noms géographiques ou institutionnels.',
    explanation: 'Un nom dénombrable se combine avec des nombres. Pour un indénombrable comme advice, information, equipment ou furniture, ajoute une unité telle que a piece of ou an item of si tu souhaites compter. Dans un nom composé, le dernier nom indique souvent la catégorie, comme train station. Le possessif ’s suit le possesseur singulier ou le pluriel irrégulier. La plupart des villes et des pays se disent sans article, tandis que les rivières, les chaînes de montagnes et certains pays prennent the.',
    formulas: ['Unité : a piece/item of + [c:nom indénombrable]', 'Composé : [c:nom modificateur] + [c:nom principal]', 'Possession : [c:possesseur]’s + [c:nom] · [c:pluriel régulier]’ + [c:nom]', 'Lieu : Ø [c:ville/pays] · the [c:rivière/chaîne/pays descriptif]'],
    examples: `She gave me two pieces of advice. | Elle m’a donné deux conseils. | On compte pieces, car advice est indénombrable.
    The children’s books are in the library. | Les livres des enfants sont à la bibliothèque. | Children est un pluriel irrégulier et prend ’s.
    The bus stop is opposite the town hall. | L’arrêt de bus se trouve en face de la mairie. | Stop est le nom principal du composé bus stop.
    The Rhine flows through several countries. | Le Rhin traverse plusieurs pays. | Le nom d’une rivière prend the.
    She goes to school nearby. I went to the school to repair a window. | Elle va à l’école près d’ici. Je suis allé à l’école pour réparer une fenêtre. | Ø marque l’activité institutionnelle et the renvoie ici au bâtiment.`,
    important: ['Learn the United Kingdom, the Netherlands, the United States, the Alps et the Nile comme groupes complets.', 'Place seulement l’apostrophe après le -s d’un pluriel régulier : the teachers’ room.'],
    exception: 'Un même nom peut changer de sens avec le comptage. Coffee désigne la boisson et two coffees peut désigner deux tasses. Pour hospital comme institution, l’article varie selon l’usage britannique et américain.',
    error: ['We bought three equipments.', 'We bought three pieces of equipment.', 'Equipment est indénombrable. Pieces fournit les unités à compter.'],
    hint: 'Vérifie quel mot le nombre compte. Pour un nom propre, apprends le nom avec son éventuel article.', source: ['toolkit', 'cambridge-grammar'],
    exercises: [`We need ___ before we make a choice. | some information | Information est indénombrable. | two informations ~ some information ~ an information
    They sailed down ___ Thames. | the | Les noms de rivières prennent généralement the. | a ~ no article ~ the
    Two teachers share the office. It is the ___ office. | teachers’ | Avec un pluriel régulier en -s, l’apostrophe vient après le s. | teachers’ ~ teacher’s ~ teachers
    He lives in ___ Madrid. | no article | On laisse habituellement les noms de villes sans article. | the ~ no article ~ a
    Which compound names a room for meetings? | meeting room | Room est le nom principal et meeting précise son usage. | room meeting ~ meetings’ room ~ meeting room`,
    `She gave me a ___ of advice. (use piece) | piece | Piece rend une quantité d’advice comptable.
    The ___ (child, possessive plural) play area is closed. | children’s | Le pluriel irrégulier children prend ’s. | children's
    They moved to ___ United Kingdom last year. | the | Ce nom descriptif de pays prend the.
    I left my bag at the train ___. (station) | station | Station est le nom principal de train station.
    My nephew starts ___ school on Monday. (as a pupil; write Ø for no article) | Ø | L’institution est envisagée dans sa fonction habituelle. | no article ~ zero article`,
    `Correct: I packed two luggages. (use pieces of) | I packed two pieces of luggage. | Luggage est indénombrable. Pieces exprime le nombre.
    Correct: We drove through Alps. | We drove through the Alps. | Les chaînes de montagnes prennent the.
    Use a possessive for two students: This is the desk of the students. | This is the students’ desk. | L’apostrophe se place après le s du pluriel. | This is the students' desk.
    Correct: She visited the Paris last winter. | She visited Paris last winter. | Paris se dit sans article.
    Correct: We waited at the stop bus. | We waited at the bus stop. | Dans ce composé, bus précise le type de stop.`],
  }),
];

const quantities = [
  lesson('quantity', {
    id: 'quantity-some-any-much-many', title: 'Some, any, much, many et les quantités', level: 'B1',
    objective: 'Utiliser un quantifieur compatible avec le type de nom et le sens de la phrase.',
    explanation: 'Some accompagne souvent l’affirmation ou une offre. Any est fréquent dans la question ouverte et la négation. Many et too many précèdent un pluriel dénombrable. Much et too much précèdent un indénombrable. Avec les deux catégories, a lot of est courant et lots of plus conversationnel. Several présente plusieurs unités distinctes, plenty of indique une quantité largement suffisante et enough marque le seuil nécessaire.',
    formulas: ['Pluriel : [c:many/too many/several] + [c:nom pluriel]', 'Indénombrable : [c:much/too much] + [c:nom indénombrable]', 'Deux catégories : [c:some/any/a lot of/lots of/plenty of/enough] + [c:nom]'],
    examples: `Would you like some tea? | Voudrais-tu du thé ? | Some convient à une offre.
    Do you have any questions? | As-tu des questions ? | Any laisse ouverte la quantité, y compris zéro.
    There are too many labels on the chart. | Il y a trop d’étiquettes sur le graphique. | Labels est dénombrable au pluriel.
    How much time do we have? | Combien de temps avons-nous ? | Time est ici une durée indénombrable.
    There is plenty of room for a second table. | Il y a largement assez de place pour une deuxième table. | Plenty of exprime une réserve suffisante.`,
    important: ['Pour poser une question de quantité, choisis How many + pluriel ou How much + indénombrable.', 'Enough vient devant un nom, mais après un adjectif ou adverbe : enough space, wide enough, quickly enough.'],
    exception: 'Any peut signifier « n’importe quel » à l’affirmatif, comme dans Any seat is fine. Many est courant à l’écrit affirmatif.',
    error: ['How many luggage did you bring?', 'How much luggage did you bring?', 'Luggage est indénombrable. How many convient à bags.'],
    hint: 'Essaie de mettre un nombre devant le nom. Si le nom change en unités distinctes, pense à many.', source: ['toolkit', 'homework', 'cambridge-grammar'],
    exercises: [`There are too ___ people in the lift. | many | People est pluriel et dénombrable. | much ~ many ~ little
    Would you like ___ soup? (offer) | some | Some est naturel dans une offre. | several ~ some ~ many
    How ___ electricity does the device use? | much | Electricity est indénombrable. | much ~ several ~ many
    ___ participants reported this issue. (multiple people) | Several | Several se place devant un pluriel dénombrable. | Much ~ Too much ~ Several
    We have ___ time; the meeting starts in two hours. (more than enough) | plenty of | Plenty of exprime une marge suffisante. | plenty of ~ many ~ too many`,
    `Do you have ___ spare batteries? (open question) | any | Any invite une réponse ouverte sur l’existence de piles.
    She drank too ___ coffee and could not sleep. | much | Coffee désigne ici la quantité de boisson.
    We had ___ chairs for everybody. (sufficient) | enough | Enough précède le nom et signifie « assez ».
    We saw a ___ of tourists at the station. | lot | A lot of convient à un pluriel dénombrable.
    There is ___ of space in the hall. (use lots) | lots | Lots of s’associe aussi à un nom indénombrable.`,
    `Correct: There is too many noise in here. | There is too much noise in here. | Noise est indénombrable dans ce sens.
    Correct: We have much reasons to wait. | We have many reasons to wait. | Reasons est dénombrable au pluriel. | We have a lot of reasons to wait.
    Switch to a question using any: You found some sources. | Did you find any sources? | Did ouvre la question, find reste à la base et any remplace some.
    Correct: This table is enough wide. | This table is wide enough. | Enough se place après wide.
    Correct: Did you have many time? | Did you have much time? | Pour une durée, time est indénombrable. | Did you have a lot of time?`],
  }),
  lesson('quantity', {
    id: 'quantity-few-little', title: 'Few, a few, little et a little', level: 'B1',
    objective: 'Exprimer une petite quantité et montrer si elle suffit.',
    explanation: 'Few et a few se placent devant un pluriel dénombrable. Little et a little se placent devant un indénombrable. Avec a, on signale une petite quantité disponible. Sans a, on insiste généralement sur la rareté ou l’insuffisance. En rédaction académique, précise la valeur du constat à l’aide du contexte ou de données chiffrées.',
    formulas: ['Pluriel dénombrable : [c:few/a few] + [c:nom au pluriel]', 'Indénombrable : [c:little/a little] + [c:nom]'],
    examples: `A few residents offered to help. | Quelques habitants ont proposé d’aider. | A few présente des bénévoles effectivement disponibles.
    Few residents replied, so the survey was delayed. | Peu d’habitants ont répondu, donc l’enquête a été retardée. | Few met l’accent sur le manque.
    We have a little time before the train. | Il nous reste un peu de temps avant le train. | A little valorise la durée qui reste.
    There was little evidence for the claim. | Il y avait peu de preuves à l’appui de cette affirmation. | Evidence est indénombrable et little souligne la rareté.
    Only a few files were affected. | Seuls quelques fichiers ont été touchés. | Only limite une petite quantité dénombrable.`,
    important: ['A few = quelques-uns. Few = peu, souvent moins qu’espéré.', 'A little = un peu. Little = peu, souvent moins que nécessaire.'],
    exception: 'Quite a few signifie « un bon nombre » et a little peut aussi modifier un adjectif : a little uncomfortable.',
    error: ['We had a few time left.', 'We had a little time left.', 'Time désigne une durée, donc a little est adapté.'],
    hint: 'Teste « quelques » pour les choses qu’on compte et « un peu de » pour le reste.', source: ['toolkit', 'cambridge-grammar'],
    exercises: [`We have ___ chairs left, enough for three guests. | a few | Le pluriel chairs et la quantité suffisante appellent a few. | little ~ a few ~ few
    There was ___ progress, so the project was suspended. | little | Progress est indénombrable et le résultat exprime un manque. | few ~ a few ~ little
    Please add ___ salt, just enough to season it. | a little | Salt est indénombrable. A little désigne une petite quantité souhaitée. | a little ~ a few ~ few
    ___ buses stopped, so most passengers had to walk. | Few | Buses est pluriel et few souligne l’insuffisance. | Little ~ Few ~ A little
    Which expression means an unexpectedly large number? | quite a few | Quite a few est une expression figée qui signifie « un bon nombre ». | quite a few ~ little ~ very few`,
    `___ volunteers arrived, so we didn’t have enough. (very small number) | Few | Few indique un nombre insuffisant de bénévoles. | very few
    I have ___ sugar left, enough for my coffee. | a little | Sugar est indénombrable et l’on dispose d’une petite quantité utile.
    Could you wait ___ minutes? (a small number) | a few | Minutes est un pluriel dénombrable.
    She has ___ experience and needs extensive training. | little | Experience est indénombrable dans ce sens et le contexte insiste sur le manque. | very little
    ___ laptops still work, enough for the group of three. | A few | Laptops est dénombrable et plusieurs sont disponibles.`,
    `Correct: We have a few water left. | We have a little water left. | Water est une matière indénombrable.
    Make the lack of evidence explicit with little: The report contains some evidence. | The report contains little evidence. | Little souligne que la quantité de preuves est insuffisante.
    Correct: A little students applied. | A few students applied. | Students est pluriel dénombrable. A few conserve le sens de « quelques ».
    Use few: Not many guests found the entrance. | Few guests found the entrance. | Few résume une quantité faible avec guests.
    Use a little: Add a small amount of oil. | Add a little oil. | Oil est ici une matière indénombrable.`],
  }),
  lesson('quantity', {
    id: 'quantity-group-indefinites', title: 'All, both, either, neither, each, every et indéfinis', level: 'B2',
    objective: 'Exprimer la totalité, un choix entre deux, une répartition ou une absence.',
    explanation: 'All vise un ensemble et both ses deux membres. Either permet un choix entre deux éléments et neither les écarte tous les deux. Each distingue les membres un par un, tandis que every englobe l’ensemble en gardant le nom au singulier. No précède un nom. None remplace un nom déjà compris ou prend of + groupe défini. Someone, anyone, nobody et everything occupent la place du sujet ou de l’objet.',
    formulas: ['Ensemble / duo : [c:all/both] + [c:nom pluriel]', 'Choix / distribution : [c:either/neither/each/every] + [c:nom singulier]', 'Absence : no + [c:nom] · none (of + [c:groupe défini])', 'Indéfini sujet : [s:someone/anyone/nobody/everything] + [v:verbe singulier]'],
    examples: `Both proposals include a pilot study. | Les deux propositions prévoient une étude pilote. | Both renvoie exactement à deux propositions.
    You can take either route. | Tu peux prendre l’un ou l’autre itinéraire. | Either offre un choix entre deux.
    Neither answer is convincing. | Aucune des deux réponses n’est convaincante. | Neither exclut les deux réponses avec un verbe au singulier.
    Each candidate receives a separate link. | Chaque candidat reçoit un lien distinct. | Each met l’accent sur la distribution individuelle.
    Nobody found anything unusual. | Personne n’a trouvé quoi que ce soit d’inhabituel. | Nobody porte la négation et l’adjectif suit anything.`,
    important: ['Every + nom singulier prend un verbe singulier. Each of + groupe pluriel prend généralement un verbe singulier.', 'Évite la double négation en anglais standard. Nobody called équivaut à Nobody phoned ou à No one called.'],
    exception: 'None of the examples is clear et None of the examples are clear sont tous deux attestés. Avec un nom indénombrable, l’accord se fait normalement au singulier.',
    error: ['Every students have access.', 'Every student has access.', 'Every demande un nom singulier et has s’accorde avec student.'],
    hint: 'Pour deux, compte mentalement : both = 2, either = 1 au choix, neither = 0.', source: ['toolkit', 'cambridge-grammar'],
    exercises: [`Two keys were tested and both failed. ___ key works. | Neither | Neither exclut les deux clés. | Either ~ Both ~ Neither
    Every volunteer ___ a badge. | receives | Every + nom singulier commande receives. | receive ~ receives ~ are receiving
    I called, but ___ answered. | nobody | Nobody désigne une absence de réponse sans auxiliaire négatif. | nobody ~ everything ~ none of
    You can sit on ___ side of the aisle; both sides are free. | either | Either side présente deux possibilités parmi lesquelles choisir. | both ~ neither ~ either
    Choose a noun after no. | no tickets | No détermine le nom tickets. None remplacerait le nom. | none tickets ~ no tickets ~ nobody tickets`,
    `___ of the two trains was on time. (zero) | Neither | Neither of indique zéro sur deux.
    ___ of the chairs were usable. (there were seven and all were broken) | None | None of signifie « aucune parmi plusieurs ».
    I need ___ to help me carry the box. ( an unspecified person, use some-) | someone | Someone désigne une personne non identifiée. | somebody
    ___ is ready for tomorrow. (all things) | Everything | Everything regroupe toutes les choses et prend is.
    ___ students must register. (everyone in the group, plural noun) | All | All accompagne le pluriel students pour couvrir le groupe.`,
    `Correct: Both answer are wrong. | Both answers are wrong. | Both demande ici deux réponses au pluriel.
    Correct: I didn’t see nobody at reception. | I didn’t see anybody at reception. | Après didn’t, emploie anybody. | I did not see anybody at reception. ~ I didn’t see anyone at reception. ~ I saw nobody at reception. ~ I saw no one at reception.
    Correct: Each applicant have a number. | Each applicant has a number. | Each applicant est un sujet singulier.
    Use none: No tickets are left. | None of the tickets are left. | None of remplace no et sélectionne un ensemble défini. | None of the tickets is left.
    Correct: We need useful something. | We need something useful. | L’adjectif se place après le pronom indéfini.`],
  }),
];

const adjectives = [
  lesson('adjectives', {
    id: 'adjective-order-ed-ing', title: 'Position des adjectifs, ordre et formes -ed/-ing', level: 'B1',
    objective: 'Bien placer un adjectif et distinguer sensation et cause.',
    explanation: 'Un adjectif décrit un nom avant ce nom ou suit un verbe d’état comme be, seem, look ou feel. Si plusieurs adjectifs précèdent un nom, une opinion précède habituellement les caractéristiques comme taille, âge, forme, couleur, origine et matière. Les adjectifs en -ed tels que exhausted décrivent souvent l’état ressenti. Les formes en -ing comme exhausting décrivent souvent ce qui provoque cet état.',
    formulas: ['Avant le nom : [c:opinion → taille → âge → forme → couleur → origine → matière] + [c:nom]', 'Après verbe d’état : [s:sujet] [v:be/look/feel/seem] [c:adjectif]', 'Ressenti : [s:personne qui ressent] [v:be] [c:adjectif en -ed] · cause : [s:élément déclencheur] [v:be] [c:adjectif en -ing]'],
    examples: `She carries a useful small black notebook. | Elle porte un petit carnet noir pratique. | L’opinion précède la taille, puis la couleur.
    The fabric feels soft. | Le tissu est doux au toucher. | Feel relie le sujet à un adjectif de qualité.
    The instructions are confusing. | Les consignes prêtent à confusion. | Confusing décrit la cause de la confusion.
    The visitors were confused by the signs. | Les visiteurs étaient perplexes à cause des panneaux. | Confused décrit l’état des visiteurs.
    We need something waterproof. | Il nous faut quelque chose d’imperméable. | Avec something, l’adjectif vient après.`,
    important: ['Les adjectifs anglais ne prennent pas de -s au pluriel.', 'Le couple -ed/-ing dépend du rôle du sujet. Une personne peut être boring si elle ennuie son entourage.'],
    exception: 'Certains adjectifs comme afraid, asleep et alive se placent surtout après le verbe. L’ordre peut changer pour une mise en relief, et deux adjectifs de même type peuvent être coordonnés.',
    error: ['I felt boring during the delay.', 'I felt bored during the delay.', 'Bored décrit l’ennui ressenti. Boring décrirait une cause de l’ennui.'],
    hint: 'Pose la question « qui ressent quoi ? » avant de choisir -ed ou -ing.', source: ['toolkit', 'cambridge-grammar'],
    exercises: [`Which is the usual order? | a beautiful old wooden desk | L’opinion précède l’âge et la matière. | an old wooden beautiful desk ~ a beautiful old wooden desk ~ a wooden beautiful old desk
    Lina feels ___ after the ten-hour flight. | exhausted | Exhausted décrit l’état ressenti par Lina. | exhausting ~ exhaust ~ exhausted
    The findings were ___ and surprised everyone. | surprising | Surprising décrit ce qui provoque la surprise. | surprising ~ surprised ~ surprise
    The soup smells ___. | delicious | Smells relie le sujet à une qualité, exprimée par un adjectif. | deliciously ~ delicious ~ deliciousness
    Which is standard? | something unusual | L’adjectif suit le pronom indéfini. | unusual something ~ unusuallies ~ something unusual`,
    `They live in a ___ (tiny / white; order the adjectives) cottage. | tiny white | La taille précède la couleur.
    I felt ___ (relax: describe my feeling) after the walk. | relaxed | -ed décrit le ressenti.
    The walk was ___ (relax: describe the effect). | relaxing | -ing décrit ce qui a produit la détente.
    The children are ___ (interest) in robotics. | interested | Interested décrit leur intérêt et se combine avec in.
    It was a ___ (round / glass; order the adjectives) table. | round glass | La forme précède la matière.`,
    `Correct the adjective: I am exciting about the trip. | I am excited about the trip. | I ressent de l’enthousiasme. | I’m excited about the trip.
    Correct: The flowers look beautifully. | The flowers look beautiful. | Look décrit ici l’apparence, donc appelle un adjectif.
    Correct: We bought two reds bags. | We bought two red bags. | Red reste invariable devant un pluriel.
    Correct the order: I bought a leather small bag. | I bought a small leather bag. | La taille précède la matière.
    Describe the film’s effect: The film made me feel frightened. Start “The film was”. | The film was frightening. | Frightening qualifie la cause de la peur.`],
  }),
  lesson('adjectives', {
    id: 'comparatives-superlatives-degree', title: 'Comparatifs, superlatifs, as…as, too et enough', level: 'B1',
    objective: 'Comparer des données et préciser si un seuil est atteint ou dépassé.',
    explanation: 'Le comparatif situe un degré par rapport à un autre avec than. Le superlatif situe un extrême dans un groupe. Beaucoup d’adjectifs courts prennent -er ou -est, et la plupart des longs prennent more ou most. As + adjectif + as marque l’égalité. Too placé avant l’adjectif indique un excès, tandis qu’enough après un adjectif ou avant un nom indique une quantité suffisante.',
    formulas: ['Comparatif : [c:adjectif-er / more + adjectif] than [c:référence]', 'Superlatif : the [c:adjectif-est / most + adjectif] [c:in/of + groupe]', 'Égalité : as [c:adjectif] as [c:référence]', 'Seuil : too [c:adjectif] · [c:adjectif] enough · enough [c:nom]'],
    examples: `The express bus is faster than the tram. | Le bus express est plus rapide que le tram. | Fast est court et prend -er.
    This is the most reliable model in the test. | C’est le modèle le plus fiable du test. | Reliable prend most pour marquer le maximum.
    The new chart is as clear as the old one. | Le nouveau graphique est aussi clair que l’ancien. | As clear as marque l’égalité.
    The file is too large to upload. | Le fichier est trop volumineux pour être téléversé. | Too marque la taille qui empêche l’action.
    The table isn’t wide enough for both monitors. | La table n’est pas assez large pour les deux écrans. | Enough suit l’adjectif wide.`,
    important: ['Good → better → best et bad → worse → worst sont irréguliers.', 'Évite deux marques simultanées comme more faster. Pour renforcer, much faster est possible.'],
    exception: 'Certains adjectifs de deux syllabes acceptent les deux modèles. Les formes -er/-est changent parfois l’orthographe : big → bigger, easy → easier.',
    error: ['This route is more shorter than the other.', 'This route is shorter than the other.', 'Shorter porte déjà le comparatif.'],
    hint: 'Cherche d’abord le mot de liaison : than pour une différence, as…as pour l’égalité.', source: ['toolkit', 'cambridge-grammar'],
    exercises: [`The indoor pool is ___ than the outdoor one. | warmer | Warm est court, donc warmer convient. | most warm ~ warmer ~ more warmer
    That was the ___ result in the trial. (good) | best | Le superlatif irrégulier de good est best. | better ~ goodest ~ best
    This bridge is as ___ as the old one. | wide | Entre les deux as, l’adjectif reste à sa forme simple. | wide ~ wider ~ widest
    The bag is ___ heavy to carry; I cannot lift it. | too | Too marque un excès qui bloque l’action. | enough ~ too ~ so much
    Is the font large ___ for the screen? | enough | Enough suit large et marque la lisibilité suffisante. | much ~ too ~ enough`,
    `Buying used equipment is ___ (cheap, comparative) than renting. | cheaper | Cheap prend -er.
    That was the ___ (bad, superlative) result of the year. | worst | Worst est le superlatif de bad.
    The new option is more ___ (flexible) than the first. | flexible | More porte la comparaison et flexible reste inchangé.
    The café is not as busy ___ the one on campus. | as | Le second as introduit la référence.
    We don’t have ___ seats for everyone. (sufficient) | enough | Enough précède le nom seats.`,
    `Correct: The bus is more faster than the tram. | The bus is faster than the tram. | Faster porte déjà le comparatif.
    Correct: The shelf is enough strong. | The shelf is strong enough. | Enough suit un adjectif.
    Correct: That is the most cheapest room. | That is the cheapest room. | Cheapest porte le superlatif. | That’s the cheapest room.
    Use as…as: The two lamps are equally bright. Start “This lamp is”. | This lamp is as bright as the other one. | As bright as compare deux niveaux identiques. | This lamp is as bright as the other.
    Use too: The desk is so heavy that I cannot move it. | The desk is too heavy for me to move. | Too heavy indique que le poids dépasse ma capacité.`],
  }),
  lesson('adjectives', {
    id: 'adverb-position-degree', title: 'Adverbes de manière, fréquence et degré', level: 'B2',
    objective: 'Placer les adverbes et choisir entre so/such, good/well et les mots proches.',
    explanation: 'Un adverbe de manière se place souvent après le verbe ou son objet. Un adverbe de fréquence comme usually précède le verbe lexical, mais suit be et se place d’ordinaire après le premier auxiliaire. Very, really, quite et rather précisent un degré. So précède un adjectif ou adverbe. Such précède un groupe nominal, devant a/an s’il y en a un. Des paires comme hard/hardly et late/lately portent des sens différents.',
    formulas: ['Manière : [s:sujet] [v:verbe] [c:objet] [c:adverbe]', 'Fréquence : [s:sujet] [c:usually] [v:verbe] · [s:sujet] [v:be] [c:usually]', 'Degré : [c:so/very/really/quite/rather] [c:adjectif/adverbe]', 'Groupe nominal : such [c:a/an + adjectif éventuel + nom]'],
    examples: `She explained the chart clearly. | Elle a expliqué le graphique clairement. | Clearly suit l’objet the chart.
    We are usually ready by eight. | Nous sommes généralement prêts à huit heures. | Usually suit be.
    It was such a clear explanation that everyone understood. | L’explication était si claire que tout le monde a compris. | Such précède a clear explanation.
    They work hard, but they hardly ever take breaks. | Ils travaillent dur, mais ne font presque jamais de pauses. | Hard indique l’effort et hardly ever la faible fréquence.
    The bus stopped near the park and nearly hit a cone. | Le bus s’est arrêté près du parc et a failli toucher un cône. | Near situe un lieu et nearly signifie « presque ».`,
    important: ['Good décrit une qualité. Well décrit une manière ou la santé dans be well.', 'Late = tard ou en retard. Lately = récemment. Hard = dur ou avec effort. Hardly = à peine.'],
    exception: 'So peut précéder many, much, few et little. Quite peut atténuer quite good ou renforcer quite impossible selon le type d’adjectif et le contexte.',
    error: ['She speaks English very good.', 'She speaks English very well.', 'Well modifie le verbe speaks, tandis que good décrirait un nom ou un état.'],
    hint: 'Cherche le mot modifié. Un nom appelle un adjectif. Un verbe d’action appelle souvent un adverbe.', source: ['toolkit', 'cambridge-grammar', 'cambridge-inversion'],
    exercises: [`He solved the problem ___. | easily | L’adverbe de manière suit l’objet. | easy ~ easily ~ easiest
    It was ___ a long queue that we left. | such | Such précède le groupe nominal a long queue. | so ~ very ~ such
    I’ve ___ been working from home. (recently) | lately | Lately signifie « récemment ». | lately ~ late ~ nearly
    Which phrase means “almost no room”? | hardly any room | Hardly signifie « à peine ». | hard room ~ hardly any room ~ near room
    Which position is usual? | She is rarely late. | L’adverbe de fréquence suit be. | She rarely is late. ~ Rarely she is late. ~ She is rarely late.`,
    `She understands the accent very ___ (well or good). | well | Well décrit la manière de comprendre.
    We arrived ___ (late or lately) and missed the start. | late | Late décrit ici un retard.
    I ___ (near or nearly) missed my stop. | nearly | Nearly signifie « presque », avec l’idée d’avoir frôlé l’erreur.
    This room is ___ quiet today. (use rather) | rather | Rather modifie l’adjectif quiet.
    It was ___ cold that the pipes froze. | so | So + adjectif + that exprime un degré et son résultat.`,
    `Correct: He works hardly on his thesis. (with effort) | He works hard on his thesis. | Hard décrit l’effort. Hardly signifierait « presque pas ».
    Correct: She explained clearly the diagram. (end position) | She explained the diagram clearly. | L’adverbe de manière peut se placer après l’objet.
    Correct: It was so a useful guide. | It was such a useful guide. | Such précède le groupe nominal a useful guide.
    Put usually in its normal position: He forgets his badge. | He usually forgets his badge. | Usually précède le verbe lexical forgets.
    Correct: The printer is nearly the door. (nearby) | The printer is near the door. | Near fixe la position. Nearly signifie « presque ».`],
  }),
];

const prepositions = [
  lesson('prepositions', {
    id: 'time-prepositions', title: 'Prépositions de temps : at, on, in, from, since, for, during, until et by', level: 'B1',
    objective: 'Exprimer une date, une durée, un point de départ et une échéance.',
    explanation: 'At situe un point horaire, on une date ou un jour, in une période plus large. From marque le début, souvent avec to pour fermer l’intervalle. Since marque le point de départ d’un état qui se prolonge jusqu’au repère, souvent avec un perfect. For indique la durée et during l’événement au cours duquel il se passe quelque chose. Until indique la fin d’un état continu. By fixe la date limite d’une action.',
    formulas: ['Échelle : at [t:heure] → on [t:jour/date] → in [t:mois/saison/année]', 'Durée : from [t:début] to [t:fin] · since [t:début] · for [t:durée] · during [t:événement]', 'Limite : [v:action qui continue] until [t:fin] · [v:action achevée] by [t:échéance]'],
    examples: `The seminar starts at two on Friday. | Le séminaire commence à deux heures vendredi. | At introduit l’heure et on le jour.
    I’ve worked here since April. | Je travaille ici depuis avril. | Since nomme le point de départ.
    We waited for twenty minutes during the power cut. | Nous avons attendu vingt minutes pendant la panne. | For mesure la durée et during situe l’événement.
    The library stays open until nine. | La bibliothèque reste ouverte jusqu’à neuf heures. | Until marque la fin d’un état continu.
    Please submit the form by nine. | Merci de remettre le formulaire au plus tard à neuf heures. | By fixe une échéance.`,
    important: ['Frise : 9:00 → 12:00. I waited until 12:00 = l’attente se prolonge. I sent it by 12:00 = l’envoi a lieu avant ou à midi.', 'Retenir at night, in the morning et on Monday morning.'],
    exception: 'Avec last, next, this et every, on omet souvent la préposition. On dit généralement at the weekend en anglais britannique et on the weekend en anglais américain.',
    error: ['You must submit the essay until Friday.', 'You must submit the essay by Friday.', 'Le dépôt doit être fait au plus tard vendredi, donc by indique l’échéance.'],
    hint: 'Pour by ou until, demande si l’événement doit être terminé ou se poursuivre jusqu’au repère.', source: ['toolkit', 'cambridge-grammar'],
    exercises: [`The class begins ___ 8:30. | at | At introduit une heure précise. | in ~ at ~ on
    We met ___ 14 July. | on | On introduit une date précise. | at ~ in ~ on
    I’ve lived here ___ 2021. | since | 2021 est le point de départ relié au présent. | since ~ for ~ during
    I’ll stay here ___ you finish. | until | L’attente se poursuit jusqu’à la fin de l’activité. | by ~ until ~ for
    Please pay the fee ___ Monday at the latest. | by | At the latest signale une échéance. | during ~ until ~ by`,
    `We trained ___ two hours. | for | For mesure la durée.
    The first tutorial is ___ September. | in | In introduit le mois.
    They sell tickets ___ February to May. | from | From ouvre l’intervalle et to le ferme.
    Her phone rang ___ the exam. | during | During situe l’événement où survient l’appel.
    The meeting starts early ___ Monday morning. | on | On convient au jour précis avec sa partie de journée.`,
    `Correct: We met in Tuesday. | We met on Tuesday. | Les jours se construisent avec on.
    Correct: I have lived here for 2020. | I have lived here since 2020. | 2020 nomme le début et non une durée. | I’ve lived here since 2020.
    Correct: The shop stays open by ten. (through to ten) | The shop stays open until ten. | L’ouverture continue jusqu’à dix heures.
    Correct: Send the invoice until noon. (deadline) | Send the invoice by noon. | By indique le dernier moment acceptable.
    Correct: We’re leaving on next Friday. | We’re leaving next Friday. | Next Friday s’emploie sans préposition. | We are leaving next Friday.`],
  }),
  lesson('prepositions', {
    id: 'place-and-movement', title: 'Prépositions de lieu et de mouvement', level: 'B1',
    objective: 'Décrire une carte, un trajet ou la position d’un objet.',
    explanation: 'Pour une position, at situe un point, in un intérieur ou une zone, et on une surface ou un support. To vise une destination, into une entrée, onto un mouvement vers une surface, et towards une direction sans arrivée garantie. Across traverse d’un côté à l’autre, through traverse l’intérieur, et along suit une ligne. Above/below indiquent une hauteur relative. Over/under peuvent décrire un rapport direct, un recouvrement ou un passage.',
    formulas: ['Position : at [c:point] · in [c:zone/intérieur] · on [c:surface]', 'Trajet : to [c:destination] · into [c:intérieur] · onto [c:surface] · towards [c:direction]', 'Traversée : through [c:intérieur] · across [c:largeur] · along [c:bord/ligne]', 'Hauteur : above/over [c:repère] · below/under [c:repère]'],
    examples: `We met at the gate, then waited in the hall. | Nous nous sommes retrouvés à l’entrée, puis nous avons attendu dans le hall. | At indique un point et in l’intérieur.
    The cat jumped onto the windowsill. | Le chat a sauté sur le rebord de la fenêtre. | Onto décrit le mouvement vers une surface.
    Walk along the canal and then across the bridge. | Longe le canal, puis traverse le pont. | Along suit le canal et across relie les deux côtés.
    The bus went through the tunnel towards the port. | Le bus a traversé le tunnel en direction du port. | Through suit l’intérieur et towards indique la direction.
    The lamp hangs above the table and the cables run under it. | La lampe est suspendue au-dessus de la table et les câbles passent en dessous. | Above et under situent deux hauteurs par rapport à la table.`,
    important: ['Schéma de trajet : extérieur → [porte] → intérieur = into. Un point déjà dans la zone = in.', 'Repères utiles : on the bus, in a car, by bus, on foot. Le moyen de transport et la position se formulent différemment.'],
    exception: 'Des expressions comme go home et arrive home n’ajoutent pas to. Over et above peuvent tous deux indiquer une position plus haute, mais over peut aussi évoquer une traversée ou un recouvrement.',
    error: ['The child ran in the classroom. (entry)', 'The child ran into the classroom.', 'Into exprime l’entrée. In situe une course déjà à l’intérieur.'],
    hint: 'Dessine un point pour la position ou une flèche pour le déplacement. Demande où la flèche se termine.', source: ['toolkit', 'cambridge-grammar'],
    exercises: [`The keys are ___ the shelf. (resting on its surface) | on | On signale le contact avec le support. | into ~ on ~ at
    The guide led us ___ the cave, then out at the other end. | through | Through indique le passage par l’intérieur. | through ~ along ~ onto
    She walked ___ the fountain but turned before reaching it. | towards | Towards indique la direction sans confirmer l’arrivée. | from ~ onto ~ towards
    They swam ___ the river from one bank to the other. | across | Across relie les deux rives. | along ~ across ~ under
    An athlete climbed ___ the podium and stood on it. | onto | Onto marque le passage sur une surface. | at ~ in ~ onto`,
    `The arrow runs ___ the road from one end to the other, next to the kerb. | along | Along signifie « le long de ».
    The guide waited ___ the entrance, our meeting point. | at | At marque le point de rendez-vous.
    The label is ___ the title, two lines lower. | below | Below indique la position inférieure.
    The aircraft flew ___ the mountain and continued down the other side. | over | Over exprime le passage au-dessus de l’obstacle.
    They went ___ the laboratory from the corridor. (entered it) | into | Le trajet franchit la porte et se termine à l’intérieur.`,
    `Correct: The phone is in the table. (resting on it) | The phone is on the table. | On indique le support.
    Correct: The child jumped on the box from the floor. (use onto) | The child jumped onto the box from the floor. | Onto précise le déplacement vers la surface du carton.
    Correct: The hikers went across the path for two kilometres. (followed its length) | The hikers went along the path for two kilometres. | Along suit la longueur du chemin.
    Correct: I went to home after the lecture. | I went home after the lecture. | Home fonctionne ici sans to.
    Correct: The parcel was hidden above the bed. (beneath it) | The parcel was hidden under the bed. | Under situe le colis sous le lit. | The parcel was hidden beneath the bed.`],
  }),
  lesson('prepositions', {
    id: 'prepositions-collocations', title: 'Between, among, despite et prépositions liées aux mots', level: 'B2',
    objective: 'Employer les prépositions de relation et les collocations fréquentes en contexte académique.',
    explanation: 'Between relie des éléments distincts, qu’ils soient deux ou davantage. Among situe quelque chose au milieu d’un groupe ou répartit à l’intérieur de celui-ci. Despite et in spite of expriment une concession avec un nom ou un verbe en -ing. De nombreux adjectifs, verbes et noms sélectionnent une préposition qu’il faut apprendre avec le mot, comme responsible for, depend on et an increase in.',
    formulas: ['Relations distinctes : between [c:éléments séparés] · ensemble : among [c:groupe]', 'Concession : despite / in spite of [c:nom ou V-ing]', 'Collocations : [c:adjectif/verbe/nom] [c:préposition] [c:nom ou V-ing]'],
    examples: `There is a difference between the two estimates. | Il y a une différence entre les deux estimations. | Between met en relation des estimations distinctes.
    The guide found a path among the trees. | Le guide a trouvé un chemin au milieu des arbres. | Among situe le chemin dans un ensemble.
    Despite working late, he finished the draft. | Bien qu’il ait travaillé tard, il a terminé le brouillon. | Despite peut précéder V-ing.
    The result depends on the quality of the labels. | Le résultat dépend de la qualité des étiquettes. | Depend se construit avec on.
    The report shows an increase in enrolment. | Le rapport montre une hausse des inscriptions. | In introduit la variable qui augmente.`,
    important: ['Apprends interested in, responsible for, good at, familiar with, apply for, listen to, access to et reason for comme groupes.', 'Despite s’écrit sans of. In spite of s’écrit en trois mots.'],
    exception: 'Pour introduire une proposition complète, emploie despite the fact that ou in spite of the fact that. Although accepte directement sujet + verbe.',
    error: ['Despite of the delay, we finished the trial.', 'Despite the delay, we finished the trial.', 'Despite est la préposition complète et prend le nom the delay.'],
    hint: 'Note chaque préposition avec un exemple qui contient son mot déclencheur.', source: ['toolkit', 'cambridge-grammar'],
    exercises: [`The documents were hidden ___ a pile of magazines. | among | Parmi les magazines, on situe les documents dans un ensemble. | between them and ~ among ~ despite
    There was disagreement ___ the three named organisations. | between | Les trois parties sont envisagées séparément. | under ~ during ~ between
    She is responsible ___ checking the figures. | for | Responsible for est le groupe idiomatique. | for ~ of ~ in
    ___ the noise, the interviewer continued. | Despite | Despite introduit un groupe nominal concessif. | Although ~ Despite ~ In spite
    We still lack access ___ the full records. | to | Le nom access se combine avec to. | for ~ from ~ to`,
    `This depends ___ how much time we have. | on | Depend commande on.
    I’m interested ___ studying bilingual education. | in | Interested in précède le gérondif.
    She applied ___ a scholarship. | for | Apply for introduit ce qu’on cherche à obtenir.
    The report gives an explanation ___ the delay. | for | Explanation for indique ce qui est expliqué. | of
    In spite ___ the long queue, we arrived on time. | of | In spite of fonctionne comme une préposition unique.`,
    `Correct: She is good in speaking clearly. | She is good at speaking clearly. | Good at exprime une compétence.
    Correct: Despite of the rain, they finished the race. | Despite the rain, they finished the race. | Despite ne prend pas of. | In spite of the rain, they finished the race.
    Correct: We listened the recording twice. | We listened to the recording twice. | Listen exige to avant son complément.
    Start “Despite the cost”: Although it was expensive, we bought it. | Despite the cost, we bought it. | Despite se construit avec le groupe nominal the cost.
    Correct: There was a drop of attendance. (the variable that fell) | There was a drop in attendance. | Drop in introduit la variable. Drop of peut introduire l’ampleur chiffrée.`],
  }),
];

const modals = [
  lesson('modals', {
    id: 'modals-ability-permission-possibility', title: 'Capacité, permission, politesse et possibilité', level: 'B1',
    objective: 'Choisir can, could, may, might, would ou be able to selon l’intention.',
    explanation: 'Can exprime une capacité actuelle ou une permission. Could peut décrire une capacité générale passée ou rendre une demande plus polie. May donne une permission dans un registre formel et may, might ou could signalent une possibilité. Would sert notamment à demander un service ou à présenter une situation imaginée. Be able to permet de conjuguer la capacité là où can ne se combine pas avec un autre modal.',
    formulas: ['Affirmation : [s:sujet] [a:modal] [v:V1]', 'Négation : [s:sujet] [a:modal] [n:not] [v:V1]', 'Question : [a:modal] [s:sujet] [v:V1]?', 'Capacité future : [s:sujet] [a:will] [v:be able to + V1]'],
    examples: `I can follow most lectures in English. | Je peux suivre la plupart des cours en anglais. | Can décrit une aptitude actuelle.
    Could you resend the receipt? | Pourriez-vous renvoyer le reçu ? | Could rend la demande polie ici.
    May I leave my bag at reception? | Puis-je laisser mon sac à la réception ? | May demande une permission dans un registre soigné.
    The station might close early tonight. | La gare pourrait fermer tôt ce soir. | Might indique une éventualité.
    We’ll be able to access the archive tomorrow. | Nous pourrons consulter les archives demain. | Be able to est compatible avec will.`,
    important: ['Après les modaux simples, utilise V1 sans to ni -s et forme les questions sans do.', 'Pour un succès passé ponctuel à l’affirmatif, was/were able to ou managed to est souvent plus net que could.'],
    exception: 'Could convient pour une capacité générale passée et s’utilise aussi fréquemment avec les verbes de perception comme see ou hear. Le contexte, et non un pourcentage fixe, précise le degré de certitude de may ou might.',
    error: ['She will can join us tomorrow.', 'She will be able to join us tomorrow.', 'Will et can ne se suivent pas. Be able to rend la capacité conjuguable.'],
    hint: 'Nomme l’intention en un mot : capacité, demande, permission ou possibilité.', source: ['toolkit', 'bc-grammar', 'cambridge-grammar'],
    exercises: [`Will the new intern ___ access the platform? | be able to | Après will, be able to donne la capacité future. | can ~ be able to ~ could
    ___ I take a photo here? (formal permission) | May | May est adapté à une demande formelle de permission. | Must ~ Might have ~ May
    When I was five, I ___ already swim. | could | Could exprime une aptitude générale dans le passé. | could ~ ought ~ will
    The guide ___ arrive late because of traffic. (possibility) | might | Might indique une arrivée tardive possible. | would have ~ might ~ had to
    ___ you mind moving your bag? | Would | Would you mind + V-ing introduit une demande polie. | Can ~ Did to ~ Would`,
    `He can ___ (speak) three languages. | speak | Après can, la base verbale ne prend pas de to.
    After several attempts, she was ___ to unlock the door. | able | Was able to souligne une réussite ponctuelle.
    ___ you help me with the scan? (use could) | Could | Could ouvre une demande polie.
    The coach ___ not arrive before lunch. (use might) | might | Might not est la négation d’une possibilité.
    We hope to be able ___ (visit) the laboratory. | to visit | Be able se construit avec to + base.`,
    `Correct: Can she to code in Python? | Can she code in Python? | Can est suivi de la base sans to.
    Correct: They will can stay longer. | They will be able to stay longer. | Après will, be able to exprime la capacité. | They’ll be able to stay longer.
    Use could for a polite request: Close the window, please. | Could you close the window, please? | L’auxiliaire ouvre la question polie.
    Correct: He might arrives tomorrow. | He might arrive tomorrow. | Après might, arrive ne prend pas -s.
    Use would you mind: Please wait a minute. | Would you mind waiting a minute? | Mind prend la forme en -ing.`],
  }),
  lesson('modals', {
    id: 'modals-obligation-advice', title: 'Obligation, interdiction, besoin et conseil', level: 'B1',
    objective: 'Différencier mustn’t, don’t have to et needn’t, puis formuler un conseil.',
    explanation: 'Must exprime une obligation forte et have to indique aussi une nécessité, souvent imposée par la situation. Need to exprime un besoin. Mustn’t interdit une action, tandis que don’t have to, don’t need to et needn’t la rendent facultative. Should et ought to expriment un conseil ou une attente. Must et should s’inversent avec le sujet dans les questions, tandis que have to et need to se construisent généralement avec do.',
    formulas: ['Obligation : [s:sujet] [a:must] [v:V1] · [s:sujet] [v:have/has to + V1]', 'Interdiction : [s:sujet] [a:must] [n:not] [v:V1]', 'Facultatif : [s:sujet] [a:do] [n:not] [v:have to / need to + V1] · [a:needn’t] [v:V1]', 'Conseil / question : [s:sujet] [a:should/ought to] [v:V1] · [a:Do] [s:sujet] [v:have to + V1]?'],
    examples: `You must wear goggles in the laboratory. | Tu dois porter des lunettes dans le laboratoire. | Must présente une consigne obligatoire.
    We had to queue for an hour yesterday. | Nous avons dû faire la queue une heure hier. | Had to exprime l’obligation passée.
    You mustn’t enter the control room alone. | Il est interdit d’entrer seul dans la salle de contrôle. | Mustn’t indique l’interdiction.
    You needn’t pay today. | Tu n’as pas besoin de payer aujourd’hui. | Needn’t indique l’absence de nécessité.
    You ought to label the units on the graph. | Tu devrais indiquer les unités sur le graphique. | Ought to donne un conseil.`,
    important: ['Mustn’t = interdit. Don’t have to = facultatif.', 'Have to et need to prennent la conjugaison ordinaire : she has to, did you have to, I will need to.'],
    exception: 'Must et have to recouvrent souvent la même obligation. Le choix dépend du contexte et de la façon dont le locuteur présente la règle. Needn’t est particulièrement courant en anglais britannique.',
    error: ['You mustn’t bring a laptop. We have spare ones, so it’s optional.', 'You don’t have to bring a laptop. We have spare ones, so it’s optional.', 'La présence d’ordinateurs de prêt retire l’obligation. Elle n’interdit pas d’apporter le sien.'],
    hint: 'Décide si le panneau imaginaire dit « obligatoire », « interdit » ou « facultatif ».', source: ['toolkit', 'bc-grammar', 'cambridge-grammar'],
    exercises: [`You ___ touch the wet paint. The sign says it’s forbidden. | mustn’t | L’interdiction se formule avec mustn’t. | don’t have to ~ mustn’t ~ ought to
    You ___ book a seat; walk-ins are welcome. | don’t have to | La réservation est facultative. | must ~ mustn’t ~ don’t have to
    Yesterday, I ___ show my passport twice. | had to | Had to exprime une obligation au passé. | had to ~ must to ~ ought
    You look exhausted. You ___ take a break. (advice) | should | Should donne un conseil sans en faire une obligation. | can’t ~ should ~ will
    You ___ print the notes. I already have copies for everyone. | needn’t | Needn’t indique qu’il est inutile de les imprimer. | need to ~ must ~ needn’t`,
    `Does your colleague ___ to attend every week? (use have) | have | Après does, have reste à la base.
    We ___ to update our passwords next month. (use need) | need | Need to exprime la nécessité d’un changement.
    You ought ___ (mention) the sample size. | to mention | Ought prend to + base.
    She ___ (have to) take the stairs while the lift is broken. | has to | Le verbe have s’accorde avec she au présent.
    Should we ___ (book) earlier next time? | book | Should est suivi de la base sans to.`,
    `Correct: He must to leave now. | He must leave now. | Must prend V1 sans to.
    Correct for an optional action: You mustn’t buy a notebook. | You don’t have to buy a notebook. | Don’t have to rend l’achat facultatif. | You do not have to buy a notebook. ~ You needn’t buy a notebook. ~ You don’t need to buy a notebook.
    Ask a question: They have to collect their passes today. | Do they have to collect their passes today? | Have to forme sa question avec do.
    Express advice with ought: You should check the source. | You ought to check the source. | Ought to est proche de should pour conseiller.
    Put it in the past: I have to leave early. | I had to leave early. | Had to est la forme passée de l’obligation.`],
  }),
  lesson('modals', {
    id: 'modal-perfect-deductions', title: 'Modal + have + participe passé', level: 'B2',
    objective: 'Déduire, envisager ou évaluer des actions déjà passées.',
    explanation: 'Les modaux suivis de have + participe passé portent sur un événement antérieur. Must have présente une déduction forte, might have ou may have une possibilité incertaine et can’t have une impossibilité déduite. Should have évalue une action passée et exprime souvent un regret ou un reproche. Could have peut présenter une possibilité passée ou une occasion disponible qui n’a pas été utilisée.',
    formulas: ['Déduction : [s:sujet] [a:must/might/may/can’t have] [v:V3]', 'Regret/occasion : [s:sujet] [a:should/could have] [v:V3]', 'Négation : [s:sujet] [a:should/might] [n:not] [a:have] [v:V3]', 'Question : [a:Could] [s:sujet] [a:have] [v:V3]?'],
    examples: `The streets are wet. It must have rained overnight. | Les rues sont mouillées. Il a dû pleuvoir pendant la nuit. | Must have tire une conclusion à partir d’un indice actuel.
    Mariam might have taken the earlier bus. | Mariam a peut-être pris le bus précédent. | Might have indique une explication possible.
    You should have kept the original file. | Tu aurais dû conserver le fichier d’origine. | Should have présente le choix préférable avec le recul.
    We could have submitted yesterday, but we waited. | Nous aurions pu rendre le travail hier, mais nous avons attendu. | L’option existait et n’a pas été choisie.
    It can’t have been my laptop. Mine was at home. | Ça ne peut pas avoir été mon ordinateur. Le mien était à la maison. | Can’t have rejette l’hypothèse passée.`,
    important: ['Après le modal, have garde sa forme et le verbe principal est au participe passé : have seen, have gone.', 'Une obligation réelle dans le passé se formule avec had to. Must have exprime surtout une déduction passée.'],
    exception: 'Needn’t have paid implique que le paiement a eu lieu et était inutile. Didn’t need to pay indique une absence de nécessité sans affirmer à lui seul que la personne a payé.',
    error: ['They must have went home.', 'They must have gone home.', 'Après have, le participe de go est gone.'],
    hint: 'Cherche l’indice ou le jugement : presque sûr → must have, possible → might have, conseil rétrospectif → should have.', source: ['bc-grammar', 'cambridge-grammar'],
    exercises: [`His coat is still here. He ___ gone far; I’m certain. | can’t have | Can’t have exclut une explication passée avec certitude. | should have ~ can’t have ~ might have
    I’m not sure where my badge is. I ___ left it at the café. | might have | Might have avance une possibilité sans certitude. | had to have ~ might have ~ mustn’t have
    We missed the deadline; we ___ started earlier. | should have | Should have exprime le meilleur choix avec le recul. | should have ~ must have ~ will have tomorrow
    The office is empty and the lights are off. They ___ gone home, I’m sure. | must have | Must have exprime une déduction forte à partir d’indices. | ought to have ~ may have ~ must have
    We had enough time and ___ finished, but we chose to wait. | could have | L’occasion existait sans être utilisée. | must have ~ could have ~ can’t have`,
    `They might have ___ (forget) the date. | forgotten | Forgotten est le participe de forget.
    You should have ___ (write) the number down. | written | Written est V3 de write.
    She must have ___ (take) the spare key. | taken | Taken est nécessaire après have.
    We ___ (could / book) the earlier flight, but we didn’t. | could have booked | Could have + V3 exprime une possibilité non choisie. | could've booked
    He ___ (should / not / disclose) the password yesterday. | should not have disclosed | Should not have critique une action passée. | shouldn't have disclosed`,
    `Correct: They might has left. | They might have left. | Après le modal, have reste invariable. | They might’ve left.
    Correct: He should have wrote a summary. | He should have written a summary. | Written est le participe de write. | He should’ve written a summary.
    Use must have: I’m certain she saw the notice. | She must have seen the notice. | Must have + V3 exprime une déduction forte sur l’événement passé. | She must’ve seen the notice.
    Use could have: Maybe Nora missed the call. | Nora could have missed the call. | Could have propose une explication passée possible. | Nora could’ve missed the call.
    Use needn’t have: You paid, but paying was unnecessary. | You needn’t have paid. | Needn’t have précise qu’un paiement réellement fait n’était pas nécessaire. | You need not have paid.`],
  }),
];

const structures = [
  lesson('advanced', {
    id: 'passive-voice', title: 'Voix active et voix passive', level: 'B2',
    objective: 'Choisir le point de vue de la phrase et adapter le passif au temps voulu.',
    explanation: 'À l’actif, le sujet effectue l’action. Au passif, ce qui reçoit l’action devient sujet et le verbe associe be au temps approprié au participe passé. Ajoute by pour indiquer l’agent seulement s’il apporte une information. Cette construction aide à décrire les étapes d’un processus IELTS et à garder le même sujet au fil de plusieurs phrases. L’actif reste utile pour préciser qui est responsable de l’action.',
    formulas: ['Actif : [s:agent] [v:verbe] [c:objet]', 'Passif : [s:élément qui reçoit l’action] [a:be au temps voulu] [v:V3] (by [c:agent])', 'Négation : [s:sujet] [a:be] [n:not] [v:V3]', 'Question : [a:Be / premier auxiliaire] [s:sujet] [v:V3 avec be si nécessaire]?'],
    examples: `The samples are stored in a locked cabinet. | Les échantillons sont conservés dans une armoire fermée à clé. | La procédure importe davantage que l’agent.
    The questionnaire was designed by two researchers. | Le questionnaire a été conçu par deux chercheurs. | By précise qui a agi.
    The fault has been fixed. | La panne a été réparée. | Has been garde le present perfect au passif.
    The files won’t be released until Friday. | Les fichiers ne seront pas publiés avant vendredi. | Le futur négatif se forme avec won’t be + V3.
    Is the bridge being repaired? | Le pont est-il en cours de réparation ? | Being exprime l’action en cours et is s’inverse.`,
    important: ['Le participe reste V3. Le premier auxiliaire porte la négation ou l’inversion.', 'En général, transforme l’objet direct de l’actif en sujet du passif.'],
    exception: 'Les verbes sans objet direct, tels que happen, ne forment normalement pas ce passif. Avec give, le destinataire ou l’objet peut devenir sujet : She was given a key / A key was given to her.',
    error: ['The report was wrote yesterday.', 'The report was written yesterday.', 'Après was, le passif utilise written, le participe de write.'],
    hint: 'Souligne l’objet de la phrase active. Mets-le devant, puis conjugue be et vérifie V3.', source: ['toolkit', 'bc-grammar', 'cambridge-grammar'],
    exercises: [`The survey ___ last month. (past passive) | was conducted | Was + V3 construit le passif au prétérit. | conducted ~ was conducted ~ was conduct
    The mirrors ___ every morning. | are cleaned | Mirrors est pluriel et reçoit l’action au présent. | is cleaned ~ are cleaning ~ are cleaned
    The server ___ by Friday. (future passive) | will be replaced | Will be suivi de replaced forme le futur passif. | will be replaced ~ will replaced ~ is replace
    Which question is a present-perfect passive? | Has the letter been sent? | Has s’inverse et been + sent maintient le passif. | Was the letter sent? ~ Has the letter been sent? ~ Did you send the letter?
    The bridge is ___ repaired right now. | being | Being maintient l’aspect en cours au passif. | been ~ got to ~ being`,
    `The permits ___ (issue, present simple passive) online. | are issued | Are s’accorde avec permits et issued est V3.
    The report has been ___ (write). | written | Le passif exige le participe written.
    The window ___ (break, past simple passive) during the storm. | was broken | Was marque le prétérit et broken est V3.
    Can the form ___ (send, passive) by email? | be sent | Le modal can est suivi de la base be et du participe sent.
    The signs ___ (not replace, past simple passive) yesterday. | were not replaced | Were s’accorde avec signs et not suit l’auxiliaire. | weren't replaced`,
    `Change to passive without an agent: Someone stole my helmet. | My helmet was stolen. | Helmet devient sujet et was stolen situe l’action passée.
    Change to passive without an agent: They have repaired the lift. | The lift has been repaired. | Has been garde le present perfect avec le nouveau sujet singulier.
    Ask a question: These laptops are inspected every year. | Are these laptops inspected every year? | Are passe devant le sujet du passif.
    Correct: The house was build in 1950. | The house was built in 1950. | Built est le participe de build.
    Change to passive and keep the agent: A volunteer wrote the instructions. | The instructions were written by a volunteer. | Were s’accorde avec instructions. By introduit l’auteur.`],
  }),
  lesson('advanced', {
    id: 'reported-speech-questions', title: 'Discours rapporté : déclarations, ordres et questions', level: 'B2',
    objective: 'Rapporter les propos en ajustant les temps, les repères et l’ordre des mots.',
    explanation: 'Pour rapporter une déclaration, utilise say + (that) ou tell + personne + (that). Avec un verbe introducteur au passé et un contexte passé, le temps recule souvent : present → past, will → would, can → could. Ajuste pronoms et repères comme tomorrow selon la situation. Une question ouverte conserve son mot interrogatif. Pour une question fermée, emploie if ou whether. Après ce mot, les questions rapportées reprennent l’ordre sujet + verbe.',
    formulas: ['Déclaration : [s:sujet] [v:said] (that) [s:sujet] [v:verbe] · [v:told] [c:personne] (that) [s:sujet] [v:verbe]', 'Question ouverte : [v:asked] [c:personne] [c:wh-word] [s:sujet] [v:verbe]', 'Question fermée : [v:asked] [c:personne] if/whether [s:sujet] [v:verbe]', 'Consigne : [v:told/asked] [c:personne] ([n:not]) to [v:V1]'],
    examples: `The tutor said that the deadline was flexible. | Le tuteur a dit que la date limite était flexible. | Was correspond à is dans les propos d’origine.
    She told me that she would call the next day. | Elle m’a dit qu’elle appellerait le lendemain. | Me suit told et would rapporte will.
    He asked where the nearest station was. | Il a demandé où se trouvait la gare la plus proche. | Après where, the nearest station précède was.
    They asked if the café accepted cards. | Ils ont demandé si le café acceptait les cartes. | If introduit une question fermée avec ordre déclaratif.
    The guide told us not to cross the road yet. | Le guide nous a dit de ne pas traverser la route tout de suite. | Une interdiction rapportée utilise not to + base.`,
    important: ['Tell doit généralement avoir un destinataire nommé dans ce modèle. Say peut prendre to + destinataire.', 'Les auxiliaires do/does/did de la question directe disparaissent habituellement dans la question rapportée.'],
    exception: 'Le recul du temps peut être évité pour un fait encore vrai ou pertinent. Avec une question sujet, l’ordre peut déjà convenir : Who called? → She asked who had called.',
    error: ['She asked me where did I work.', 'She asked me where I worked.', 'La question rapportée se lit dans l’ordre déclaratif, sans did.'],
    hint: 'Commence par choisir déclaration, question ouverte, question fermée ou consigne. Repère ensuite qui parle et à quel moment.', source: ['toolkit', 'bc-grammar', 'cambridge-grammar'],
    exercises: [`He asked me where ___. | I lived | Dans la question rapportée, le sujet précède le verbe. | did I live ~ I lived ~ lived I
    Which word introduces a reported yes/no question? | whether | Whether ou if rapportent une question fermée. | what ~ who ~ whether
    She ___ me that she was ready. | told | Told accepte un destinataire direct sans to. | told ~ said ~ spoke
    “I will help,” she said. → She said that she ___ help. (backshift) | would | Au discours rapporté avec recul, will devient would. | shall ~ would ~ had
    They told us ___ open the door. (negative instruction) | not to | Not précède to dans l’infinitif négatif. | to not have ~ don’t ~ not to`,
    `He said that he ___ (be) tired that morning. (use past simple) | was | Was rapporte am avec recul du temps.
    She asked whether I ___ (know) the code. (use past simple) | knew | Le sujet I précède knew.
    The guard told us ___ (show) our tickets. | to show | Told + objet introduit la consigne par to.
    Lina said she ___ (can, backshift) join them. | could | Can devient could lors du recul.
    She asked ___ we had all brought our keys. (yes/no) | if | If ou whether introduisent la question fermée. | whether`,
    `Correct: He told that the train was cancelled. | He said that the train was cancelled. | Said accepte directement le contenu. Told demanderait un destinataire. | He told us that the train was cancelled.
    Report “Where is the station?” starting “She asked”: use backshift. | She asked where the station was. | Where est suivi du sujet, puis de was.
    Report “Did you finish the draft?” starting “He asked me”: use past perfect. | He asked me if I had finished the draft. | If remplace l’inversion directe et had finished marque le recul. | He asked me whether I had finished the draft. ~ He asked me if I’d finished the draft.
    Report “Don’t touch the wires” starting “The electrician told us”. | The electrician told us not to touch the wires. | Told us not to exprime une consigne négative.
    Correct: They asked where was the parking area. | They asked where the parking area was. | La question indirecte garde sujet + verbe.`],
  }),
  lesson('advanced', {
    id: 'relative-clauses', title: 'Propositions relatives déterminatives et explicatives', level: 'B2',
    objective: 'Identifier ou commenter un nom avec who, which, that, whose ou where.',
    explanation: 'La relative se place près du nom qu’elle précise. Une relative déterminative permet d’identifier ce nom et s’écrit sans virgules. On peut omettre who, which ou that si ce mot est le complément de la relative. La relative explicative ajoute un détail sur un nom déjà identifié et se détache par des virgules. Whose indique une possession et where situe l’action dans un lieu.',
    formulas: ['Déterminative : [c:nom] + [c:who/which/that/whose/where] + [v:proposition relative]', 'Explicative : [c:nom identifié], [c:who/which/whose/where] [v:proposition relative], …', 'Objet omis : [c:nom] ([c:which/that/who]) [s:sujet] [v:verbe]'],
    examples: `The tutor who teaches statistics is away today. | Le tuteur qui enseigne les statistiques est absent aujourd’hui. | La relative identifie un tuteur précis.
    The calculator I borrowed is broken. | La calculatrice que j’ai empruntée est cassée. | Dans la relative, calculator est l’objet de borrowed et le relatif peut être omis.
    Our archive, which opened in May, is near the station. | Nos archives, qui ont ouvert en mai, sont près de la gare. | Les virgules encadrent un détail supplémentaire.
    I met a student whose laptop had been stolen. | J’ai rencontré une étudiante dont l’ordinateur avait été volé. | Whose indique la possession de l’ordinateur.
    This is the library where we study. | Voici la bibliothèque où nous étudions. | Where correspond à « in the library », le lieu de l’action.`,
    important: ['Who renvoie aux personnes, which aux choses, that aux deux dans les déterminatives.', 'Dans une relative explicative, garde le relatif et emploie who ou which selon le référent, jamais that.'],
    exception: 'Whose peut aussi renvoyer à une chose ou à une institution. Une relative avec préposition placée devant emploie souvent whom ou which dans un registre formel.',
    error: ['The nurse who she helped me was kind.', 'The nurse who helped me was kind.', 'Who joue déjà le rôle du sujet de helped.'],
    hint: 'Retire la relative. Si tu ne sais plus de quel élément on parle, elle est déterminative et reste sans virgules.', source: ['toolkit', 'bc-grammar', 'cambridge-grammar'],
    exercises: [`The engineer ___ designed the bridge won an award. | who | Who reprend une personne et est sujet de designed. | where ~ who ~ whose
    My laptop, ___ I bought in June, has already broken. | which | Les virgules imposent une relative explicative avec which. | that ~ where ~ which
    This is the lab ___ I studied last year. | where | L’action de study se déroule dans le laboratoire. | where ~ what ~ whose
    I know a designer ___ work won an award. | whose | Whose relie designer à son travail. | who ~ whose ~ whom
    Which relative pronoun can be omitted? | The file that I sent | That est l’objet de sent et peut être omis. | The teacher who greeted us ~ The building, which opened in May ~ The file that I sent`,
    `The machine ___ sorts the parcels is broken. (use which or that) | which | Le relatif est sujet de sorts et reste présent. | that
    It’s an office ___ many graduates work. | where | Where indique le lieu de l’activité. | in which
    My aunt, ___ lives nearby, will collect the parcel. | who | Who introduit une relative explicative sur une personne.
    The child ___ bicycle was stolen called the police. | whose | Whose indique à qui appartient la bicyclette.
    The photo, ___ was taken in July, shows the old station. | which | Which reprend un objet dans une relative explicative.`,
    `Correct: My new phone, that I bought yesterday, is already broken. | My new phone, which I bought yesterday, is already broken. | Which convient dans le groupe détaché par les virgules.
    Combine with who: The tutor helped me. The tutor teaches statistics. Start “The tutor”. | The tutor who helped me teaches statistics. | Who identifie le tuteur en étant le sujet de helped.
    Remove the optional relative pronoun: I found the key that you lost. | I found the key you lost. | That remplit la fonction d’objet de lost et peut être omis.
    Correct: That’s the bakery where sells rye bread. | That’s the bakery that sells rye bread. | Bakery est sujet de sells. Where désignerait le lieu d’une action faite par un autre sujet. | That is the bakery which sells rye bread.
    Join with whose: We hired a designer. Her portfolio was excellent. | We hired a designer whose portfolio was excellent. | Whose remplace her et relie portfolio au nom designer.`],
  }),
  lesson('advanced', {
    id: 'causative-have-get', title: 'Causatif avec have et get', level: 'B2',
    objective: 'Dire qu’on fait réaliser un service ou amène quelqu’un à agir.',
    explanation: 'Pour un service, have/get + objet + participe passé indique que quelqu’un d’autre s’occupe de l’objet. Have est courant et get est souvent plus conversationnel. Si tu nommes la personne qui fait le travail, emploie have + personne + base ou get + personne + to + base. Have ou get porte le temps. Le simple actif signifie que le sujet effectue lui-même le travail.',
    formulas: ['Service : [s:sujet] [v:have/get] [c:objet] [v:V3]', 'Agent : [s:sujet] [v:have] [c:personne] [v:V1] · [v:get] [c:personne] to [v:V1]', 'Question : [a:Did] [s:sujet] [v:have/get] [c:objet] [v:V3]?'],
    examples: `We had the boiler inspected last week. | Nous avons fait contrôler la chaudière la semaine dernière. | Le participe inspected indique le service effectué.
    I’m getting my laptop repaired tomorrow. | Je fais réparer mon ordinateur demain. | Getting porte l’arrangement futur et repaired reste V3.
    She had the technician check the cable. | Elle a demandé au technicien de vérifier le câble. | Après have + personne, check s’écrit sans to.
    We got a colleague to proofread the abstract. | Nous avons demandé à un collègue de relire le résumé. | Get + personne est suivi de to + V1.
    Did you get your portrait taken? | As-tu fait prendre ton portrait ? | Did porte le prétérit. Taken reste le participe.`,
    important: ['Dans have something done, l’objet précède toujours le participe.', 'Avec une personne mentionnée, vérifie la présence de to après get et son absence après have.'],
    exception: 'Have + objet + V3 peut aussi décrire une mésaventure subie : She had her bag stolen. Le contexte distingue ce sens d’un service demandé.',
    error: ['I had repaired my bike yesterday. (I paid someone to repair it.)', 'I had my bike repaired yesterday.', 'Au causatif, my bike se place entre had et repaired.'],
    hint: 'Pour un service, pense « mon objet + ce qu’on lui a fait » après have ou get.', source: ['cambridge-grammar', 'bc-grammar'],
    exercises: [`She had her passport photo ___. | taken | Dans le service, l’objet est suivi par le participe taken. | took ~ taken ~ take
    I got the technician ___ the screen. | to replace | Get + personne sélectionne to + base. | replacing ~ replace ~ to replace
    We had the caretaker ___ the gate. | lock | Have + agent prend la base sans to. | lock ~ to lock ~ locked
    Which sentence means another person performed the work? | I had my coat cleaned. | Had + objet + V3 indique que le nettoyage a été confié. | I cleaned my coat. ~ I had my coat cleaned. ~ I had cleaned my coat.
    We’re getting the signs ___ for tomorrow’s event. | printed | Le service demandé exige le participe printed. | to print ~ print ~ printed`,
    `I had my bike ___ (fix). | fixed | Le participe fixe le service réalisé sur bike.
    We got Noor ___ (check) the figures. | to check | Après l’agent de get, to introduit l’action.
    She had the electrician ___ (test) the socket. | test | Have + agent prend la base.
    Will you get the photos ___ (print) today? | printed | Photos précède le participe du service.
    I’m having my eyes ___ (test) tomorrow. | tested | Le rendez-vous porte sur le contrôle de la vue réalisé par quelqu’un d’autre.`,
    `Correct: I had my door to paint. (paid a painter) | I had my door painted. | La porte reçoit l’action et painted est le participe.
    Use had + object + V3: A framer framed her print for her. | She had her print framed. | Le causatif s’organise autour de l’objet à encadrer.
    Correct: We got our neighbour look after the cat. | We got our neighbour to look after the cat. | Avec get + personne, il faut to.
    Correct: She had the mechanic to test the brakes. | She had the mechanic test the brakes. | Avec had + personne, le verbe reste à l’infinitif nu.
    Ask a question: You had your jacket altered. | Did you have your jacket altered? | Did porte le passé, have retourne à sa base et altered reste le participe.`],
  }),
  lesson('advanced', {
    id: 'participle-clauses', title: 'Propositions participiales', level: 'C1',
    objective: 'Alléger une phrase en gardant clair le lien entre les deux actions.',
    explanation: 'Une proposition participiale peut exprimer le temps, la cause ou une situation d’arrière-plan. V-ing présente souvent une action active ou contemporaine. V3 peut indiquer un sens passif. Having + V3 marque une action qui précède l’action principale. Lorsque le bloc ouvre la phrase, sépare-le d’une virgule et vérifie que le sujet de la principale est aussi celui que le lecteur comprend dans le bloc participial.',
    formulas: ['Actif : [v:V-ing] [c:complément], [s:même sujet] [v:verbe principal]', 'Passif : [v:V3] [c:complément], [s:sujet qui reçoit l’action] [v:verbe principal]', 'Action antérieure : [a:Having] [v:V3] [c:complément], [s:même sujet] [v:verbe principal]'],
    examples: `Walking home, Amir noticed a new bakery. | En rentrant à pied, Amir a remarqué une nouvelle boulangerie. | Amir marche et remarque le commerce.
    Having checked the totals, the analyst published the chart. | Après avoir vérifié les totaux, l’analyste a publié le graphique. | Having checked place la vérification avant la publication.
    Stored in a dry place, the equipment can last for years. | Entreposé dans un endroit sec, le matériel peut durer des années. | Stored a un sens passif et reprend equipment.
    Not knowing the address, I called reception. | Comme je ne connaissais pas l’adresse, j’ai appelé la réception. | Not knowing indique la cause et conserve le sujet I.
    Designed for children, the website uses large buttons. | Conçu pour les enfants, le site utilise de grands boutons. | Le site reçoit l’action de concevoir.`,
    important: ['Vérifie qui réalise ou reçoit l’action du participe. La proposition principale doit nommer clairement ce sujet.', 'Ces structures sont facultatives pour l’IELTS 6.5. Une proposition complète et claire convient aussi.'],
    exception: 'Certains groupes figés comme generally speaking servent de commentaire sur la phrase entière et ne reprennent pas littéralement son sujet.',
    error: ['Walking to class, the rain soaked my notes.', 'Walking to class, I got my notes soaked in the rain.', 'Dans la phrase corrigée, le sujet I peut réellement accomplir walking.'],
    hint: 'Lis le début seul et demande « qui fait cela ? ». Vérifie que la réponse arrive juste après la virgule.', source: ['bc-grammar', 'cambridge-grammar'],
    exercises: [`___ the email, she closed her laptop. (first she sent it) | Having sent | Having + V3 indique l’envoi achevé avant la fermeture. | Having sent ~ Having send ~ Sent by
    ___ in 1920, the station needs repairs. (passive) | Built | V3 rappelle que la gare a été construite. | Building ~ Built ~ Having build
    Which sentence gives the opening clause a clear subject? | Cycling home, Dan saw a fox. | Dan effectue les deux actions. | Cycling home, the road was busy. ~ Cycling home, a fox crossed the road. ~ Cycling home, Dan saw a fox.
    ___ what to say, Lina stayed quiet. | Not knowing | Not précède le participe négatif et Lina est le sujet implicite. | Not to know ~ Not knowing ~ Does not know
    ___ past the shop, Rita saw the lights switch off. (while she walked) | Walking | V-ing introduit l’action simultanée de Rita. | Walking ~ Walked ~ Was walking`,
    `Having ___ (read) the instructions, we started the test. | read | Read est ici le participe après having.
    ___ (use, passive participle) correctly, this tool saves time. | Used | Used a un sens passif et reprend this tool.
    ___ (wait, present participle) for her train, Noor read the article. | Waiting | Noor attend pendant qu’elle lit.
    Having ___ (finish) the exam, I felt relieved. | finished | Having finished situe la fin de l’examen avant le soulagement.
    ___ (not recognise, negative -ing form) the speaker, we checked the programme. | Not recognising | Not se place avant le participe en -ing. | not recognizing`,
    `Begin “Having collected”: First, I collected the data. Then I drew a chart. | Having collected the data, I drew a chart. | Having + V3 établit la succession et les deux actions ont I pour sujet.
    Begin “Written”: The manual was written for beginners. It uses simple examples. | Written for beginners, the manual uses simple examples. | Written décrit le manuel qui a été rédigé.
    Begin “Walking”: As I walked to class, I saw a crowd. | Walking to class, I saw a crowd. | Le sujet I rend le raccourci clair.
    Correct by naming Mia immediately after the comma: Waiting at the stop, the bus arrived in front of Mia. | Waiting at the stop, Mia saw the bus arrive. | Mia attend. Le bus ne fait pas l’action de waiting.
    Begin “Not knowing”: Because we didn’t know the schedule, we asked the librarian. | Not knowing the schedule, we asked the librarian. | Le participe négatif introduit la cause et we en est le sujet.`],
  }),
  lesson('advanced', {
    id: 'negative-adverbial-inversion', title: 'Inversion avec never, rarely, seldom et not only', level: 'C1',
    objective: 'Mettre en relief un élément négatif ou restrictif en tête de proposition.',
    explanation: 'Dans un registre formel, on peut placer never, rarely, seldom ou not only au début pour accentuer l’idée. L’auxiliaire passe alors devant le sujet. Si la phrase simple n’a pas d’auxiliaire, ajoute do, does ou did et garde le verbe à la base. Dans not only… but also, l’inversion concerne la première proposition si elle est introduite par not only et la seconde suit généralement l’ordre ordinaire.',
    formulas: ['Avec auxiliaire : [c:Never/Rarely/Seldom] [a:auxiliaire] [s:sujet] [v:verbe]', 'Sans auxiliaire : [c:Never/Rarely/Seldom] [a:do/does/did] [s:sujet] [v:V1]', 'Addition : Not only [a:auxiliaire] [s:sujet] [v:verbe], but [s:sujet] also [v:verbe]'],
    examples: `Never have I seen such an accurate forecast. | Jamais je n’ai vu de prévision aussi précise. | Never en tête fait passer have avant I.
    Rarely does the archive open on Sundays. | Les archives ouvrent rarement le dimanche. | Does porte le présent et l’accord de archive.
    Seldom did the team receive usable feedback. | L’équipe recevait rarement des retours exploitables. | Did porte le prétérit et receive reste à la base.
    Not only did the survey reveal a gap, but it also suggested a solution. | L’enquête a non seulement révélé un écart, mais également suggéré une solution. | La première proposition s’inverse après not only en tête.
    We rarely see frost here. | On voit rarement du gel ici. | Rarely en position médiane conserve l’ordre ordinaire.`,
    important: ['Avec une expression restrictive en tête comme Only after the test, inverse dans la proposition principale.', 'Utilise cette mise en relief si le registre et le contexte s’y prêtent. Elle n’est pas exigée pour l’IELTS 6.5.'],
    exception: 'Si not only coordonne deux sujets, il n’entraîne pas d’inversion : Not only Lina but also Omar agreed.',
    error: ['Rarely the committee changes its mind.', 'Rarely does the committee change its mind.', 'Rarely placé en tête appelle does avant le sujet, suivi de la base change.'],
    hint: 'Transforme mentalement le début en ordre de question, puis garde le point final.', source: ['cambridge-inversion', 'bc-grammar'],
    exercises: [`Rarely ___ the system lose a record. | does | Does s’accorde avec the system et précède le sujet. | is ~ does ~ has
    Never ___ she been so relieved. | has | Le perfect a déjà has comme auxiliaire et l’inverse. | did ~ is ~ has
    Seldom did he ___ at that café. | stop | Did porte le passé, donc stop reste à la base. | stop ~ stopped ~ stops
    Which sentence starts with an inverted clause? | Not only did Ken call, but he also wrote. | Did précède Ken après not only en tête. | Ken not only called but also wrote. ~ Not only did Ken call, but he also wrote. ~ Not only Ken but also Ruth called.
    Only after the interview ___ I realise my mistake. (past) | did | L’inversion appartient à la principale qui suit only after. | had ~ was ~ did`,
    `Never ___ I seen a clearer example. (present perfect) | have | Have s’inverse avec I dans le present perfect.
    Rarely ___ Noor (do-support, present) work late. | does | Noor est sujet singulier et does précède le sujet.
    Seldom ___ we (do-support, past) cross the river. | did | Did porte le passé dans l’inversion.
    Not only did he ___ (help), but he also stayed late. | help | Après did, help garde la base.
    Only then ___ (past of be) the link visible. | was | Was s’inverse directement avec the link.`,
    `Start with Never: I have never heard a better explanation. | Never have I heard a better explanation. | Inverse have et I après never.
    Start with Rarely: The dog rarely barks at night. | Rarely does the dog bark at night. | Does porte l’accord et bark reste à la base.
    Correct: Seldom did they noticed the noise. | Seldom did they notice the noise. | Le prétérit est déjà marqué par did.
    Start with Not only: The team saved money and also improved safety. | Not only did the team save money, but it also improved safety. | La première proposition s’inverse. La seconde conserve le sujet avant le verbe. | Not only did the team save money but it also improved safety.
    Correct: Only after the update I understood the problem. | Only after the update did I understand the problem. | La restriction initiale appelle did avant I dans la principale.`],
  }),
  lesson('advanced', {
    id: 'hardly-scarcely-no-sooner', title: 'Hardly, scarcely et no sooner : succession immédiate', level: 'C1',
    objective: 'Relier deux événements passés rapprochés en maîtrisant inversion et conjonction.',
    explanation: 'Ces structures signalent qu’un deuxième événement se produit juste après un premier. Lorsque hardly, scarcely ou no sooner ouvre la phrase, inverse had et le sujet dans la première proposition. Le premier verbe est généralement au past perfect, et le second au past simple dans un ordre déclaratif. Associe hardly et scarcely à when, et no sooner à than. Dans un récit courant, as soon as donne un effet plus neutre.',
    formulas: ['Hardly/Scarcely [a:had] [s:sujet] [v:V3] when [s:sujet] [v:past simple]', 'No sooner [a:had] [s:sujet] [v:V3] than [s:sujet] [v:past simple]', 'Ordre direct : [s:sujet] [a:had] hardly [v:V3] when [s:sujet] [v:past simple]'],
    examples: `Hardly had the editor saved the draft when the screen went blank. | L’éditeur venait à peine d’enregistrer le brouillon quand l’écran s’est éteint. | Had précède the editor et when ouvre le second événement.
    Scarcely had I unpacked when the fire alarm rang. | J’avais à peine défait mes bagages quand l’alarme incendie a retenti. | Scarcely est plus formel et impose l’inversion en tête.
    No sooner had the ferry left than the fog lifted. | À peine le ferry était-il parti que le brouillard s’est levé. | Than va avec no sooner et lifted est au prétérit.
    We had hardly sat down when the lights went out. | Nous venions à peine de nous asseoir quand les lumières se sont éteintes. | Hardly reste à l’intérieur de la proposition, avec l’ordre sujet + had.
    As soon as we opened the door, the cat ran out. | Dès que nous avons ouvert la porte, le chat est sorti en courant. | As soon as marque une succession dans un style courant sans inversion.`,
    important: ['Retenir Hardly/Scarcely…when et No sooner…than comme deux couples.', 'Dans ces modèles de récit, inverse uniquement la première proposition.'],
    exception: 'Past perfect est le modèle du support. D’autres temps sont possibles dans certains contextes avec no sooner. Hardly peut aussi signifier « à peine » sans exprimer une succession.',
    error: ['No sooner had we reached the platform when the doors closed.', 'No sooner had we reached the platform than the doors closed.', 'No sooner se construit avec than. When est le modèle appris avec hardly et scarcely.'],
    hint: 'Associe sooner à than comme un comparatif. Associe hardly et scarcely à when.', source: ['inversion-image', 'cambridge-inversion', 'bc-grammar'],
    exercises: [`Hardly had the bell rung ___ the children ran outside. | when | Hardly s’associe à when dans ce récit. | than ~ when ~ that
    No sooner had the session begun ___ the microphone failed. | than | No sooner appelle than. | when ~ while ~ than
    Which sentence inverts only the first clause? | Scarcely had I opened the book when the phone rang. | Had précède I. The phone garde sa place avant rang. | Scarcely had I opened the book when the phone rang. ~ Scarcely I had opened the book when rang the phone. ~ Scarcely had I opened the book when did the phone ring.
    No sooner had she ___ home than the parcel arrived. | got | Après had, got est le participe britannique de get dans ce sens. | gets ~ got ~ getting
    Which phrase keeps normal word order with hardly in the middle? | We had hardly arrived | Avec hardly en position médiane, we précède had. | We hardly had arrived had ~ Had hardly we arrived ~ We had hardly arrived`,
    `Scarcely ___ (auxiliary) she opened the letter when the phone rang. | had | Had ouvre le past perfect inversé.
    No sooner had the lift ___ (stop) than the doors opened. | stopped | Stopped est le participe passé.
    Hardly had they sat down ___ the screen switched off. | when | When suit hardly dans ce modèle.
    No sooner had I stepped outdoors ___ it started to rain. | than | Than introduit le second événement après no sooner.
    Scarcely had we ___ (begin) when the alarm sounded. | begun | Begun est le participe de begin.`,
    `Correct: Hardly we had left when the show began. | Hardly had we left when the show began. | Hardly placé en tête impose had avant we.
    Correct: No sooner had I closed the laptop when my boss called. | No sooner had I closed the laptop than my boss called. | Than est la conjonction attendue après no sooner.
    Start “Scarcely”: I had scarcely locked the door when the key snapped. | Scarcely had I locked the door when the key snapped. | Déplace scarcely puis inverse had et I.
    Start “No sooner”: The gate closed as soon as the truck left. | No sooner had the truck left than the gate closed. | Le départ du camion est mis au past perfect inversé et précède la fermeture.
    Restore normal order with hardly in the middle: Hardly had the film started when the projector failed. | The film had hardly started when the projector failed. | Le sujet précède had quand hardly reprend la position médiane.`],
  }),
];

const connectors = [
  lesson('connectors', {
    id: 'connectors-contrast-concession', title: 'Opposition, contraste, concession et condition', level: 'B2',
    objective: 'Relier des idées opposées en choisissant un connecteur et une ponctuation adaptés.',
    explanation: 'But relie des groupes ou des propositions équivalents. However et nevertheless sont des adverbes de liaison et ouvrent souvent une nouvelle phrase suivis d’une virgule. Although et even though prennent une proposition avec sujet et verbe et introduisent une concession, plus appuyée avec even though. Whereas et while mettent deux faits en parallèle. Even if indique que le résultat ne change pas selon la réalisation de l’hypothèse.',
    formulas: ['Adverbe de liaison : [c:phrase 1]. However/Nevertheless, [c:phrase 2].', 'Concession : Although/Even though [s:sujet] [v:verbe], [c:principale].', 'Contraste : [c:fait 1], whereas/while [c:fait 2].', 'Hypothèse : Even if [s:sujet] [v:verbe], [c:résultat maintenu].'],
    examples: `The pilot was small. However, the results were consistent. | Le projet pilote était de petite taille. Toutefois, les résultats étaient cohérents. | However marque le contraste en tête d’une nouvelle phrase.
    Although the route was steep, we finished before dark. | Même si l’itinéraire était raide, nous avons fini avant la nuit. | Although introduit le fait concédé.
    Bus use rose in Leeds, whereas it fell in Bristol. | Les trajets en bus ont augmenté à Leeds, tandis qu’ils ont reculé à Bristol. | Whereas compare deux tendances différentes sur le même indicateur.
    Even though the battery was old, the device lasted all day. | Bien que la batterie soit vieille, l’appareil a tenu toute la journée. | Even though renforce la surprise face à un fait réel.
    Even if the fee rises, we will keep the class open. | Même si les frais augmentent, nous maintiendrons le cours. | Le maintien est annoncé quelle que soit l’évolution des frais.`,
    important: ['In contrast indique une différence entre deux éléments. On the other hand présente souvent un autre aspect d’un même sujet.', 'Une virgule seule ne suffit pas entre deux propositions indépendantes reliées par however. Un point avant however est une solution simple.'],
    exception: 'While peut introduire un contraste ou une action simultanée. Whereas n’a que le rôle de contraste. Nevertheless et however sont fréquents à l’écrit, mais la phrase n’a pas toujours besoin d’un connecteur explicite.',
    error: ['Although the room was full, but we found a seat.', 'Although the room was full, we found a seat.', 'Although relie déjà la concession à la principale.'],
    hint: 'Vérifie ce qui suit le connecteur : une phrase autonome après However, une proposition dépendante après Although.', source: ['toolkit', 'cambridge-grammar'],
    exercises: [`The first trial failed. ___, the second worked. (contrast) | However | Le contraste ouvre une nouvelle phrase et however est suivi d’une virgule. | Therefore ~ However ~ For instance
    Demand increased in May, ___ supply fell. (contrast) | whereas | Whereas met les deux tendances en parallèle. | because ~ unless ~ whereas
    Choose the stronger concession about a fact. | Even though it rained, they played. | Even though renforce la concession tout en présentant la pluie comme réelle. | Even though it rained, they played. ~ Even if it rains, they will play. ~ Unless it rains, they will play.
    Which punctuation is standard? | The plan was risky. Nevertheless, we tried it. | Le point sépare les phrases et la virgule détache nevertheless. | The plan was risky, nevertheless, we tried it. ~ The plan was risky. Nevertheless, we tried it. ~ The plan was risky nevertheless we tried it.
    ___ the price goes up, I will renew. (I will renew either way.) | Even if | Even if présente une hypothèse sans effet sur la décision. | Whereas ~ Although ~ Even if`,
    `___ the task looked simple, it took an hour. (use although) | Although | Although peut être placé en tête d’une concession.
    Buses are cheap. On the other ___, they can be slow. | hand | On the other hand introduit l’autre aspect de la situation.
    The north became wetter. In ___, the south stayed dry. | contrast | In contrast met en regard deux régions.
    The app uses less memory, ___ the browser now uses more. (use while) | while | While exprime ici une opposition et non une simultanéité narrative.
    The site was hard to reach. ___, many people attended. (use nevertheless) | Nevertheless | Nevertheless donne un résultat qui va à l’encontre de l’obstacle décrit.`,
    `Correct: Although she was late, but she called ahead. | Although she was late, she called ahead. | Although suffit pour relier les deux propositions.
    Correct the punctuation using two sentences: It costs more, however it lasts longer. | It costs more. However, it lasts longer. | Le point sépare les deux propositions autonomes et la virgule suit however.
    Join with whereas: Sales rose in May. Sales fell in June. | Sales rose in May, whereas they fell in June. | Whereas relie directement les deux tendances. | Sales rose in May, whereas sales fell in June.
    Use even if: The park will open whether or not it rains. | Even if it rains, the park will open. | L’ouverture est maintenue dans l’hypothèse de pluie. | The park will open even if it rains.
    Use although: Despite the high cost, they accepted. | Although the cost was high, they accepted. | Although demande ici une proposition avec sujet et verbe.`],
  }),
  lesson('connectors', {
    id: 'connectors-reasons-evidence', title: 'Addition, cause, résultat, exemple, comparaison et conclusion', level: 'B2',
    objective: 'Organiser un argument, un exemple et sa conclusion dans un paragraphe IELTS.',
    explanation: 'Because et since introduisent une proposition de cause. Because of prend un groupe nominal. So introduit un résultat dans un registre courant. Therefore, consequently et as a result relient une conséquence à ce qui précède. Moreover et furthermore ajoutent un argument, for instance donne un exemple, similarly rapproche deux faits et in conclusion marque une synthèse. Pour décrire des étapes, commence par first, puis utilise next, then et finally selon l’ordre réel.',
    formulas: ['Cause : because/since [s:sujet] [v:verbe] · because of [c:nom]', 'Conséquence : [c:cause], so [c:résultat] · [c:cause]. Therefore/Consequently/As a result, [c:résultat].', 'Addition, exemple, comparaison : Moreover/Furthermore/For instance/Similarly, [c:phrase].', 'Chronologie ou synthèse : First/Next/Finally/In conclusion, [c:phrase].'],
    examples: `We postponed the trial because the equipment arrived late. | Nous avons reporté l’essai parce que le matériel est arrivé en retard. | Because introduit la proposition de cause.
    The road flooded. As a result, two buses had to take a longer route. | La route a été inondée. Par conséquent, deux bus ont dû prendre un itinéraire plus long. | As a result rattache la conséquence à la phrase précédente.
    The design costs less. Moreover, it uses fewer materials. | La conception coûte moins cher. De plus, elle utilise moins de matériaux. | Moreover ajoute un second argument dans un registre écrit.
    Several towns are restricting car access. For instance, Ghent limits through traffic. | Plusieurs villes limitent l’accès automobile. Par exemple, Gand restreint le trafic de transit. | For instance passe du groupe général à un cas précis.
    First, the water is filtered. Finally, it is stored. | D’abord, l’eau est filtrée. Enfin, elle est stockée. | Les connecteurs indiquent les étapes successives.`,
    important: ['Because et so présentent la même relation de deux points de vue. Utilise un seul de ces connecteurs pour relier les deux propositions dans ce modèle.', 'In conclusion synthétise une argumentation. Pour l’overview d’une description IELTS Task 1, Overall est généralement plus naturel.'],
    exception: 'Since peut indiquer une cause ou un point de départ. Si les deux lectures sont possibles, because rend la cause explicite. On peut aussi placer certains adverbes de liaison à l’intérieur de la phrase.',
    error: ['Because the figures were incomplete, so we delayed publication.', 'Because the figures were incomplete, we delayed publication.', 'Because introduit déjà la cause qui explique le report.'],
    hint: 'Dessine mentalement une flèche cause → résultat. Place because du côté cause et therefore du côté résultat.', source: ['toolkit', 'cambridge-grammar'],
    exercises: [`The report was delayed ___ the missing records. | because of | Le connecteur précède un groupe nominal. | because ~ because of ~ therefore
    The test revealed a fault. ___, the team paused the trial. | Consequently | La pause est la conséquence du défaut. | Moreover ~ For instance ~ Consequently
    Which connector adds a supporting argument? | Furthermore | Furthermore ajoute un élément dans le même sens. | Furthermore ~ In contrast ~ As a result
    The text mentions several low-cost changes. ___, rooms can share equipment. | For instance | La deuxième phrase illustre la catégorie générale. | In conclusion ~ For instance ~ Therefore
    The northern site lost power. ___, the southern site suffered an outage. (similarity) | Similarly | Similarly rapproche deux faits analogues. | Nevertheless ~ Because of ~ Similarly`,
    `The numbers were inconsistent. ___, the researchers repeated the test. (use therefore) | Therefore | Therefore introduit la conséquence dans une nouvelle phrase.
    The bus was late ___ traffic was heavy. (use because) | because | Because introduit la cause sous forme de proposition.
    ___, add the sugar. Then add the milk. (first step) | First | First situe la première étape. | Firstly
    The new service is popular. __ higher satisfaction, it has reduced waiting times. (use in addition to) | In addition to | In addition to prend le groupe nominal higher satisfaction.
    In ___, both investment and training are needed. | conclusion | In conclusion introduit la synthèse finale.`,
    `Correct: Because it snowed, so the road closed. | Because it snowed, the road closed. | Garde une seule conjonction pour la relation causale. | It snowed, so the road closed.
    Use because of: The race was cancelled because there was fog. | The race was cancelled because of the fog. | Because of introduit le nom fog. | The race was cancelled because of fog.
    Use As a result in a separate sentence: The printer broke, so we missed the deadline. | The printer broke. As a result, we missed the deadline. | Un point sépare les deux phrases et une virgule détache le marqueur.
    Start with Furthermore: The service also reduces costs. | Furthermore, the service reduces costs. | Furthermore signale l’addition, donc also n’est plus nécessaire.
    Correct the sequence: First, serve the tea. Finally, boil the water. | First, boil the water. Finally, serve the tea. | First et finally suivent l’ordre réel des étapes.`],
  }),
];

export const advanced = [
  ...conditionals,
  ...patterns,
  ...articles,
  ...quantities,
  ...adjectives,
  ...prepositions,
  ...modals,
  ...structures,
  ...connectors,
];
