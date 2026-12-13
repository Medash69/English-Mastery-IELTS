function rows(block) {
  return block.trim().split('\n').map((line) => line.trim().split('|').map((field) => field.trim()));
}

function lesson(details, models, multipleChoice, completion, transfer) {
  return {
    ...details,
    examples: rows(models),
    exercises: [
      rows(multipleChoice).map(([prompt, correct, why, ...distractors], index) => {
        const choices = [...distractors];
        choices.splice(index % (choices.length + 1), 0, correct);
        return [prompt, correct, why, choices];
      }),
      ...[completion, transfer].map((block) => rows(block).map(([prompt, correct, why, ...aliases]) =>
        [prompt, correct, why, aliases])),
    ],
  };
}

export const foundations = [
  lesson({
    id: 'sentence-order', module: 'basics', title: 'Sujet, verbe et complément', level: 'B1',
    objective: 'Construire une phrase anglaise dans le bon ordre et placer les adjectifs.',
    explanation: 'Dans une phrase affirmative ordinaire, identifie qui fait l’action, puis ce que cette personne fait, puis l’objet éventuel. Cet ordre reste stable dans un message, à l’oral et dans une réponse IELTS. Avec be, le mot après le verbe décrit le sujet. Quand l’adjectif accompagne un nom, il se place généralement avant ce nom et reste invariable. Le lieu précède souvent le temps en fin de phrase.',
    formulas: ['[s:Sujet] [v:verbe] [c:objet] [t:lieu + temps]', '[s:Sujet] [a:be] [c:adjectif]', '[c:déterminant + adjectif + nom]'],
    important: ['Exprime normalement le sujet, même avec it pour la météo.', 'Dans the new offices, offices porte le pluriel et new garde sa forme.', 'Dans les temps, V1 désigne la base, V2 le prétérit et V3 le participe passé.'],
    exception: 'À l’impératif, le sujet you est normalement sous-entendu. Un repère de temps peut aussi ouvrir une phrase pour poser le contexte.',
    error: ['Buys Nina bread every morning.', 'Nina buys bread every morning.', 'Dans cette affirmative, Nina précède le verbe buys.'],
    hint: 'Demande-toi qui fait quoi, puis ajoute où et quand.',
    source: ['toolkit'],
  }, `
    It rains a lot here in October.|Il pleut beaucoup ici en octobre.|It donne un sujet à la phrase météo.
    Nina buys bread at the market on Saturdays.|Nina achète du pain au marché le samedi.|Sujet, verbe et objet précèdent les repères de lieu et de temps.
    The windows are clean.|Les fenêtres sont propres.|Après be, clean décrit le sujet.
    We booked two quiet rooms.|Nous avons réservé deux chambres calmes.|Quiet est placé avant rooms et reste invariable.
    On Fridays, Karim plays basketball.|Le vendredi, Karim joue au basket.|Le repère temporel est détaché en début de phrase.
  `, `
    Quel ordre convient ?|Ada teaches science.|Teaches vient après le sujet Ada.|Teaches Ada science.|Ada science teaches.
    Quel groupe veut dire « trois vieux ponts » ?|three old bridges|Old précède le nom et reste invariable.|three olds bridges|three bridges old
    Complète « ___ is cold today. »|It|Une expression météo emploie it comme sujet.|There|These
    Quelle suite est naturelle après « I left my keys » ?|at home this morning|Le lieu précède naturellement le temps ici.|at this morning home|home at this morning
    Quelle phrase décrit le café ?|The coffee is hot.|Hot décrit le sujet après is.|The coffee hot is.|Coffee the is hot.
  `, `
    Écris le sujet manquant pour la météo « ___ is sunny. »|It|It remplit la position du sujet.
    Complète avec la forme de green « two ___ notebooks ».|green|Un adjectif ne s’accorde pas en nombre.
    Place slowly après l’objet « Mia reads the instructions ___. »|slowly|Slowly décrit la manière de lire.
    Reconstitue « edits / Paul / videos ».|Paul edits videos.|Paul fait l’action et videos est l’objet.
    Complète « Their plan ___ simple. » avec be.|is|Plan est singulier et simple décrit le plan.
  `, `
    Traduis « Le bus est plein. »|The bus is full.|Full est attribut du sujet après be.
    Corrige « We bought a coat warm. »|We bought a warm coat.|Warm précède le nom coat.
    Remets en ordre « after lunch / tea / I / drink ».|I drink tea after lunch.|Le repère temporel suit l’objet en fin de phrase.|After lunch, I drink tea.
    Traduis « Nous avons besoin de deux grandes boîtes. »|We need two big boxes.|Big garde sa forme au pluriel.|We need two large boxes.
    Traduis « Il fait froid dehors. »|It is cold outside.|La météo emploie it et be.|It's cold outside.
  `),
  lesson({
    id: 'pronunciation-basics', module: 'basics', title: 'Prononciation, sons et accent tonique', level: 'B1',
    objective: 'Prononcer des contrastes utiles pour être compris à l’oral et les reconnaître à l’écoute.',
    explanation: 'En anglais, une syllabe du mot ressort souvent par sa durée, son intensité et sa hauteur. Le signe ˈ dans un dictionnaire précède la syllabe qui porte l’accent principal. Pour travailler les sons difficiles, écoute deux mots qui ne diffèrent que par un son, comme ship et sheep, puis répète-les dans une courte phrase. Deux voyelles proches peuvent différer à la fois par leur timbre et leur durée.',
    formulas: ['[c:ˈ avant la syllabe accentuée] → /əˈbaʊt/', '[c:/ɪ/ ship ↔ /iː/ sheep]', '[c:/θ/ thin ↔ /ð/ then]'],
    important: ['Démarre hotel et help avec un léger souffle /h/. Le h de hour et honest est muet.', 'Pour /θ/ de think, laisse passer l’air autour du bout de la langue près des dents. Ajoute une vibration pour /ð/ de this.', 'En parlant, accentue l’information que tu veux faire ressortir. Écoute la phrase entière puis répète-la au même rythme.'],
    exception: 'La prononciation varie selon les régions et les locuteurs. Certains mots, comme record, changent aussi d’accent selon leur rôle grammatical.',
    error: ['The sheep leaves at six.', 'The ship leaves at six.', 'Pour un bateau, emploie ship avec /ɪ/. Sheep avec /iː/ désigne un mouton.'],
    hint: 'Écoute avant de lire. Prononce deux mots proches, puis réécoute le passage pour vérifier le contraste.',
    source: ['bc-pronunciation'],
  }, `
    The ship carried sheep.|Le navire transportait des moutons.|Ship a /ɪ/ et sheep a /iː/. Les deux mots ont chacun une syllabe.
    I think this is mine.|Je pense que c’est à moi.|Le th de think est sourd /θ/. Celui de this est sonore /ð/.
    The hotel is an hour away.|L’hôtel est à une heure d’ici.|Hotel commence par /h/ et hour par un son voyelle.
    We record every call.|Nous enregistrons chaque appel.|Le verbe record porte généralement l’accent principal sur la seconde syllabe.
    She broke the record.|Elle a battu le record.|Le nom record porte généralement l’accent principal sur la première syllabe.
  `, `
    Quel mot commence par /h/ ?|help|Le h de help se prononce.|hour|honest
    Quel mot contient /iː/ ?|leave|Leave contient /iː/. Live au sens de vivre contient /ɪ/.|live|list
    Dans quel mot « th » se prononce-t-il /θ/ ?|think|Think commence par la consonne sourde /θ/.|this|they
    Dans /əˈbaʊt/, quelle syllabe est accentuée ?|la seconde|Le signe ˈ précède /baʊt/.|la première|aucune des deux
    Quel groupe convient devant « hour » ?|an hour|Hour commence par un son voyelle, malgré le h écrit.|a hour|a hours
  `, `
    Écris /h/ ou « muet » pour le h de « house ».|/h/|House commence par un souffle audible.|h
    « Those » commence par /θ/ ou /ð/ ?|/ð/|Those commence par le th sonore, comme this.|ð
    Écris le mot qui signifie « siège » parmi « sit » et « seat ».|seat|Seat contient /iː/ et signifie un siège.
    Quelle voyelle contient « fill », /ɪ/ ou /iː/ ?|/ɪ/|Fill contient /ɪ/ alors que feel contient /iː/.|ɪ
    Dans /bəˈnɑːnə/, donne le numéro de la syllabe accentuée.|2|Le signe ˈ précède /nɑː/, la deuxième syllabe.|deux|la deuxième|deuxième|la seconde|seconde
  `, `
    Corrige « Let’s take the sheep to the island. » pour parler du bateau.|Let's take the ship to the island.|Ship avec /ɪ/ désigne le bateau. Sheep désigne un mouton.
    Corrige « I waited a hour. »|I waited an hour.|Hour commence par un son voyelle et prend an.
    Corrige « Please live the door open. » pour « laisser la porte ouverte ».|Please leave the door open.|Leave signifie laisser et se prononce avec /iː/.
    Dans « I need a warm coat », quel mot mettre en relief pour préciser le type de manteau ?|warm|L’accent sur warm indique que la chaleur est l’information importante.
    Indique la syllabe accentuée en majuscules dans le verbe « record », sous la forme « syllabe-syllabe ».|re-CORD|Le verbe record place l’accent principal sur la seconde syllabe.|2|deuxième|la deuxième
  `),
  lesson({
    id: 'pronoun-forms', module: 'basics', title: 'Pronoms sujets, objets et possessifs', level: 'B1',
    objective: 'Choisir entre I, me, my et mine selon la fonction.',
    explanation: 'Repère ce que remplace le pronom. Le pronom sujet fait l’action. Le pronom objet vient après un verbe ou une préposition. Le déterminant possessif accompagne un nom et le pronom possessif remplace tout le groupe, ce qui évite la répétition dans un dialogue. Le possessif dépend du possesseur, quelle que soit la chose possédée.',
    formulas: ['[s:I / you / he / she / it / we / they] [v:verbe]', '[v:verbe / préposition] [c:me / you / him / her / it / us / them]', '[c:my / your / his / her / its / our / their + nom]', '[c:mine / yours / his / hers / ours / theirs]'],
    important: ['Her peut être objet ou déterminant possessif. His peut aussi remplacer le nom.', 'I s’écrit toujours avec une majuscule.', 'Its marque la possession. It’s se développe en it is ou it has.'],
    exception: 'They, them et their peuvent désigner une seule personne dont le genre est inconnu ou une personne qui utilise ces pronoms. La conjugaison reste they are.',
    error: ['This is mine coat.', 'This is my coat.', 'Coat suit directement le possessif. Il faut le déterminant my.'],
    hint: 'Regarde le mot suivant. Un nom suit my. Mine remplace my + nom.',
    source: ['toolkit', 'cambridge-grammar'],
  }, `
    Leo called us after work.|Leo nous a appelés après le travail.|Us reçoit l’action de called.
    Did you sit next to her?|T’es-tu assis à côté d’elle ?|Her suit la préposition to.
    We left our bags at reception.|Nous avons laissé nos sacs à la réception.|Our accompagne bags.
    Is the blue helmet yours?|Le casque bleu est-il à toi ?|Yours remplace your helmet.
    The cat is licking its paw.|Le chat se lèche la patte.|Its indique que la patte appartient au chat.
  `, `
    « I can help ___. » Pour « lui » en parlant de Marc.|him|Après help, il faut le pronom objet.|he|his
    « ___ screen is cracked. » Écran du téléphone.|Its|Its marque la possession.|It's|It
    « That seat is ___. » Pour « le leur ».|theirs|Theirs remplace their seat.|their|them
    « ___ train is late. » Pour « notre train ».|Our|Our accompagne le nom train.|Us|Ours
    « Please send the link to ___. » Pour « moi ».|me|To est suivi du pronom objet.|I|mine
  `, `
    Complète « Jules and I left early. ___ took the bus. »|We|We remplace le groupe sujet Jules and I.
    Complète « Ask Lena. ___ knows the route. »|She|She fait l’action de knows.
    Complète « Invite Tom and Kate. Tell ___ about dinner. »|them|Them est l’objet pluriel de tell.
    Complète « She forgot ___ wallet. »|her|Her désigne le possesseur et modifie wallet.
    Complète « Is that your bike? Yes, it’s ___. »|mine|Mine remplace my bike.
  `, `
    Corrige « Me work in a bakery. »|I work in a bakery.|I occupe la place du sujet.
    Traduis « Il nous voit. »|He sees us.|He est le sujet et us l’objet.
    Remplace seulement « your bag » par un pronom dans « My bag is beside your bag. »|My bag is beside yours.|Yours remplace your bag après beside.
    Traduis « C’est sa veste » en parlant de Nadia.|It is her jacket.|Her correspond à Nadia et accompagne jacket.|It's her jacket.|This is her jacket.|That's her jacket.
    Corrige « That is hers bicycle. »|That is her bicycle.|Bicycle reste présent, donc her convient.|That's her bicycle.
  `),
  lesson({
    id: 'be-have-do', module: 'basics', title: 'BE, HAVE et DO', level: 'B1',
    objective: 'Reconnaître un verbe principal et choisir son auxiliaire.',
    explanation: 'Be décrit une identité, une qualité ou une situation. Have indique souvent la possession et do une activité. Ces verbes servent aussi à construire d’autres formes. Be introduit notamment une action en -ing, have un participe passé dans les temps perfect, et do porte la question ou la négation d’un verbe ordinaire au présent ou au passé simple. Dans une question, l’auxiliaire déjà présent passe devant le sujet.',
    formulas: ['[s:I / he / they] [v:am / is / are] [c:at home]', '[s:Sujet] [a:am/is/are] [v:V-ing]', '[s:Sujet] [a:have/has] [v:V3]', '[a:Do/Does/Did] [s:sujet] [v:V1] ?'],
    important: ['Au passé, be prend was ou were, have prend had et do prend did.', 'Avec be comme verbe principal, pose la question par inversion directe.', 'En anglais, l’âge, la faim et le froid s’expriment souvent avec be.'],
    exception: 'Have got exprime aussi la possession, surtout en anglais britannique. En question on dit Have you got a pen? À partir de have seul, on dit Do you have a pen?',
    error: ['Do you are tired?', 'Are you tired?', 'Be s’inverse directement avec you.'],
    hint: 'Repère le premier verbe conjugué. Avec be, un perfect ou un modal, tu as déjà le mot à déplacer.',
    source: ['toolkit', 'tenses-pdf'],
  }, `
    I am hungry after training.|J’ai faim après l’entraînement.|Hungry est un adjectif après be.
    Do you have a spare charger?|As-tu un chargeur de rechange ?|Have exprime la possession et do construit la question.
    Has Amir found his charger?|Amir a-t-il retrouvé son chargeur ?|Has est déjà l’auxiliaire du participe found.
    They were waiting outside.|Ils attendaient dehors.|Were accompagne waiting au passé continu.
    Did Jo do the dishes?|Jo a-t-elle fait la vaisselle ?|Did marque la question passée et do reste en V1.
  `, `
    « How old ___ your nephew? »|is|L’âge s’exprime avec be.|has|does
    « ___ you finished the form? »|Have|Finished est ici un participe du perfect.|Are|Do
    « ___ she have a bike? »|Does|Have est le verbe de possession et does traduit la 3e personne.|Is|Has
    « They ___ arriving now. »|are|Are accompagne le pluriel et V-ing.|have|do
    « ___ he do the washing yesterday? »|Did|Yesterday situe au passé et do reste en V1.|Was|Does
  `, `
    « I ___ 23 years old. »|am|Am est la forme de be avec I au présent.
    « Lea ___ a new laptop. » Utilise have au présent.|has|Lea est à la troisième personne du singulier.
    « ___ they at the meeting yesterday? »|Were|Be au passé s’inverse avec they.
    « I ___ not agree with this rule. » Au présent.|do|Agree est un verbe ordinaire et do porte la négation.
    « ___ you have time yesterday? »|Did|Did porte le passé de la question.
  `, `
    Traduis « J’ai froid. »|I am cold.|Le français avoir devient be ici.|I'm cold.
    Mets à la forme interrogative « The door is open. »|Is the door open?|Is passe devant the door.
    Mets à la forme négative « He has a ticket. » avec do.|He doesn't have a ticket.|Does porte la 3e personne et have redevient V1.|He does not have a ticket.
    Corrige « I am agree with Lina. »|I agree with Lina.|Agree fonctionne comme verbe à lui seul.
    Mets à la forme interrogative « She has booked a table. »|Has she booked a table?|Has est déjà auxiliaire du perfect.
  `),
  lesson({
    id: 'there-demonstratives', module: 'basics', title: 'There is, there are et les démonstratifs', level: 'B1',
    objective: 'Présenter ce qui existe et désigner ce dont on parle.',
    explanation: 'There is et there are introduisent un élément nouveau dans une description, par exemple dans une annonce ou quand on indique un lieu. Choisis is pour un singulier ou un indénombrable et are pour un pluriel. This et these désignent généralement ce qui est proche, that et those ce qui est plus éloigné. Les démonstratifs peuvent aussi reprendre ce qui vient d’être mentionné.',
    formulas: ['[s:There] [a:is] [c:singulier ou indénombrable]', '[s:There] [a:are] [c:pluriel]', '[a:Is/Are] [s:there] [c:élément] ?', '[c:this/that + singulier ou these/those + pluriel]'],
    important: ['Is there …? et Are there …? posent une question d’existence.', 'There was et there were expriment la même idée au passé.', 'Les démonstratifs peuvent aussi fonctionner seuls, par exemple Those are mine.'],
    exception: 'On entend souvent there’s avant un pluriel dans la conversation. Pour un texte IELTS, garde there are avec un pluriel.',
    error: ['There are a café near us.', 'There is a café near us.', 'A café est singulier.'],
    hint: 'Pour désigner, garde en tête this/these près et that/those loin. Vérifie ensuite le nombre.',
    source: ['toolkit', 'bc-grammar'],
  }, `
    There is enough water in the bottle.|Il y a assez d’eau dans la bouteille.|Water est indénombrable et prend is.
    Are there any lifts in this building?|Y a-t-il des ascenseurs dans ce bâtiment ?|Lifts est pluriel et this désigne le bâtiment proche.
    There were two empty seats.|Il y avait deux places libres.|Were correspond au pluriel passé.
    These are my notes.|Voici mes notes.|These désigne plusieurs objets proches.
    Can you see those lights across the river?|Vois-tu ces lumières de l’autre côté de la rivière ?|Those désigne des éléments éloignés et pluriels.
  `, `
    « There ___ three exits. »|are|Three exits est pluriel.|is|has
    « ___ there any milk? »|Is|Milk est indénombrable et is s’inverse.|Are|Does
    Montre les dossiers entre tes mains « ___ files are ready. »|These|Les dossiers sont proches et pluriels.|This|Those
    Montre une tour au loin « ___ tower is old. »|That|That désigne cette tour singulière et distante.|Those|These
    « There ___ no buses last night. »|were|Buses est pluriel et last night situe au passé.|was|are
  `, `
    « There ___ a pharmacy beside the bank. »|is|A pharmacy est singulier.
    Précise l’endroit où tu te trouves « ___ room is warm. »|This|This est singulier et renvoie à la pièce où tu es.
    « ___ there any spare chairs? » au présent.|Are|Chairs est pluriel.
    « There ___ a long queue yesterday. »|was|A long queue est singulier au passé.
    « Can you read ___ signs over there? »|those|Over there indique la distance et signs est pluriel.
  `, `
    Corrige « There is two bedrooms. »|There are two bedrooms.|Two bedrooms prend are.
    Traduis « Y a-t-il un distributeur ici ? »|Is there an ATM here?|Is s’inverse dans cette question d’existence.|Is there a cash machine here?
    Traduis « Il n’y a pas de chaises. »|There aren't any chairs.|Le pluriel demande are et la négation prend any.|There are no chairs.|There are not any chairs.
    Corrige « Look at that cars over there. »|Look at those cars over there.|Those désigne plusieurs voitures éloignées.
    Mets au passé « There is a problem. »|There was a problem.|Was est la forme passée correspondant à is.
  `),
  lesson({
    id: 'imperatives', module: 'basics', title: 'L’impératif et les consignes', level: 'B1',
    objective: 'Donner une consigne, interdire ou proposer une action commune.',
    explanation: 'Utilise la base verbale sans sujet exprimé pour une consigne, une direction ou une recette. Don’t introduit une interdiction, même devant be. Please adoucit une instruction. Let’s propose une action qui inclut la personne qui parle. Pour une demande plus indirecte dans un échange formel, une question avec could you est naturelle.',
    formulas: ['[v:V1] [c:complément]', '[a:Do] [n:not] [v:V1] [c:complément]', '[a:Let’s] [v:V1] [c:complément]', '[a:Let’s] [n:not] [v:V1]'],
    important: ['Le sujet you est normalement implicite.', 'L’impératif négatif se forme avec do not ou don’t + V1.', 'Let’s inclut la personne qui parle.'],
    exception: 'On peut exprimer you pour opposer deux personnes ou deux tâches, comme dans You stay here. I’ll call for help.',
    error: ['Don’t to open the window.', 'Don’t open the window.', 'Après don’t, emploie la base open.'],
    hint: 'Commence par l’action pour une consigne et par don’t pour une interdiction.',
    source: ['toolkit', 'cambridge-grammar'],
  }, `
    Turn right after the bridge.|Tourne à droite après le pont.|Une direction commence par la base turn.
    Please sign on the last page.|Signez sur la dernière page, s’il vous plaît.|Please adoucit la consigne.
    Don’t be late.|Ne sois pas en retard.|Le négatif prend don’t même avec be.
    Let’s check the map.|Regardons le plan.|Le locuteur participe à l’action.
    Let’s not park here.|Ne nous garons pas ici.|Not se place entre let’s et park.
  `, `
    Choisis la consigne correcte.|Hold the rail.|Hold est une base verbale sans to.|To hold the rail.|Holds the rail.
    Interdis de nourrir les oiseaux.|Don't feed the birds.|Don't précède la base feed.|Not feed the birds.|Don't feeds the birds.
    Propose de faire une pause ensemble.|Let's take a break.|Let's introduit une suggestion collective.|Take we a break.|Let's to take a break.
    Choisis l’interdiction correcte.|Don't be noisy.|Don’t se combine avec la base be.|Aren't noisy.|Don't are noisy.
    Ajoute une marque de politesse à « Wait here. »|Please wait here.|Please peut commencer la consigne.|Would wait here.|Please to wait here.
  `, `
    « ___ the form in black ink. » (complete)|Complete|Complete commence la consigne.
    « Don't ___ the red button. » (press)|press|La base suit don't.
    « Let's ___ at the entrance. » (meet)|meet|Let’s est suivi de la base verbale.
    « Let's ___ rush. We have time. »|not|Not rend la proposition négative.
    « ___ careful on the stairs. » (be)|Be|L’impératif de be est be.
  `, `
    Traduis « Lisez le panneau. »|Read the sign.|Read se place au début de la consigne.
    Mets à l’impératif négatif « Touch the cable. »|Don't touch the cable.|Don't se place avant touch.|Do not touch the cable.
    Propose « Commandons une soupe. » avec let’s.|Let's order some soup.|Let's introduit une action collective.|Let's order soup.|Let's order a soup.
    Corrige « Please to take a seat. »|Please take a seat.|La base take suit please.
    Traduis « Ne prenons pas de taxi. » avec let’s.|Let's not take a taxi.|Negation de let’s avec not + V1.
  `),
  lesson({
    id: 'noun-plurals', module: 'basics', title: 'Pluriels réguliers et irréguliers', level: 'B1',
    objective: 'Former le pluriel et accorder le verbe avec le nom.',
    explanation: 'Ajoute généralement -s pour compter plusieurs objets. Applique les changements orthographiques après certaines finales et apprends les pluriels irréguliers fréquents. Vérifie ensuite le verbe et le déterminant. Cette vérification sert dans un récit, une description et les données IELTS. Les noms indénombrables comme information se comptent par unités ou par mesures.',
    formulas: ['[c:nom régulier + -s/-es]', '[c:consonne + y → -ies]', '[c:nom pluriel] [a:are/were] [c:description]', '[c:a piece of + nom indénombrable]'],
    important: ['Box → boxes, dish → dishes, watch → watches.', 'City → cities, mais key → keys car e est une voyelle.', 'Child → children, person → people dans l’usage courant, foot → feet.'],
    exception: 'Sheep reste sheep au pluriel. Certaines finales -f deviennent -ves, comme leaf → leaves, alors que roof donne roofs.',
    error: ['The childrens are outside.', 'The children are outside.', 'Children est déjà la forme plurielle de child.'],
    hint: 'Vérifie le nom puis son verbe. Un mot sans -s comme children peut être pluriel.',
    source: ['toolkit', 'cambridge-grammar'],
  }, `
    We visited three coastal cities.|Nous avons visité trois villes côtières.|Consonne + y devient -ies.
    The shelves are full of toys.|Les étagères sont pleines de jouets.|Shelf devient shelves. Toy prend simplement -s.
    Two children are waiting at the gate.|Deux enfants attendent au portail.|Children est irrégulier et s’accorde avec are.
    Five sheep crossed the road.|Cinq moutons ont traversé la route.|Sheep garde la même forme.
    She gave me a useful piece of advice.|Elle m’a donné un conseil utile.|Piece permet de compter une unité d’advice.
  `, `
    Pluriel de « brush ».|brushes|Après -sh, on ajoute -es.|brushs|brushies
    « Two ___ are in the garden. » (woman)|women|Woman change sa voyelle au pluriel.|womans|womens
    Pluriel de « tray ».|trays|Une voyelle précède le y.|traies|trayes
    « The news ___ encouraging. »|is|News est indénombrable et prend un verbe singulier.|are|were
    « We need two ___ of equipment. »|pieces|On compte pieces, qui précède equipment.|equipments|piece
  `, `
    « several ___ » (country)|countries|Consonne + y devient -ies.
    « two ___ » (tooth)|teeth|Le pluriel est irrégulier.
    « three ___ » (bus)|buses|Un pluriel en -es est attendu après -s.|busses
    « three ___ » (day)|days|Après voyelle + y, ajoute -s.
    « many ___ » (person) dans un contexte courant.|people|People est le pluriel courant de person.
  `, `
    Corrige « The childs are at school. »|The children are at school.|Children est la forme irrégulière.
    Traduis « Deux boîtes sont vides. »|Two boxes are empty.|Box prend -es et son verbe est pluriel.
    Corrige « I need an information. »|I need some information.|Information est indénombrable.|I need a piece of information.
    Mets au pluriel « This shelf is new. »|These shelves are new.|This, shelf et is prennent leurs formes plurielles.
    Traduis « J’ai trois clés. »|I have three keys.|Key prend seulement -s.
  `),
  lesson({
    id: 'yes-no-questions', module: 'questions', title: 'Questions fermées et réponses courtes', level: 'B1',
    objective: 'Poser une question qui appelle oui ou non.',
    explanation: 'À l’oral, dans un formulaire ou dans une conversation, une question fermée commence généralement par un auxiliaire suivi du sujet. Déplace be, le modal ou le premier auxiliaire déjà présent. Au présent et au passé simple d’un verbe ordinaire, ajoute do, does ou did, puis ramène le verbe principal à sa base. Dans une réponse courte, reprends l’auxiliaire avec le pronom correspondant.',
    formulas: ['[a:Do/Does/Did] [s:sujet] [v:V1] ?', '[a:Be] [s:sujet] [c:complément] ?', '[a:modal / auxiliaire perfect] [s:sujet] [v:suite du groupe verbal] ?', 'Yes / No, [s:pronom] [a:auxiliaire] [n:(not)].'],
    important: ['Does et did portent la conjugaison. Le verbe principal reste en V1.', 'Reprends can dans Yes, I can et have dans No, I haven’t.', 'Dans une réponse affirmative courte, utilise la forme pleine, comme Yes, she is.'],
    exception: 'À l’oral, une phrase déclarative avec intonation montante peut demander une confirmation. Pour la forme interrogative standard, inverse l’auxiliaire.',
    error: ['Did you saw the sign?', 'Did you see the sign?', 'Did porte déjà le passé. See est la base verbale.'],
    hint: 'Cache le sujet puis cherche le mot qui peut passer devant lui.',
    source: ['toolkit', 'unit-1'],
  }, `
    Does Marta work on Mondays?|Marta travaille-t-elle le lundi ?|Does marque le singulier et work reste en V1.
    Were you at the concert?|Étais-tu au concert ?|Were s’inverse directement avec you.
    Can she drive a van?|Sait-elle conduire une camionnette ?|Can passe devant she.
    Have they paid the deposit?|Ont-ils payé l’acompte ?|Have est l’auxiliaire du participe paid.
    Yes, they have.|Oui.|La réponse reprend have sans répéter paid.
  `, `
    Complète « ___ he rent this flat last year? »|Did|Last year situe l’événement au passé.|Does|Has
    Complète « ___ she tired after the trip? »|Is|Tired est un adjectif associé à be.|Does|Has
    Quel début forme la question sur une habitude ?|Does Ravi take|Does porte la 3e personne et take garde sa base.|Does Ravi takes|Do Ravi take
    Réponds positivement à « Are they ready? »|Yes, they are.|La réponse courte reprend are en entier.|Yes, they do.|Yes, they're.
    « ___ you ever tried surfing? »|Have|Have introduit tried, participe du perfect.|Do|Are
  `, `
    « ___ the dogs asleep? » au présent.|Are|Are s’inverse avec le sujet pluriel.
    « Does Luis ___ coffee? » (drink)|drink|Après does, il faut V1.
    « ___ they meet yesterday? »|Did|Did marque le passé.
    « ___ Salma send the file tomorrow? » avec will.|Will|Le modal passe en tête.
    Réponds avec une forme courte négative à « Do you cycle to work? »|No, I don't.|La réponse reprend do à la forme négative.|No, I do not.
  `, `
    Interroge « Eva speaks Portuguese. »|Does Eva speak Portuguese?|Does prend l’accord et speak reste en V1.
    Interroge « They landed at noon. »|Did they land at noon?|Le passé est porté par did.
    Corrige « Do we can sit here? »|Can we sit here?|Can s’inverse directement avec we.
    Réponds positivement et brièvement à « Has Peter arrived? »|Yes, he has.|He reprend Peter et has est l’auxiliaire.
    Interroge « They were at home. »|Were they at home?|Were est déjà le verbe conjugué.
  `),
  lesson({
    id: 'wh-questions', module: 'questions', title: 'Questions ouvertes et questions sujet', level: 'B1',
    objective: 'Choisir le mot interrogatif et repérer si l’on questionne le sujet.',
    explanation: 'Une question ouverte cherche une information. Choisis who pour une personne, where pour le lieu, why pour la cause, when pour la date, which pour un choix limité, whose pour le possesseur et how pour la manière. Pour questionner un complément, place le mot interrogatif devant l’ordre auxiliaire, sujet, verbe. Quand who ou what remplace le sujet, il prend directement sa place, comme dans Who called?',
    formulas: ['[c:Wh- / How] [a:auxiliaire] [s:sujet] [v:verbe] ?', '[s:Who/What] [v:verbe conjugué] [c:complément] ?', '[c:How many + nom pluriel] [a:do/does/did] [s:sujet] [v:V1] ?'],
    important: ['How often demande la fréquence, how long la durée et what time l’heure.', 'How many accompagne un pluriel comptable. How much convient à un prix ou à un indénombrable.', 'Dans l’usage courant, une préposition reste souvent à la fin, comme Who did you speak to?'],
    exception: 'Dans une question sujet négative, un verbe ordinaire a besoin de do, comme dans Who doesn’t have a key?',
    error: ['Where you live?', 'Where do you live?', 'Where demande le lieu. Do doit précéder le sujet dans une question directe.'],
    hint: 'Prépare une réponse. Si cette réponse remplace le sujet, garde l’ordre déclaratif.',
    source: ['toolkit', 'unit-1'],
  }, `
    Which platform does the train leave from?|De quel quai le train part-il ?|Which demande un choix et from reste en fin de question.
    Who opened the door?|Qui a ouvert la porte ?|Who est le sujet de opened.
    Who did you invite?|Qui as-tu invité ?|Who est l’objet. You reste le sujet et did introduit la question.
    How much rice do you need?|De combien de riz as-tu besoin ?|Rice est indénombrable.
    Whose gloves are these?|À qui sont ces gants ?|Whose demande le possesseur.
  `, `
    La réponse est « Once a month ». Que demandes-tu ?|How often|On demande une fréquence.|How long|How far
    « ___ caused the delay? »|What|What est le sujet de caused.|What did|What does
    « ___ cups do you need? »|How many|Cups est pluriel et comptable.|How much|How long
    « ___ coat is on the chair? » pour demander à qui.|Whose|Whose identifie le possesseur.|Who's|Where
    « ___ did the library close? » — « At half past six. »|What time|La réponse donne l’heure précise.|How often|How long
  `, `
    « ___ did you leave? » — « Because I felt ill. »|Why|Because introduit la raison.
    « How ___ did you wait? » — « For an hour. »|long|How long demande une durée.
    « ___ seat do you prefer, A or B? »|Which|Un choix parmi deux possibilités appelle which.
    « Who ___ the record last year? » (break)|broke|Who est sujet et broke porte le passé.
    « What are you looking ___? » pour demander l’objet de la recherche.|for|Look for signifie chercher.
  `, `
    Pose une question sur « Lina » dans « Lina called me. »|Who called you?|Who remplace le sujet et me devient you dans la question.|Who called me?
    Pose une question sur l’objet dans « Leo called Anna. »|Who did Leo call?|L’objet interrogatif impose did + sujet + V1.
    Corrige « What did happen yesterday? » pour une question neutre.|What happened yesterday?|What est sujet et happened porte le passé.
    Traduis « Combien de temps le trajet dure-t-il ? »|How long does the journey take?|How long demande la durée et does précède le sujet.|How long does the trip take?
    Demande où ils ont garé la voiture.|Where did they park the car?|Where introduit l’information recherchée et did porte le passé.
  `),
  lesson({
    id: 'indirect-questions', module: 'questions', title: 'Questions indirectes et politesse', level: 'B2',
    objective: 'Intégrer une question dans une autre phrase en gardant l’ordre déclaratif.',
    explanation: 'Dans un échange de service ou un courriel, Could you tell me et Do you know permettent de demander une information avec tact. Après le mot interrogatif de la proposition intégrée, place le sujet avant le verbe. Si la question d’origine appelle oui ou non, introduis la proposition avec if ou whether. L’inversion appartient à la question principale éventuelle, comme Could you tell me…?',
    formulas: ['Could you tell me [c:wh-word] [s:sujet] [v:verbe] ?', 'Do you know [c:if/whether] [s:sujet] [v:verbe] ?', 'I wonder [c:wh-word / whether] [s:sujet] [v:verbe].'],
    important: ['Supprime le do de la question directe et reporte le temps sur le verbe lexical si nécessaire.', 'Garde l’auxiliaire d’un temps composé après le sujet, comme where she has gone.', 'La ponctuation dépend de la phrase principale. I wonder where she went est une affirmation.'],
    exception: 'Si le mot interrogatif est déjà sujet, l’ordre reste identique, comme dans Do you know who called?',
    error: ['Could you tell me where is the lift?', 'Could you tell me where the lift is?', 'Dans la proposition enchâssée, the lift précède is.'],
    hint: 'Après l’introduction, relis la petite phrase comme une affirmation précédée de where, when, if ou whether.',
    source: ['toolkit', 'cambridge-grammar'],
  }, `
    Could you tell me where the lift is?|Pourriez-vous me dire où se trouve l’ascenseur ?|The lift précède is dans la proposition intégrée.
    Do you know when the shop closes?|Sais-tu quand le magasin ferme ?|Does disparaît et closes prend l’accord.
    I wonder whether the seats are free.|Je me demande si les places sont libres.|Whether introduit une alternative oui/non.
    Can you tell me how much this costs?|Pouvez-vous me dire combien cela coûte ?|This vient avant costs.
    Do you know who called earlier?|Sais-tu qui a appelé tout à l’heure ?|Who est déjà le sujet de called.
  `, `
    « Do you know ___? »|where Sam works|Le sujet Sam précède works et le -s revient au verbe.|where does Sam work|where works Sam
    « Could you tell me ___? » pour « Est-ce ouvert ? »|if it is open|If introduit une question fermée intégrée.|that it is open|if is it open
    « I wonder ___ the message. »|why Lee deleted|Lee précède la forme passée deleted.|why did Lee delete|why deleted Lee
    « Can you tell me ___? » pour « Qui a envoyé ceci ? »|who sent this|Who reste le sujet de sent.|who did send this|who this sent
    Quelle ponctuation termine « I wonder how they met » ?|un point|La proposition principale I wonder est déclarative.|un point d’interrogation|une virgule
  `, `
    Complète avec whether « I don’t know ___ they are ready. »|whether|Une question oui/non s’intègre avec whether.
    « Could you tell me when the class ___? » (start, présent)|starts|Le sujet singulier the class précède starts.
    « Can you tell me where your sister ___? » (go, passé simple)|went|Le verbe reprend le passé dans la proposition intégrée.
    « Do you know who ___ the code? » (know, présent)|knows|Who occupe la place du sujet.
    « I wonder how long the repairs will ___. » (take)|take|Après will, il faut la base verbale.
  `, `
    Intègre « Where is the library? » après « Could you tell me ».|Could you tell me where the library is?|The library reprend sa place avant is.
    Intègre « Does the ticket include lunch? » après « Do you know ».|Do you know if the ticket includes lunch?|If ouvre la proposition et includes porte l’accord.|Do you know whether the ticket includes lunch?
    Corrige « I wonder when did they leave. »|I wonder when they left.|They précède left, qui reprend le passé.
    Intègre « How much does it cost? » après « Can you tell me ».|Can you tell me how much it costs?|It précède costs.
    Écris « Je me demande qui a pris le dossier. »|I wonder who took the file.|Who est le sujet de took.|I wonder who took the folder.
  `),
  lesson({
    id: 'question-tags', module: 'questions', title: 'Question tags et confirmation', level: 'B2',
    objective: 'Former une relance pour vérifier ou obtenir l’accord.',
    explanation: 'Un question tag est une petite question ajoutée à une affirmation, surtout à l’oral. Pour demander une confirmation, une proposition affirmative prend généralement un tag négatif, et une proposition négative prend un tag positif. Utilise son auxiliaire et un pronom sujet. S’il n’y a pas d’auxiliaire au présent ou au passé simple, emploie do, does ou did.',
    formulas: ['[s:Sujet] [v:proposition positive], [a:auxiliaire contracté] [n:n’t] [s:pronom] ?', '[s:Sujet] [v:proposition négative], [a:auxiliaire positif] [s:pronom] ?', '[a:Let’s] [v:V1], [a:shall] [s:we] ?'],
    important: ['Never et nobody donnent un sens négatif à la proposition.', 'Dans un tag on remplace le sujet par un pronom, comme they pour your neighbours.', 'L’intonation monte souvent si tu poses une vraie question. Elle descend souvent si tu attends l’accord.'],
    exception: 'I am prend généralement aren’t I? pour un tag négatif. Avec let’s, la forme habituelle est shall we?',
    error: ['She lives nearby, isn’t she?', 'She lives nearby, doesn’t she?', 'Lives est au présent simple. Le tag utilise does.'],
    hint: 'Repère d’abord l’auxiliaire et demande-toi ensuite si la proposition affirme ou nie.',
    source: ['bc-grammar'],
  }, `
    You have sent the invoice, haven’t you?|Tu as envoyé la facture, n’est-ce pas ?|Le perfect affirme avec have, donc tag négatif avec haven’t.
    Mina doesn’t drive, does she?|Mina ne conduit pas, si ?|La proposition est négative et le tag est positif.
    The shop closed early, didn’t it?|Le magasin a fermé tôt, non ?|Le passé simple appelle didn’t et it reprend the shop.
    I’m on the list, aren’t I?|Je suis sur la liste, n’est-ce pas ?|Aren’t I est la forme courante après I am.
    Let’s sit near the window, shall we?|Asseyons-nous près de la fenêtre, d’accord ?|Shall we accompagne une proposition avec let’s.
  `, `
    « They can’t stay, ___? »|can they|Une proposition négative prend ici un tag positif avec can.|can't they|do they
    « Noah works here, ___? »|doesn't he|Works est au présent simple singulier.|isn't he|don't he
    « The parcel arrived, ___? »|didn't it|Arrived est au passé simple.|doesn't it|hasn't it
    « You never eat meat, ___? »|do you|Never rend la proposition négative.|don't you|did you
    « I’m late, ___? »|aren't I|Aren’t I est la forme négative usuelle.|amn't I|am I
  `, `
    « He is in Paris, ___? »|isn't he|Is affirmatif donne isn’t avec he.
    « We should call, ___? »|shouldn't we|On reprend le modal should.
    « You won’t forget, ___? »|will you|Won’t devient le tag positif will.
    « Nobody called, ___? »|did they|Nobody a un sens négatif et le pronom repris est they.
    « Let’s order now, ___? »|shall we|Let’s prend shall we.
  `, `
    Ajoute le tag « Your neighbours are nice, ___? »|Your neighbours are nice, aren't they?|Le tag reprend are sous forme négative et utilise they.|aren't they
    Ajoute le tag « She hasn’t left, ___? »|She hasn't left, has she?|Hasn’t est négatif, donc le tag est has she.|has she
    Corrige « Sam paid, doesn’t he? »|Sam paid, didn't he?|Paid est au passé simple.
    Donne la phrase complète « You didn’t see it, ___? »|You didn't see it, did you?|Didn’t appelle le tag positif did you.|did you
    Traduis « Tu peux voir l’écran, n’est-ce pas ? »|You can see the screen, can't you?|Le tag négatif reprend can.
  `),
  lesson({
    id: 'present-simple', module: 'present', title: 'Present simple et fréquence', level: 'B1',
    objective: 'Exprimer ce qui est habituel, stable, vrai en général ou inscrit comme horaire.',
    explanation: 'Choisis le present simple pour une routine, un fait stable, une vérité générale ou un horaire programmé. Avec he, she et it, ajoute le -s à l’affirmatif. Pour les questions et les négations avec un verbe ordinaire, fais porter cet accord par does. Les adverbes de fréquence précisent le rythme. Ils se placent typiquement avant le verbe principal, après be ou après un auxiliaire négatif.',
    formulas: ['[s:Sujet] [v:V1 + -s/-es à la 3e personne]', '[s:Sujet] [a:do/does] [n:not] [v:V1]', '[a:Do/Does] [s:sujet] [v:V1] ?', '[s:Sujet] [t:often] [v:V1] / [s:Sujet] [a:be] [t:usually]'],
    important: ['Watch donne watches. Study devient studies. Play donne plays.', 'Always, usually, often, sometimes, rarely, hardly ever et never expriment divers degrés de fréquence.', 'Every day ou twice a month se place souvent en fin de phrase, ou au début pour poser le contexte.'],
    exception: 'Sometimes peut se placer en début de phrase. Have devient has avec he, she et it. Never suffit pour donner un sens négatif.',
    error: ['She doesn’t takes the bus.', 'She doesn’t take the bus.', 'Does porte déjà la marque de la troisième personne.'],
    hint: 'Une routine répond souvent à how often. Pense ensuite à l’accord et à la place de l’adverbe.',
    source: ['toolkit', 'tenses-pdf', 'unit-1'],
  }, `
    Sana usually walks to college.|Sana va habituellement à l’université à pied.|Usually précède walks, qui s’accorde avec Sana.
    You are often early.|Tu arrives souvent en avance.|Often se place après are.
    My neighbour doesn’t usually cook at home.|Mon voisin ne cuisine généralement pas chez lui.|Usually suit l’auxiliaire négatif.
    Water freezes at zero degrees Celsius.|L’eau gèle à zéro degré Celsius.|La phrase exprime une vérité générale.
    The museum opens at ten tomorrow.|Le musée ouvre demain à dix heures.|Le futur est inscrit dans un horaire.
  `, `
    « My sister ___ French at college. »|studies|Consonne + y donne -ies avec she.|studys|study
    « ___ your brother work at night? »|Does|Le sujet singulier exige does.|Do|Is
    Quelle phrase place usually dans sa position usuelle ?|He is usually calm.|Usually suit be.|He usually calm is.|Usually he calm is.
    « They ___ drive to work. » Emploie une négation au présent simple.|don't|They prend do dans cette négation.|doesn't|aren't
    « I ___ drink energy drinks. I avoid them completely. »|never|Never exprime une fréquence nulle.|often|usually
  `, `
    « Every summer, the hotel ___ extra staff. » (hire)|hires|The hotel est singulier.
    « Those shoes ___ a lot. » (cost)|cost|Le sujet pluriel garde la base.
    « He ___ breakfast at six. » (have)|has|Has est la forme de have avec he.
    « We ___ usually travel in winter. » Négation au présent.|don't|Don't précède usually dans cet ordre.|do not
    « Does she ___ lunch at home? » (eat)|eat|Does impose la base.
  `, `
    Place always à sa position usuelle « The hall is busy. »|The hall is always busy.|Always vient après be.
    Corrige « He doesn’t never email me. »|He never emails me.|Never exprime la négation et le verbe reprend -s.
    Traduis « Je nage deux fois par semaine. »|I swim twice a week.|Twice a week exprime la fréquence.|Twice a week, I swim.
    Mets au négatif « Ada washes the cups. »|Ada doesn't wash the cups.|Doesn’t marque l’accord et wash est en V1.|Ada does not wash the cups.
    Interroge sur la fréquence « They practise every day. »|How often do they practise?|How often précède do + sujet + V1.|How often do they practice?
  `),
  lesson({
    id: 'present-continuous', module: 'present', title: 'Present continuous et verbes d’état', level: 'B1',
    objective: 'Décrire une action en cours, une situation provisoire ou un changement.',
    explanation: 'Le present continuous montre une action en cours au moment où l’on parle, une activité temporaire autour du présent ou une évolution. Une habitude durable prend généralement le present simple. Les verbes d’état tels que know, want, own et understand expriment un état et se mettent normalement au simple, même si cet état est vrai maintenant.',
    formulas: ['[s:Sujet] [a:am/is/are] [v:V-ing]', '[s:Sujet] [a:am/is/are] [n:not] [v:V-ing]', '[a:Am/Is/Are] [s:sujet] [v:V-ing] ?'],
    important: ['Be porte l’accord et s’inverse en question.', 'At the moment et this week peuvent signaler une situation temporaire. Vérifie tout de même le sens du verbe.', 'Les évolutions en cours se formulent comme dans Prices are rising.'],
    exception: 'Think et have changent selon le sens. I think exprime une opinion. I’m thinking exprime une réflexion en cours. I have exprime la possession. I’m having lunch décrit une activité.',
    error: ['I’m knowing the answer.', 'I know the answer.', 'Know exprime un état et se met normalement au simple.'],
    hint: 'Imagine une caméra. Si elle peut montrer l’action en cours, le continu convient souvent.',
    source: ['toolkit', 'tenses-pdf', 'unit-2'],
  }, `
    I’m waiting for a delivery.|J’attends une livraison.|L’action se déroule en ce moment.
    She’s working from home this week.|Elle travaille de chez elle cette semaine.|This week délimite une organisation provisoire.
    Our city is getting busier.|Notre ville devient plus animée.|Le continu montre une évolution.
    I own a small flat.|Je possède un petit appartement.|Own décrit un état stable.
    We’re having lunch now.|Nous déjeunons en ce moment.|Have signifie ici prendre un repas.
  `, `
    « Quiet! The baby ___. »|is sleeping|L’action se déroule au moment où l’on parle.|sleeps every afternoon|sleeping
    « I ___ this word. » (sens de « comprendre »)|understand|Understand exprime un état.|am understanding|understanding
    « This week, we ___ with friends while the kitchen is rebuilt. »|are staying|Le séjour est temporaire.|stay every summer|are stay
    « Our internet connection ___ better and better. »|is getting|Better and better décrit une évolution en cours.|are getting|getting
    « We ___ a new printer. » pour « Nous en avons besoin ».|need|Need décrit un besoin, donc un état.|are needing|needing
  `, `
    « Look! Hana ___ across the square. » (run)|is running|Be + V-ing décrit l’action observée.
    « I ___ the blue one. » (prefer)|prefer|Prefer exprime ici une préférence.
    « They ___ dinner right now. » (have)|are having|Have dinner désigne une activité.
    « The children ___ outside at the moment. » (not / play)|aren't playing|Are et not précèdent playing.|are not playing
    « Are you ___ to me? » (listen)|listening|Are est déjà en position interrogative.
  `, `
    Corrige « We driving to the airport now. »|We are driving to the airport now.|Le continu a besoin de are avec we.|We're driving to the airport now.
    Traduis « Je cherche mes lunettes en ce moment. »|I am looking for my glasses right now.|Une recherche en cours se met au continu.|I'm looking for my glasses right now.|I’m looking for my glasses at the moment.
    Interroge « The kids are playing outside. »|Are the kids playing outside?|Are passe devant le sujet.
    Corrige « He is owning two bikes. »|He owns two bikes.|Own exprime la possession, donc le présent simple.
    Traduis « Nous réfléchissons au problème en ce moment. »|We are thinking about the problem right now.|Think about désigne une réflexion en cours.|We're thinking about the problem right now.
  `),
  lesson({
    id: 'present-perfect-simple', module: 'present', title: 'Present perfect simple et bilan présent', level: 'B1',
    objective: 'Parler d’une expérience, d’un résultat actuel ou d’une période encore ouverte.',
    explanation: 'Utilise have ou has suivi d’un participe passé pour faire le bilan d’une expérience sans date passée terminée, signaler un résultat encore pertinent ou compter le total obtenu jusqu’à maintenant. Le past simple situe une action dans une période achevée, comme hier ou l’an dernier. Un présent d’état qui a commencé avant maintenant peut aussi prendre le present perfect.',
    formulas: ['[s:Sujet] [a:have/has] [v:V3]', '[s:Sujet] [a:have/has] [n:not] [v:V3]', '[a:Have/Has] [s:sujet] [t:ever] [v:V3] ?', '[s:Sujet] [a:have/has] [t:already/just/never] [v:V3]'],
    important: ['Ever, never, already et just se placent souvent entre l’auxiliaire et V3.', 'Yet se place généralement à la fin des questions et négations.', 'Been to suggère un aller-retour. Gone to indique habituellement que la personne est encore partie.'],
    exception: 'En anglais américain courant, le past simple est possible avec just, already ou yet. Le lien au présent se formule souvent au perfect en anglais britannique.',
    error: ['I have seen her yesterday.', 'I saw her yesterday.', 'Yesterday situe la rencontre dans une période passée fermée.'],
    hint: 'Repère le point de vue. Un résultat maintenant ou un bilan jusqu’ici appelle souvent have/has + V3.',
    source: ['toolkit', 'tenses-pdf', 'cambridge-grammar'],
  }, `
    Have you ever taken a night train?|As-tu déjà pris un train de nuit ?|La question cherche une expérience sans date.
    I’ve broken my glasses.|J’ai cassé mes lunettes.|Le résultat compte maintenant.
    He hasn’t signed the form yet.|Il n’a pas encore signé le formulaire.|Yet se place à la fin de la négation.
    We saw a moose last summer.|Nous avons vu un élan l’été dernier.|Last summer clôt la période et appelle le passé simple.
    Priya has gone to the bank.|Priya est partie à la banque.|Gone indique que Priya n’est pas encore revenue.
  `, `
    « I have never ___ this app. » (use)|used|Le perfect emploie le participe passé used.|use|using
    « We ___ that film in 2024. »|saw|In 2024 date une action achevée.|have seen|have saw
    « ___ you finished yet? »|Have|Have introduit le participe finished.|Did|Are
    « Tom isn’t home. He has ___ to the pharmacy. »|gone|Tom est actuellement absent.|been|went
    « She has ___ arrived. » Pour dire « elle vient d’arriver ».|just|Just indique une action toute récente.|yet|ever
  `, `
    « She ___ already left. »|has|She prend has au perfect.
    « Have you ___ the bill? » (pay)|paid|Paid est le participe de pay.
    « Malik has never ___ abroad. » (fly)|flown|Flown est V3 de fly.
    « I ___ my badge yesterday. » (lose)|lost|Yesterday appelle le past simple.
    « We haven't heard back ___. » Pour « pas encore ».|yet|Yet se place naturellement en fin de négation.
  `, `
    Corrige « I have met him last week. »|I met him last week.|Last week est une période fermée.
    Traduis « As-tu déjà essayé le kayak ? » avec ever.|Have you ever tried kayaking?|Ever se place entre le sujet et le participe dans cette question.
    Mets au négatif « She has finished the puzzle. »|She hasn't finished the puzzle.|La négation porte sur has.|She has not finished the puzzle.
    Traduis « Je viens de trouver mon portefeuille. » avec just et le perfect.|I have just found my wallet.|Just se place avant found.|I've just found my wallet.
    Forme une question avec yet « They have received the parcel. »|Have they received the parcel yet?|Have s’inverse et yet termine la question.|Have they received the package yet?
  `),
  lesson({
    id: 'present-perfect-continuous', module: 'present', title: 'Present perfect continuous, since et for', level: 'B2',
    objective: 'Mettre l’accent sur une activité prolongée jusqu’à maintenant ou ses traces actuelles.',
    explanation: 'Have ou has been suivi de V-ing regarde vers une activité commencée avant maintenant. Elle peut continuer ou venir de s’arrêter. Choisis cette forme pour la durée, la répétition ou une trace visible de l’activité. Le perfect simple convient souvent mieux quand on compte un résultat ou décrit un état. For introduit une durée. Since introduit un point de départ.',
    formulas: ['[s:Sujet] [a:have/has been] [v:V-ing]', '[s:Sujet] [a:have/has] [n:not] [a:been] [v:V-ing]', '[a:Have/Has] [s:sujet] [a:been] [v:V-ing] ?', '[t:for + durée / since + point de départ]'],
    important: ['For three weeks indique une durée. Since Monday indique un point de départ.', 'Since peut être suivi d’une proposition, comme since I moved here.', 'Pour un résultat chiffré, le simple est naturel, comme I’ve sent six emails.'],
    exception: 'Avec live, work ou teach, les deux formes sont souvent possibles. Le continu met davantage en relief l’activité ou la durée. Know et own prennent normalement le perfect simple.',
    error: ['I have been waiting since two hours.', 'I have been waiting for two hours.', 'Two hours est une durée, introduite par for.'],
    hint: 'Since indique le départ sur un calendrier. For mesure le temps écoulé.',
    source: ['toolkit', 'tenses-pdf'],
  }, `
    I’ve been waiting since nine.|J’attends depuis neuf heures.|Since donne le point de départ.
    They’ve been renovating the flat for six weeks.|Ils rénovent l’appartement depuis six semaines.|For donne la durée de l’activité.
    Your boots are muddy. Have you been hiking?|Tes bottes sont boueuses. As-tu fait de la randonnée ?|La boue est une trace actuelle de l’activité.
    We’ve repaired four bikes so far.|Nous avons réparé quatre vélos jusqu’ici.|Le simple met l’accent sur le total.
    I’ve known Lina since school.|Je connais Lina depuis l’école.|Know est un verbe d’état au perfect simple.
  `, `
    « She has been practising ___ Friday. »|since|Friday indique le départ.|for|during
    « They have been cycling ___ three hours. »|for|Three hours indique la durée écoulée.|since|ago
    « I ___ three reports so far. » pour insister sur le total.|have finished|Le perfect simple présente le total.|have been finishing|am finishing
    « We ___ them for years. » (know)|have known|Know est généralement simple même pour une durée.|have been knowing|are knowing
    « You’re covered in dust. What have you ___? »|been doing|La question vise l’activité qui explique la poussière.|be doing|being done
  `, `
    « She ___ been working all morning. »|has|She impose has.
    « I have been reading ___ lunchtime. »|since|Lunchtime est le point de départ.
    « We have been renting this flat ___ five months. »|for|Five months exprime une durée.
    « Has the phone been ___ all day? » (ring)|ringing|Been est suivi de V-ing dans ce perfect.
    « We have been working together since we ___ here. » (move, simple passé)|moved|Le départ est donné par un événement passé.
  `, `
    Traduis « J’attends le bus depuis vingt minutes. » avec le perfect continu.|I've been waiting for the bus for twenty minutes.|For introduit la durée et le continu décrit l’attente.|I have been waiting for the bus for twenty minutes.
    Corrige « I have been owning this bike for years. »|I have owned this bike for years.|Own exprime un état au perfect simple.|I've owned this bike for years.
    Pose une question à partir de « You have been studying since noon. »|Have you been studying since noon?|Seul have se déplace avant you.
    Corrige « We have been painting since three days. »|We have been painting for three days.|Three days est une durée.|We've been painting for three days.
    Traduis « Elle travaille depuis lundi. » avec le perfect continu.|She has been working since Monday.|Monday est le départ de l’activité.|She's been working since Monday.
  `),
  lesson({
    id: 'past-simple', module: 'past', title: 'Past simple et actions terminées', level: 'B1',
    objective: 'Raconter un événement daté ou une suite d’actions achevées.',
    explanation: 'Choisis le past simple pour une action ou une situation terminée à un moment révolu. Dans un récit, ce temps fait avancer les événements. À l’affirmatif, emploie V2, régulier en -ed ou irrégulier. À la question et à la négation, did porte le passé et le verbe principal reprend sa base. Yesterday, last night et two days ago sont des repères fréquents.',
    formulas: ['[s:Sujet] [v:V2] [t:repère passé]', '[s:Sujet] [a:did] [n:not] [v:V1]', '[a:Did] [s:sujet] [v:V1] ?', '[s:Sujet] [v:was/were] [c:complément]'],
    important: ['Après did et didn’t, écris la base verbale. Go donne went seulement sans did.', 'Two days ago veut dire il y a deux jours, en partant de maintenant.', 'Be au passé donne was ou were. Pose la question en inversant le sujet et was/were.'],
    exception: 'Dans un récit situé au passé par le contexte, la date peut rester implicite. Chaque phrase n’a pas besoin d’un repère temporel.',
    error: ['Did you went to the talk?', 'Did you go to the talk?', 'Did porte le passé. Go reprend sa base.'],
    hint: 'Dans une suite d’actions, imagine une série de photos, une par événement fini.',
    source: ['toolkit', 'tenses-pdf', 'unit-3'],
  }, `
    We moved here in 2022.|Nous avons emménagé ici en 2022.|2022 situe une action terminée.
    Mina bought a lamp two days ago.|Mina a acheté une lampe il y a deux jours.|Bought est V2 de buy et ago date l’achat.
    I didn’t hear the bell.|Je n’ai pas entendu la sonnette.|Didn’t porte le passé et hear reste en V1.
    Were you nervous before the interview?|Étais-tu nerveux avant l’entretien ?|Were s’inverse sans did.
    First I opened the box. Then I counted the pieces.|J’ai d’abord ouvert la boîte. Puis j’ai compté les pièces.|Les événements se succèdent au passé simple.
  `, `
    « Last night, we ___ the wrong bus. »|took|Took est V2 de take.|taken|have taken
    « They didn’t ___ my reply. » (see)|see|Didn’t demande V1.|saw|seen
    « ___ you at the gym yesterday? »|Were|Be au passé s’inverse directement.|Did|Was
    « He ___ the car before lunch. » (wash)|washed|Wash est régulier et prend -ed.|wash|washs
    Complète « I called an hour ___. »|ago|Ago situe l’appel avant maintenant.|since|for
  `, `
    « We ___ lunch at one yesterday. » (eat)|ate|Ate est V2 de eat.
    « At ten, the door ___ shut. » (be)|was|The door prend was.
    « Did she ___ to the meeting? » (come)|come|Did précède la base verbale.
    « I ___ the film last week. » (not / watch)|didn't watch|Didn’t convient à la négation passée.|did not watch
    « She ___ two texts yesterday. » (write)|wrote|Wrote est le prétérit de write.
  `, `
    Traduis « Je suis arrivé il y a cinq minutes. »|I arrived five minutes ago.|Le passé simple et ago datent l’arrivée.
    Corrige « They didn’t lost the key. »|They didn't lose the key.|Lose reprend sa forme de base après didn’t.|They did not lose the key.
    Questionne « Leila found the address. »|Did Leila find the address?|Find est V1 et did porte le passé.
    Mets au passé et ajoute « hier » à « The shop is closed. »|The shop was closed yesterday.|Was remplace is et yesterday situe la fermeture.|Yesterday, the shop was closed.
    Traduis « Nous avons acheté ces chaises l’an dernier. »|We bought these chairs last year.|Bought est V2 et last year date l’achat.
  `),
  lesson({
    id: 'past-continuous', module: 'past', title: 'Past continuous, when et while', level: 'B1',
    objective: 'Installer le décor d’un récit et distinguer ce qui était en cours.',
    explanation: 'Was ou were suivi de V-ing montre ce qui se déroulait à un moment passé. Dans un récit, il plante le décor ou présente une action en cours lorsqu’un événement arrive. Le past simple présente cet événement ou une action terminée. While sert souvent à rapprocher deux actions qui se déroulaient en même temps. When peut marquer le moment d’une interruption.',
    formulas: ['[s:Sujet] [a:was/were] [v:V-ing]', '[s:Sujet] [a:was/were] [n:not] [v:V-ing]', '[a:Was/Were] [s:sujet] [v:V-ing] ?', '[s:Sujet] [a:was/were] [v:V-ing] when [s:sujet] [v:V2]'],
    important: ['Was s’emploie avec I, he, she et it. Were s’emploie avec you, we et they.', 'Deux actions qui se déroulaient ensemble peuvent prendre le continu.', 'La conjonction donne un repère. Le sens de chaque action décide du temps.'],
    exception: 'Les verbes d’état prennent habituellement le simple, comme dans I knew the answer when she asked.',
    error: ['I was wrote a report at nine.', 'I was writing a report at nine.', 'Au past continuous, was est suivi de V-ing.'],
    hint: 'Demande-toi ce qui était déjà en train de se passer à l’instant décrit.',
    source: ['toolkit', 'tenses-pdf', 'unit-3'],
  }, `
    It was snowing when we left.|Il neigeait quand nous sommes partis.|La neige plante le décor et left fait avancer le récit.
    At nine, I was writing a report.|À neuf heures, je rédigeais un rapport.|La rédaction était en cours à cette heure.
    While Maya was cooking, I was setting the table.|Pendant que Maya cuisinait, je mettais la table.|Les deux actions étaient simultanées.
    The children weren’t sleeping at midnight.|Les enfants ne dormaient pas à minuit.|Weren’t est suivi de sleeping.
    Were you waiting for me outside?|M’attendais-tu dehors ?|Were s’inverse avec you.
  `, `
    « At 8.30, she ___ to work. » Pour une action en cours.|was driving|Was + V-ing montre l’action à 8 h 30.|was drove|were driving
    « We were eating when the lights ___. »|went out|La panne est l’événement qui interrompt le repas.|were went out|go out
    « The children ___ in the garden when I called. » Pour poser le décor.|were playing|The children est pluriel.|was playing|were played
    « ___ you studying at seven? »|Were|Were s’inverse avec you.|Did|Was
    « While I was walking home, it ___ to rain. »|started|Started marque le début de la pluie.|was started|were starting
  `, `
    « You ___ still ___ for a taxi at midnight. » (wait, écris les deux formes séparées par une espace)|were waiting|Were s’accorde avec you et waiting est la forme en -ing.
    « What were you ___ at 11? » (do)|doing|What were you doing vise l’action en cours.
    « Rosa ___ the piano when I knocked. » (play, action en cours)|was playing|Le jeu était en cours au moment où j’ai frappé.
    « The dog ___ when the door opened. » (not / sleep)|wasn't sleeping|Wasn’t est l’auxiliaire négatif du continu.|was not sleeping
    « I was making coffee when the phone ___. » (ring, événement)|rang|Rang est V2 de ring, pour l’événement ponctuel.
  `, `
    Corrige « We was driving when it snowed. »|We were driving when it snowed.|We prend were au passé.
    Traduis « Je lisais quand Sam est arrivé. »|I was reading when Sam arrived.|Reading est en cours, arrived est l’événement.
    Interroge « She was working at noon. »|Was she working at noon?|Was précède she.
    Relie avec while au début « I was packing. Leo was calling a taxi. »|While I was packing, Leo was calling a taxi.|While rapproche les actions simultanées.|While I was packing Leo was calling a taxi.
    Mets au négatif « They were listening. »|They weren't listening.|La négation porte sur were.|They were not listening.
  `),
  lesson({
    id: 'past-perfect-simple', module: 'past', title: 'Past perfect simple et antériorité', level: 'B2',
    objective: 'Montrer qu’un fait était déjà accompli avant un autre moment passé.',
    explanation: 'Le past perfect place un fait avant un point de vue déjà passé. Dans un récit, il sert à expliquer une situation par une action antérieure ou à clarifier l’ordre des événements. Had reste identique avec tous les sujets et se combine avec V3. Le repère le plus récent est souvent au past simple ou apparaît sous la forme d’une heure ou d’une date passée.',
    formulas: ['[s:Sujet] [a:had] [v:V3] [t:avant le repère passé]', '[s:Sujet] [a:had] [n:not] [v:V3]', '[a:Had] [s:sujet] [v:V3] ?'],
    important: ['Had convient à toutes les personnes.', 'Already se place souvent entre had et V3.', 'Identifie les deux moments même si l’un est donné par le contexte.'],
    exception: 'Avec before et after, le passé simple peut suffire quand l’ordre est évident. Le past perfect insiste sur ce qui était déjà accompli.',
    error: ['By the time we arrived, the plane had took off.', 'By the time we arrived, the plane had taken off.', 'Après had, prends V3 taken, la troisième forme de take.'],
    hint: 'Place les deux moments sur une ligne. Le fait antérieur prend had + V3 si tu veux marquer cette relation.',
    source: ['toolkit', 'tenses-pdf'],
  }, `
    The plane had taken off by the time we reached the airport.|L’avion avait décollé quand nous sommes arrivés à l’aéroport.|Le décollage précède l’arrivée.
    I recognised the guide because I had met him before.|J’ai reconnu le guide parce que je l’avais déjà rencontré.|La rencontre antérieure explique la reconnaissance.
    She hadn’t read the brief before the call.|Elle n’avait pas lu la note avant l’appel.|Hadn’t nie l’accomplissement avant l’appel.
    Had you seen the message before you left?|Avais-tu vu le message avant de partir ?|Had s’inverse pour demander l’antériorité.
    By noon, the builders had finished the wall.|À midi, les ouvriers avaient terminé le mur.|By noon fixe une limite passée.
  `, `
    « The room was empty. Everyone had ___. » (leave)|left|Left est V3 de leave.|leave|leaving
    « By the time I got there, the museum ___ closed. »|had already|La fermeture était antérieure et already suit had.|has already|did already
    « ___ she checked the map before the walk? »|Had|La vérification demandée précède la marche passée.|Has|Did
    « I didn't have cash because I ___ my wallet at home. » Pour marquer l’antériorité.|had left|Le portefeuille était déjà resté à la maison.|have left|had leave
    Choisis la forme négative du past perfect.|hadn't finished|Had porte la négation et finished est V3.|didn't finished|hadn't finish
  `, `
    « When I got there, Dad had already ___ dinner. » (make)|made|Made est le participe de make.
    « She had never ___ sushi before her trip. » (eat)|eaten|Après had, il faut le participe eaten.
    « By six, we ___ the old desk. » (sell, past perfect)|had sold|Had sold indique l’accomplissement avant six heures.
    « The gate ___ when I got home. » (not / close, past perfect)|hadn't closed|Hadn’t close serait sans participe. Closed est V3.|had not closed
    « Had you ___ the key before the owner left? » (find)|found|Had prend le participe found.
  `, `
    Corrige « They had went before we got there. »|They had gone before we got there.|Gone est V3 de go.|They'd gone before we got there.
    Traduis « Le film avait déjà commencé. »|The film had already started.|Already s’insère entre had et le participe.|The movie had already started.|The film had already begun.|The movie had already begun.
    Interroge « She had locked the door before leaving. »|Had she locked the door before leaving?|Had passe devant she.
    Lie les deux événements avec when. Exprime l’antériorité avec le perfect « I arrived. The shop had closed. »|When I arrived, the shop had closed.|Had closed situe la fermeture avant l’arrivée.|The shop had closed when I arrived.
    Mets au négatif « By Friday, we had paid the bill. »|By Friday, we hadn't paid the bill.|Hadn’t nie le résultat avant vendredi.|By Friday, we had not paid the bill.
  `),
  lesson({
    id: 'past-perfect-continuous', module: 'past', title: 'Past perfect continuous et durée passée', level: 'B2',
    objective: 'Décrire la durée ou les effets d’une activité antérieure à un repère passé.',
    explanation: 'Had been suivi de V-ing présente une activité qui avait duré avant un repère passé. Cette activité pouvait se poursuivre à ce moment-là ou s’être arrêtée peu avant. On emploie cette forme pour expliquer une fatigue, une trace ou une situation observée dans le passé. Pour un résultat accompli ou un nombre précis d’actions déjà terminées, le past perfect simple convient souvent mieux.',
    formulas: ['[s:Sujet] [a:had been] [v:V-ing] [t:for + durée / since + départ]', '[s:Sujet] [a:had] [n:not] [a:been] [v:V-ing]', '[a:Had] [s:sujet] [a:been] [v:V-ing] ?'],
    important: ['Le repère est passé. Le present perfect continuous regarde jusqu’au présent.', 'For introduit la durée et since le point de départ.', 'On déplace seulement had en tête d’une question.'],
    exception: 'Avec les verbes d’état comme know, le past perfect simple reste généralement naturel, même si l’état durait.',
    error: ['We had been waited for an hour when the bus came.', 'We had been waiting for an hour when the bus came.', 'Dans la forme continue, had been se combine avec V-ing.'],
    hint: 'Pose la question combien de temps avant ce moment-là.',
    source: ['toolkit', 'tenses-pdf'],
  }, `
    We had been walking for two hours when we found the shelter.|Nous marchions depuis deux heures quand nous avons trouvé l’abri.|La marche durait avant la découverte.
    Her hands were covered in ink because she’d been printing posters.|Ses mains étaient couvertes d’encre parce qu’elle imprimait des affiches.|Une activité antérieure explique la trace passée.
    They had been practising since noon when I arrived.|Ils s’entraînaient depuis midi quand je suis arrivé.|Since noon fixe le début de l’entraînement.
    Had you been waiting long when the bus arrived?|Attendais-tu depuis longtemps quand le bus est arrivé ?|Had seul est inversé.
    By lunchtime, we had printed fifty posters.|Avant le déjeuner, nous avions imprimé cinquante affiches.|Le past perfect simple présente le total achevé.
  `, `
    « I was hot because I ___ uphill. » Pour insister sur l’effort en cours avant ce moment.|had been running|L’activité prolongée explique la chaleur.|had been ran|have been running
    « They had been rehearsing ___ four hours. »|for|Four hours est une durée.|since|ago
    « The floor was wet. It had been ___ for hours. » (rain)|raining|Had been se combine ici à V-ing.|rained|rain
    « Before the bell, we ___ all ten questions. » Pour un résultat chiffré.|had answered|Le perfect simple compte les résultats accomplis.|had been answering|had answers
    « ___ she been waiting long when you called? »|Had|Had est le seul auxiliaire déplacé.|Did|Has
  `, `
    « They had ___ working all night. »|been|Le perfect continu emploie had been + V-ing.
    « He ___ for hours before the rescue team arrived. » (shout, perfect continu)|had been shouting|L’activité prolongée précède l’arrivée.
    « We had been working ___ dawn. »|since|Dawn est le point de départ.
    « She had been ___ the violin. » (practise)|practising|Après been, ajoute -ing à la base sans e final.|practicing
    « I ___ Rob for years before he moved. » (know, perfect simple)|had known|Know est un état et prend le simple.
  `, `
    Corrige « He had been work all day when I saw him. »|He had been working all day when I saw him.|Had been exige working au continu.|He'd been working all day when I saw him.
    Interroge « They had been swimming for an hour. »|Had they been swimming for an hour?|Had s’inverse en gardant been après le sujet.
    Traduis « Elle attendait depuis vingt minutes quand je suis arrivé. » avec le perfect continu.|She had been waiting for twenty minutes when I arrived.|For marque la durée avant l’arrivée.|She'd been waiting for twenty minutes when I arrived.
    Mets au négatif « We had been travelling for long. »|We hadn't been travelling for long.|Had reçoit la négation.|We had not been travelling for long.|We hadn't been traveling for long.|We had not been traveling for long.
    Reformule en soulignant la durée antérieure « We waited for an hour. Then the bus came. »|We had been waiting for an hour when the bus came.|Le perfect continu souligne la durée avant l’arrivée.|When the bus came, we had been waiting for an hour.
  `),
  lesson({
    id: 'used-to-would', module: 'past', title: 'Used to et would pour les habitudes passées', level: 'B2',
    objective: 'Décrire un état révolu ou raconter des habitudes anciennes.',
    explanation: 'Used to suivi de la base verbale évoque une habitude ou un état passé qui a changé. Dans un récit dont l’époque est déjà claire, would suivi de la base peut évoquer des actions répétées. Pour un ancien état comme une résidence ou une possession, used to est généralement le choix naturel. Un événement arrivé une seule fois s’exprime au past simple.',
    formulas: ['[s:Sujet] [a:used to] [v:V1]', '[s:Sujet] [a:did] [n:not] [a:use to] [v:V1]', '[a:Did] [s:sujet] [a:use to] [v:V1] ?', '[t:contexte passé] [s:sujet] [a:would] [v:V1]'],
    important: ['Après did, la forme écrite standard est use to.', 'Installe le contexte passé avant d’utiliser would pour une habitude.', 'Used to exprime des actions répétées ou un état, comme une préférence ancienne.'],
    exception: 'Would a d’autres fonctions, notamment pour une hypothèse. Un repère comme when I was a child donne ici le sens d’habitude.',
    error: ['Did you used to play here?', 'Did you use to play here?', 'Did porte la marque passée dans cette question.'],
    hint: 'Pour « autrefois » avec un état, emploie used to. Pour une suite d’habitudes dans un récit, would peut varier la formulation.',
    source: ['toolkit', 'bc-grammar'],
  }, `
    I used to own a scooter.|J’avais autrefois un scooter.|Own décrit un état révolu.
    We used to walk to school.|Avant, nous allions à l’école à pied.|L’action était habituelle et a changé.
    When we were children, my aunt would bake bread every Sunday.|Quand nous étions enfants, ma tante faisait du pain chaque dimanche.|Le contexte et every Sunday donnent le sens d’habitude à would.
    I didn’t use to drink coffee.|Avant, je ne buvais pas de café.|Didn’t est suivi de use to.
    Did they use to work together?|Est-ce qu’ils travaillaient ensemble autrefois ?|Did précède le sujet et use to garde sa base écrite.
  `, `
    « I ___ own a flat in Lille. » Pour un état révolu.|used to|Own exprime la possession.|would usually|am used to
    « Did you ___ play chess at school? »|use to|Après did, on écrit use to.|used to|be used to
    « My granddad ___ tell us a story every evening » dans un récit déjà situé au passé. Utilise would.|would|Would exprime ici une action répétée.|is|will
    « Yesterday, I ___ my new bike for the first time. »|rode|C’est un événement ponctuel daté.|used to ride|would ride
    Quel début écrit-on pour « Avant, je ne chantais pas » ?|I didn't use to sing|Didn’t porte le passé.|I didn't used to sing|I wasn't used to sing
  `, `
    « There ___ be a cinema here. » pour une situation passée disparue.|used to|Cette existence passée est révolue.
    « Did Lina ___ to live nearby? »|use|Did porte déjà le passé.
    « We didn’t ___ to eat out much. »|use|La négation passée est portée par didn’t.
    « When I was little, Dad would ___ me stories. » (tell)|tell|Would prend la base.
    « Last Monday she ___ her bike to work for the first time. » (ride)|rode|Un fait unique et daté prend le passé simple.
  `, `
    Traduis « Avant, je vivais à Lyon. » avec used to.|I used to live in Lyon.|Live décrit une situation révolue.
    Corrige « Did you used to swim here? »|Did you use to swim here?|La forme écrite après did est use.
    Mets au négatif « I used to cook every day. »|I didn't use to cook every day.|Didn’t porte la négation et le passé.|I did not use to cook every day.
    Réécris avec would « When we lived there, we visited the market every Friday. »|When we lived there, we would visit the market every Friday.|Le contexte passé donne à would le sens de répétition.|When we lived there, we'd visit the market every Friday.
    Traduis « Il y avait autrefois une école ici. » avec used to.|There used to be a school here.|Used to be présente une ancienne situation.
  `),
  lesson({
    id: 'be-get-used-to', module: 'past', title: 'Be used to et get used to', level: 'B2',
    objective: 'Distinguer le fait d’être habitué du processus de s’habituer.',
    explanation: 'Be used to signifie être habitué à une situation. Get used to montre le processus d’adaptation. Dans les deux expressions, to est une préposition suivie d’un nom, d’un pronom ou de V-ing. Used to + V1 évoque une ancienne habitude ou un ancien état. Vérifier la présence de be ou get aide à reconnaître la construction.',
    formulas: ['[s:Sujet] [a:be] [c:used to + nom/pronom/V-ing]', '[s:Sujet] [v:get] [c:used to + nom/pronom/V-ing]', '[s:Sujet] [a:used to] [v:V1]'],
    important: ['Am/is/are used to décrit l’habitude actuelle. Was/were used to situe cette habitude dans le passé.', 'Getting used to présente une adaptation en cours.', 'Après be/get used to, transforme une action en V-ing.'],
    exception: 'Un autre sens de be used to + V1 existe au passif. A key is used to open the door signifie qu’on utilise la clé pour ouvrir la porte.',
    error: ['I’m used to wake up early.', 'I’m used to waking up early.', 'To est une préposition après be used. L’action se met en V-ing.'],
    hint: 'Remplace le complément par « this ». Si I’m used to this convient, une action se met en -ing.',
    source: ['toolkit', 'bc-grammar'],
  }, `
    We are used to the traffic.|Nous sommes habitués à la circulation.|Be used to décrit l’état et accepte un nom.
    I’m getting used to working nights.|Je m’habitue à travailler la nuit.|Getting met en relief l’adaptation.
    She got used to it eventually.|Elle s’y est finalement habituée.|It remplace la situation à laquelle elle s’adapte.
    He used to work nights.|Avant, il travaillait la nuit.|Used to + V1 évoque une ancienne habitude.
    I wasn’t used to driving on the left.|Je n’étais pas habitué à conduire à gauche.|Wasn’t used to est suivi de V-ing.
  `, `
    « She is used to ___ a uniform. »|wearing|Is used to est suivi de V-ing.|wear|wore
    « It feels normal now. I ___ used to the noise. »|am|Be décrit l’adaptation acquise.|get|used
    « It feels easier each day. I’m ___ used to it. »|getting|Getting décrit la progression de l’adaptation.|being|get
    « I used to ___ long shifts. »|work|Sans be ni get, used to prend V1.|working|worked
    « Last year, I ___ used to the cold after a few weeks. »|got|Got indique que l’adaptation s’est faite au passé.|get|am getting
  `, `
    « We’re used to ___ the stairs. » (climb)|climbing|To préposition prend V-ing.
    « I eventually ___ used to the keyboard. » (get, past simple)|got|Got marque l’adaptation passée.
    « She ___ used to the noise now. » (be)|is|Is décrit l’état acquis.
    « I’m ___ used to living alone. » (get)|getting|Getting décrit l’ajustement en cours.
    « He was used to ___ early. » (leave)|leaving|Après was used to, l’action se met en -ing.
  `, `
    Corrige « I’m getting used to drive here. »|I'm getting used to driving here.|La préposition to est suivie de V-ing.|I am getting used to driving here.
    Traduis « Je suis habitué au bruit. »|I am used to the noise.|Be used to + nom décrit une situation familière.|I'm used to the noise.
    Traduis « Nous nous habituons à travailler ensemble. »|We are getting used to working together.|Getting présente le processus et working suit to.|We're getting used to working together.
    Corrige « She used to working here. » pour une habitude passée.|She used to work here.|Used to sans be est suivi de V1.
    Mets au passé « He is used to sharing a room. »|He was used to sharing a room.|Be passe à was et sharing reste inchangé.
  `),
  lesson({
    id: 'will-shall-may', module: 'future', title: 'Future simple, will, shall, may et might', level: 'B1',
    objective: 'Distinguer prédiction, décision spontanée, offre et possibilité.',
    explanation: 'Will suivi de la base verbale sert à prédire, promettre, proposer son aide ou annoncer une décision prise au moment de parler. May et might indiquent qu’un événement est possible. Shall I? offre de faire quelque chose et Shall we? propose une action commune, surtout en anglais britannique. Une intention préparée à l’avance s’exprime souvent avec going to.',
    formulas: ['[s:Sujet] [a:will] [v:V1]', '[s:Sujet] [a:will] [n:not] [v:V1]', '[a:Will] [s:sujet] [v:V1] ?', '[a:Shall] [s:I/we] [v:V1] ? / [s:Sujet] [a:may/might] [v:V1]'],
    important: ['Will not se contracte en won’t.', 'Après ces modaux, emploie la base verbale sans to.', 'May also sert à accorder une permission. Might est fréquent pour une possibilité incertaine.'],
    exception: 'Shall peut aussi remplacer will avec I ou we dans un style formel. Il est courant dans des formulations juridiques avec un sens d’obligation.',
    error: ['She will to call you.', 'She will call you.', 'Will prend directement la base call.'],
    hint: 'Si tu viens de décider à voix haute, essaie I’ll… Si tu veux dire peut-être, essaie may ou might.',
    source: ['toolkit', 'tenses-pdf', 'unit-7', 'cambridge-grammar'],
  }, `
    That box is heavy. I’ll carry it for you.|Cette boîte est lourde. Je vais la porter pour toi.|Le locuteur offre spontanément son aide.
    I think the shop will be busy today.|Je pense que le magasin sera animé aujourd’hui.|Will exprime une prédiction fondée sur une opinion.
    We may arrive late if the traffic is bad.|Nous arriverons peut-être en retard si la circulation est mauvaise.|May marque la possibilité.
    I won’t tell anyone.|Je ne le dirai à personne.|Won’t exprime une promesse négative.
    Shall we meet outside?|On se retrouve dehors ?|Shall we propose une action commune.
  `, `
    Propose ton aide en anglais britannique « ___ I open the window? »|Shall|Shall I sert ici à offrir son aide.|May|Might
    « I’m not sure. He ___ call tonight. » Pour une possibilité.|might|Might exprime une possibilité incertaine.|will definitely|might to
    « I promise I ___ forget. »|won't|Won’t est la forme contractée de will not.|willn't|don't to
    « I think our team ___ win. » Prédiction au future simple.|will|Will + base formule la prédiction.|does|is
    « She may ___ us later. » (join)|join|May est suivi directement de V1.|joins|to join
  `, `
    « Will you ___ me later? » (call)|call|Will précède la base.
    « They ___ not be there tomorrow. » (will)|will|Will not est la forme pleine.
    Complète la suggestion britannique « ___ we order now? »|Shall|Shall we propose de commander ensemble.
    « I may ___ part in the race. » (take)|take|La base suit may.
    Contracte « will not » dans « It ___ work. »|won't|Won’t est la contraction irrégulière.
  `, `
    Corrige « We might to arrive early. »|We might arrive early.|Might prend V1 sans to.
    Traduis « Je t’aiderai, promis. » avec will.|I will help you, I promise.|Will convient à une promesse.|I'll help you, I promise.|I promise I will help you.|I promise I'll help you.
    Traduis « Il pleuvra peut-être ce soir. » avec may ou might.|It might rain tonight.|Might marque la possibilité et it est sujet de la météo.|It may rain tonight.|It might rain this evening.|It may rain this evening.
    Interroge « She will travel by train. »|Will she travel by train?|Le modal s’inverse avec she.
    Propose « On ouvre les fenêtres ? » avec shall.|Shall we open the windows?|Shall we présente une action collective.
  `),
  lesson({
    id: 'future-plans-schedules', module: 'future', title: 'Going to, rendez-vous et horaires', level: 'B1',
    objective: 'Choisir la forme qui correspond à une intention, un arrangement ou un programme.',
    explanation: 'Be going to suivi de la base exprime une intention déjà formée ou une prévision appuyée par un indice présent. Le present continuous peut désigner un arrangement futur concret, souvent avec une heure, un lieu ou d’autres participants. Le present simple convient aux horaires et programmes fixes. Will est fréquent quand on décide sur le moment ou qu’on donne une prévision générale.',
    formulas: ['[s:Sujet] [a:am/is/are going to] [v:V1]', '[a:Am/Is/Are] [s:sujet] [c:going to] [v:V1] ?', '[s:Sujet] [a:am/is/are] [v:V-ing] [t:repère futur]', '[s:Sujet] [v:present simple] [t:horaire]'],
    important: ['Be porte l’accord dans going to et dans le present continuous.', 'Un repère comme tomorrow peut préciser le futur d’une action exprimée au présent.', 'Going to + lieu peut être le verbe de déplacement, comme dans I’m going to the station.'],
    exception: 'Une intention et un arrangement peuvent se recouper. I’m going to meet Jo et I’m meeting Jo peuvent décrire le même projet sous deux angles.',
    error: ['They going to change schools.', 'They are going to change schools.', 'Going to exige une forme de be avec le sujet.'],
    hint: 'Intention ou indice visible, going to. Réservation ou rencontre calée, continu. Horaire affiché, simple.',
    source: ['toolkit', 'tenses-pdf', 'unit-4'],
  }, `
    She’s going to start a course next year.|Elle a l’intention de commencer une formation l’année prochaine.|La décision avait déjà été prise.
    Look at that suitcase! It’s going to fall.|Regarde cette valise ! Elle va tomber.|Un indice visible justifie la prévision.
    I’m meeting the landlord at three tomorrow.|Je vois le propriétaire demain à trois heures.|Le rendez-vous est organisé.
    The ferry leaves at half past seven.|Le ferry part à sept heures et demie.|Le départ suit un horaire.
    Are you going to apply next month?|Comptes-tu déposer ta candidature le mois prochain ?|Be s’inverse dans la question sur l’intention.
  `, `
    « Look at those clouds! It ___ rain. »|is going to|Les nuages constituent un indice visible.|is going|does
    « Our appointment is booked. We ___ the dentist at four. » Au continu.|are seeing|Le continu présente un rendez-vous prévu.|see every day|having seen
    « According to the schedule, the bus ___ at 09.15. » Au présent simple.|departs|Un horaire fixé se formule au présent simple.|depart|is depart
    « I’ve already decided. I ___ change jobs. » Utilise going to.|am going to|Am porte l’accord et going to marque l’intention préalable.|going to|am go to
    « She ___ with her tutor tomorrow at 10. » Au présent continu.|is meeting|La rencontre future a un créneau fixé.|is meet|meeting
  `, `
    « They ___ going to move next year. »|are|They prend are avec going to.
    « I’m ___ my adviser at ten. » (meet)|meeting|Le présent continu se construit avec am + V-ing.
    « The show ___ at eight, according to the programme. » (start, présent simple)|starts|Le programme fixe l’heure et the show prend -s.
    « Is he going to ___ the flat? » (paint)|paint|Going to futur prend la base.
    « She ___ not going to take the exam. »|is|Is porte l’accord et not rend l’intention négative.
  `, `
    Traduis « Le train part demain à six heures. » au présent simple.|The train leaves at six tomorrow.|Le départ est un horaire et leaves s’accorde avec train.|The train leaves tomorrow at six.
    Interroge « They are going to look for a new flat. »|Are they going to look for a new flat?|Are s’inverse avec they.
    Corrige « I going to call her tonight. »|I am going to call her tonight.|Le sujet I prend am avant going to.|I'm going to call her tonight.
    Traduis « Je dîne avec Ada demain. » au présent continu.|I am having dinner with Ada tomorrow.|Le présent continu exprime l’arrangement futur.|I'm having dinner with Ada tomorrow.|I am eating dinner with Ada tomorrow.|I'm eating dinner with Ada tomorrow.
    Traduis « Attention, le verre va tomber ! » avec going to.|Watch out, the glass is going to fall!|La prévision est fondée sur la situation visible.|Watch out! The glass is going to fall!|Look out, the glass is going to fall!
  `),
  lesson({
    id: 'future-time-clauses', module: 'future', title: 'Futur avec when, as soon as, until et if', level: 'B2',
    objective: 'Situer un événement futur dans une proposition de temps ou de condition.',
    explanation: 'Après when, as soon as, before, after, until ou once, une proposition qui situe un événement futur prend normalement une forme de présent. La principale peut prendre will ou être une consigne. Avec if, le présent simple exprime souvent une condition possible dont la conséquence se trouve dans la principale. Le present perfect est aussi possible quand l’accomplissement avant la suite est important.',
    formulas: ['[s:Sujet] [a:will] [v:V1] when [s:sujet] [v:present simple]', 'As soon as [s:sujet] [v:présent], [s:sujet] [a:will] [v:V1]', 'If [s:sujet] [v:présent], [s:sujet] [a:will/can/may] [v:V1]'],
    important: ['Until signifie jusqu’à ce que. By + heure signifie au plus tard à cette heure.', 'Place une virgule après une subordonnée placée en tête.', 'When indique le moment attendu. If donne une condition qui peut ne pas se réaliser.'],
    exception: 'Will est possible dans une question intégrée comme I don’t know when she will arrive, où when signifie à quel moment. Il peut aussi exprimer la volonté dans If you’ll wait here, …',
    error: ['I’ll call when I will arrive.', 'I’ll call when I arrive.', 'La subordonnée de temps se met ici au présent.'],
    hint: 'Dans une phrase sur l’avenir, souligne le bloc qui commence par quand, dès que ou si. Essaie d’y mettre un présent.',
    source: ['toolkit', 'cambridge-grammar'],
  }, `
    I’ll text you as soon as I get home.|Je t’enverrai un message dès que je rentrerai.|Get est au présent après as soon as.
    Wait here until the door opens.|Attends ici jusqu’à ce que la porte s’ouvre.|La principale est une consigne et opens est au présent.
    If it rains, we’ll stay in.|S’il pleut, nous resterons chez nous.|Rains exprime une condition et we’ll annonce la conséquence.
    Once I’ve checked the data, I’ll send the chart.|Une fois les données vérifiées, j’enverrai le graphique.|Le perfect présente la vérification comme accomplie avant l’envoi.
    I don’t know when she will arrive.|Je ne sais pas quand elle arrivera.|When introduit ici une question intégrée sur l’heure.
  `, `
    « I’ll call when I ___ outside. »|am|La proposition de temps prend le présent.|will be|would be
    « If it ___, we’ll cancel the picnic. »|rains|Le présent exprime la condition possible.|will rain|is rain
    « Don’t move until the light ___. »|changes|Until est suivi ici d’un présent et le sujet prend -s.|will change|change
    « I wonder when the next ferry ___ arrive. »|will|When introduit une question intégrée sur un événement futur.|is|does
    « Once we ___ finished, we’ll lock the door. »|have|Le present perfect marque l’achèvement après once.|will have|had
  `, `
    « As soon as she ___ the code, she’ll call. » (get, présent)|gets|Le présent simple suit as soon as.
    « If you ___ the bus, take a taxi. » (miss)|miss|La subordonnée de condition prend le présent.
    « We’ll wait until they ___. » (arrive, présent)|arrive|La subordonnée temporelle prend le présent.
    « I’ll wash the cups after you ___ left. »|have|Le perfect signale l’action accomplie.
    « Before you ___, switch off the light. » (leave)|leave|Before introduit un repère futur au présent.
  `, `
    Corrige « I’ll send it as soon as I will finish. »|I'll send it as soon as I finish.|La subordonnée de temps prend un présent.|I will send it as soon as I finish.|I'll send it as soon as I've finished.
    Traduis « Je t’appellerai quand je serai prêt. »|I'll call you when I'm ready.|When introduit un présent, même si l’ensemble vise l’avenir.|I will call you when I am ready.|I'll call you when I am ready.|I will call you when I'm ready.
    Transforme en condition « It may snow. In that case, we’ll leave early. »|If it snows, we'll leave early.|If introduit la condition au présent.|We'll leave early if it snows.|If it snows, we will leave early.
    Traduis « Attends jusqu’à ce qu’il revienne. »|Wait until he comes back.|La consigne s’accompagne de until + présent.|Wait until he returns.
    Corrige « Once she will know the price, she’ll decide. »|Once she knows the price, she'll decide.|Once prend le présent dans cette subordonnée de temps.|Once she knows the price, she will decide.
  `),
  lesson({
    id: 'future-continuous', module: 'future', title: 'Future continuous à un moment donné', level: 'B2',
    objective: 'Décrire une activité qui sera en cours à un repère futur.',
    explanation: 'Will be suivi de V-ing montre ce qui se déroulera à un moment futur. Cette forme sert à expliquer pourquoi on sera occupé, à décrire un déroulement prévu ou à poser une question sur les projets d’une personne sans supposer qu’elle doit s’engager. Will + V1 annonce une action ou une décision. Will be + V-ing se place à l’intérieur de l’action.',
    formulas: ['[s:Sujet] [a:will be] [v:V-ing] [t:moment futur]', '[s:Sujet] [a:will] [n:not] [a:be] [v:V-ing]', '[a:Will] [s:sujet] [a:be] [v:V-ing] ?'],
    important: ['La forme est will be avec tous les sujets.', 'At this time tomorrow et at eight tonight donnent un point d’observation.', 'Les questions peuvent demander si une action est déjà envisagée, par exemple Will you be using the car?'],
    exception: 'On évite généralement le continu avec les verbes d’état comme know, même au futur.',
    error: ['I’ll working at six.', 'I’ll be working at six.', 'Il faut be entre will et le verbe en -ing.'],
    hint: 'Imagine une photo prise demain à l’heure donnée. Que verra-t-on en train de se passer ?',
    source: ['toolkit', 'tenses-pdf'],
  }, `
    This time tomorrow, I’ll be flying to Oslo.|Demain à cette heure-ci, je serai en vol vers Oslo.|Le vol sera en cours au repère futur.
    At noon, I’ll be helping at the exhibition.|À midi, je serai en train d’aider à l’exposition.|Le futur continu décrit l’activité à midi.
    We won’t be using the meeting room this afternoon.|Nous n’utiliserons pas la salle de réunion cet après-midi.|La négation porte sur will.
    Will you be using the printer later?|Est-ce que tu utiliseras l’imprimante tout à l’heure ?|La question porte sur le programme prévu de l’autre.
    When you arrive, they’ll be having dinner.|Quand tu arriveras, ils seront en train de dîner.|Le dîner sera en cours au moment de l’arrivée.
  `, `
    « At this time tomorrow, we ___ over the Alps. » Pour une action en cours.|will be flying|Will be + V-ing montre l’action à un moment futur.|will flying|will be fly
    « Will you ___ the car this evening? » (use, future continuous)|be using|Will est déjà présent. Il faut be + V-ing.|using|be use
    « I ___ be working after five. » Utilise une négation au futur.|won't|Won’t porte la négation et be reste en place.|don't|won't to
    « At nine, the actors ___ on stage. » Au futur continu.|will be performing|La prestation sera en cours à neuf heures.|will performing|will be perform
    « She will be ___ when we get there. » (sleep)|sleeping|Après will be, le futur continu exige V-ing.|sleep|slept
  `, `
    « I’ll be ___ lunch at one. » (make)|making|Le continu utilise making avec suppression du e final.
    « ___ you be staying overnight? »|Will|Will s’inverse avec you.
    « They will ___ waiting outside. »|be|Be relie will et waiting.
    « He ___ the bus at seven. » (take, future continuous)|will be taking|Will be taking présente l’action en cours à sept heures.
    « We ___ be travelling at midnight. » (will, négatif contracté)|won't|Won’t exprime le futur négatif.
  `, `
    Interroge « You will be working tomorrow morning. »|Will you be working tomorrow morning?|Déplace will et garde be à sa place.
    Traduis « À midi, je serai en train de cuisiner. »|At noon, I will be cooking.|Le futur continu montre la cuisine en cours à midi.|At noon, I'll be cooking.|I will be cooking at noon.|I'll be cooking at noon.
    Corrige « The team will training at six. »|The team will be training at six.|Will be précède training.
    Mets au négatif « They will be using this room later. »|They won't be using this room later.|Will not se contracte en won’t.|They will not be using this room later.
    Traduis « Elle sera en train de lire quand nous arriverons. »|She will be reading when we arrive.|Reading sera en cours au repère introduit par when.|She'll be reading when we arrive.
  `),
  lesson({
    id: 'future-perfect-simple', module: 'future', title: 'Future perfect simple et échéances', level: 'B2',
    objective: 'Dire ce qui sera déjà accompli à un moment futur.',
    explanation: 'Will have suivi de V3 donne un bilan anticipé depuis un repère à venir. C’est utile pour les échéances, les projets et les résultats attendus. By Friday signifie au plus tard vendredi. By the time peut introduire un événement futur exprimé dans une proposition au présent. Le future continuous montre une action en cours au repère, le future perfect un résultat atteint à ce repère.',
    formulas: ['[s:Sujet] [a:will have] [v:V3] [t:by + repère futur]', '[s:Sujet] [a:will] [n:not] [a:have] [v:V3]', '[a:Will] [s:sujet] [a:have] [v:V3] ?'],
    important: ['Have ne devient jamais has après will.', 'By Friday comprend l’idée « d’ici vendredi » ou « au plus tard vendredi ».', 'By the time introduit généralement un présent dans la proposition de temps.'],
    exception: 'Will finish by Friday convient aussi pour annoncer une échéance. Will have finished by Friday adopte le point de vue de vendredi et présente le résultat accompli.',
    error: ['She’ll have wrote the report by Friday.', 'She’ll have written the report by Friday.', 'Après have, il faut V3 written.'],
    hint: 'Imagine que tu te transportes à l’échéance. Qu’est-ce qui sera déjà terminé ?',
    source: ['toolkit', 'tenses-pdf'],
  }, `
    By Friday, we’ll have finished the repairs.|D’ici vendredi, nous aurons terminé les réparations.|Le résultat sera acquis à l’échéance.
    Will you have paid the fee by noon?|Auras-tu payé les frais d’ici midi ?|Will seul s’inverse et paid est le participe.
    They won’t have arrived by six.|Ils ne seront pas arrivés avant six heures.|La négation porte sur l’accomplissement à cette heure.
    He’ll have left by the time the guests arrive.|Il sera déjà parti quand les invités arriveront.|Arrive est au présent après by the time.
    By the end of the month, I’ll have read all five chapters.|D’ici la fin du mois, j’aurai lu les cinq chapitres.|Le perfect simple met en avant le total accompli.
  `, `
    « By Friday, she will have ___ the tickets. » (buy)|bought|Bought est V3 de buy.|buy|buying
    « By the time they ___, we’ll have eaten. »|arrive|La proposition temporelle prend le présent.|will arrive|would arrive
    « Will she ___ the form by tonight? » (send, future perfect)|have sent|Have suivi de V3 complète will.|has sent|have send
    « We ___ finished by nine. » Écris une négation au future perfect.|won't have|Will not se contracte avant have.|won't has|will not be
    Quel repère exprime une échéance ?|by noon|By indique jusqu’à quand on peut atteindre le résultat.|since noon|for noon
  `, `
    « By sunrise, they will have ___ the bridge. » (cross)|crossed|Crossed est le participe régulier.
    « He’ll have ___ by the time we arrive. » (leave)|left|Left est V3 de leave.
    « ___ you have finished by Thursday? »|Will|Will commence la question.
    « We won’t ___ seen the result by then. »|have|Après will, have reste en V1.
    « By the end of the course, I ___ four essays. » (write, future perfect)|will have written|Le perfect présente le total atteint à la fin.
  `, `
    Corrige « She’ll has sold the car by May. »|She'll have sold the car by May.|Le modal impose la base have.|She will have sold the car by May.
    Interroge « They will have booked the room by Friday. »|Will they have booked the room by Friday?|Seul will s’inverse avec they.
    Traduis « J’aurai terminé avant midi. » avec before.|I will have finished before noon.|Le perfect exprime l’achèvement avant midi.|I'll have finished before noon.
    Mets au négatif « They will have left by six. »|They won't have left by six.|Won’t nie l’accomplissement avant l’heure donnée.|They will not have left by six.
    Traduis « D’ici octobre, nous aurons déménagé. »|By October, we will have moved.|By October fixe l’échéance et moved est V3.|By October, we'll have moved.|We will have moved by October.|We'll have moved by October.
  `),
  lesson({
    id: 'future-perfect-continuous', module: 'future', title: 'Future perfect continuous et durée à venir', level: 'B2',
    objective: 'Mesurer la durée d’une activité du point de vue d’un repère futur.',
    explanation: 'Will have been suivi de V-ing sert à mesurer depuis combien de temps une activité aura duré à un moment futur. Il convient à une période de travail, d’entraînement ou de voyage qui se prolonge jusqu’à ce repère, ou juste avant. Le future perfect simple présente souvent un résultat achevé ou un état. Le continu met en relief le temps passé à agir.',
    formulas: ['[s:Sujet] [a:will have been] [v:V-ing] [t:for + durée]', '[s:Sujet] [a:will] [n:not] [a:have been] [v:V-ing]', '[a:Will] [s:sujet] [a:have been] [v:V-ing] ?'],
    important: ['By + repère futur fixe le point de vue. For + durée mesure le temps écoulé jusqu’à ce point.', 'Le groupe will have been reste identique avec tous les sujets.', 'Dans une question, will seul se déplace avant le sujet.'],
    exception: 'Un état durable se met souvent au simple, comme By June, we’ll have known each other for ten years.',
    error: ['By June, I’ll have been work here for a year.', 'By June, I’ll have been working here for a year.', 'Been est suivi de working au future perfect continuous.'],
    hint: 'Cherche deux repères. « À partir de quand je regarde ? » et « Depuis combien de temps ? »',
    source: ['toolkit', 'tenses-pdf'],
  }, `
    By June, I’ll have been working here for a year.|En juin, cela fera un an que je travaille ici.|June donne le repère futur et for a year mesure la durée.
    At five, we’ll have been driving for six hours.|À cinq heures, cela fera six heures que nous roulons.|L’activité est mesurée jusqu’à cinq heures.
    Will you have been teaching for ten years by then?|À ce moment-là, cela fera-t-il dix ans que tu enseignes ?|On questionne la durée à cette date.
    We won’t have been waiting long by then.|À ce moment-là, nous n’attendrons pas depuis longtemps.|Won’t nie une longue attente à ce repère.
    By July, I’ll have written ten reports.|D’ici juillet, j’aurai écrit dix rapports.|Le perfect simple présente un résultat chiffré.
  `, `
    « By May, she ___ here for six years. » Pour insister sur l’activité.|will have been teaching|Le perfect continu mesure la durée jusqu’à mai.|will been teaching|will have been teach
    « We will have been cycling ___ two hours by noon. »|for|Two hours est une durée.|since|by
    « ___ they have been working for five hours by six? »|Will|Will s’inverse pour la question.|Have|Do
    « He will have been ___ since dawn. » (drive)|driving|Been est suivi de V-ing.|driven|drive
    « By December, I ___ exactly four books. » Pour un total.|will have read|Le perfect simple présente le total achevé.|will have been reading|will have reading
  `, `
    « At four, I will have ___ waiting for an hour. »|been|Le futur perfect continu utilise will have been.
    « By midnight, we ___ for ten hours. » (travel, future perfect continuous)|will have been travelling|La durée est mesurée jusqu’à minuit.|will have been traveling
    « She will have been working ___ three weeks by then. »|for|For introduit la durée.
    « Will you have been ___ for long by then? » (drive)|driving|Le verbe se met en -ing.
    « By 2028, we ___ each other for ten years. » (know, future perfect simple)|will have known|Know est un état et emploie ici le simple.
  `, `
    Corrige « I’ll have been learn English for two years by May. »|I'll have been learning English for two years by May.|Il faut learning après will have been.|I will have been learning English for two years by May.
    Interroge « They will have been walking for an hour by noon. »|Will they have been walking for an hour by noon?|Will passe devant they.
    Traduis « À midi, cela fera deux heures que nous attendons. »|At noon, we will have been waiting for two hours.|At noon fixe le repère et for two hours donne la durée.|At noon, we'll have been waiting for two hours.|By noon, we will have been waiting for two hours.|By noon, we'll have been waiting for two hours.
    Mets au négatif « She will have been working for long by then. »|She won't have been working for long by then.|La négation s’attache à will.|She will not have been working for long by then.
    Traduis « En mai, cela fera un an qu’il étudie ici. »|By May, he will have been studying here for a year.|Le futur perfect continu mesure la durée jusqu’en mai.|By May, he'll have been studying here for a year.|In May, he will have been studying here for a year.
  `),
  lesson({
    id: 's-spelling-sound', module: 'conjugation', title: 'Écrire et prononcer la terminaison -s', level: 'B1',
    objective: 'Accorder le verbe et prononcer la terminaison sans ajouter de syllabe inutile.',
    explanation: 'Le -s ou -es apparaît notamment au présent simple à la troisième personne du singulier et au pluriel de nombreux noms. Pour sa prononciation, écoute le dernier son de la base. Après un son sourd comme /k/, la terminaison vaut /s/. Après une voyelle ou une consonne sonore comme /v/, elle vaut /z/. Après un son sifflant ou chuintant, elle crée une syllabe /ɪz/.',
    formulas: ['[v:base + -s/-es] → /s/ après un son sourd hors sifflantes', '[v:base + -s/-es] → /z/ après un son sonore hors sifflantes', '[v:base + -s/-es] → /ɪz/ après /s z ʃ ʒ tʃ dʒ/'],
    important: ['Après consonne + y, écris -ies. Deux exemples sont study → studies et fly → flies.', 'Après -sh, -ch, -ss, -x et certains mots en -o, la forme écrite prend -es.', 'La lettre finale ne suffit pas. C’est le son final de la base qui décide.'],
    exception: 'Does se prononce en général /dʌz/. Says se prononce /sez/. Ces formes ne se déduisent pas en conservant la voyelle du verbe de base.',
    error: ['She fixs the bike.', 'She fixes the bike.', 'Fix prend -es et s’entend avec une syllabe finale /ɪz/.'],
    hint: 'Pose deux doigts sur ta gorge. Une vibration sur le dernier son de la base oriente souvent vers /z/. Après un sifflement, ajoute /ɪz/.',
    source: ['toolkit', 'cambridge-grammar'],
  }, `
    She reads on the train.|Elle lit dans le train.|Le /d/ sonore de read entraîne /z/.
    Omar works on Saturdays.|Omar travaille le samedi.|Le /k/ sourd de work entraîne /s/.
    The dog catches the ball.|Le chien attrape la balle.|Catch finit en /tʃ/, donc catches ajoute /ɪz/.
    She carries two bags.|Elle porte deux sacs.|Carry prend -ies après consonne + y. Après le son voyelle, la terminaison vaut /z/.
    Kim washes the dishes.|Kim fait la vaisselle.|Wash et dish finissent en /ʃ/, donc washes et dishes ajoutent /ɪz/.
  `, `
    Quel son final entends-tu dans « stops » ?|/s/|Stop se termine par le son sourd /p/.|/z/|/ɪz/
    Quel son final entends-tu dans « lives » (verbe) ?|/z/|Live se termine par le son sonore /v/.|/s/|/ɪz/
    Quel son représente la terminaison de « misses » ?|/ɪz/|Miss se termine par /s/ et prend une syllabe de plus.|/s/|/z/
    « She ___ at home. » (study)|studies|Une consonne précède -y, qui devient -ies.|studys|studyes
    « He ___ the drums. » (play)|plays|Une voyelle précède -y, donc on ajoute simplement -s.|plaies|playes
  `, `
    « The machine ___ on its own. » (stop)|stops|La 3e personne ajoute -s. Le doublement concerne notamment -ed et -ing.
    « He ___ the car at weekends. » (wash)|washes|Wash se termine par -sh et prend -es.
    Donne le son final de « moves » parmi /s/, /z/, /ɪz/.|/z/|Move se termine par /v/, un son sonore.|z
    Donne le son final de « picks » parmi /s/, /z/, /ɪz/.|/s/|Pick finit en /k/, un son sourd.|s
    Donne le son de la terminaison de « brushes » parmi /s/, /z/, /ɪz/.|/ɪz/|Brush finit en /ʃ/, donc une syllabe /ɪz/ s’ajoute.|ɪz
  `, `
    Corrige « My brother watchs football. »|My brother watches football.|Watch prend -es et la finale ajoute /ɪz/.
    Mets à la troisième personne « I carry a bag. » avec she.|She carries a bag.|Consonne + y donne -ies.
    Choisis le mot à syllabe ajoutée entre « works » et « pushes ».|pushes|Push se termine en /ʃ/ donc -es se prononce /ɪz/.
    Corrige « Ravi plaies tennis. »|Ravi plays tennis.|Après la voyelle a, on garde y et on ajoute -s.
    Mets au pluriel « the class » et écris le groupe complet.|the classes|Class prend -es, prononcé /ɪz/.
  `),
  lesson({
    id: 'ed-spelling-sound', module: 'conjugation', title: 'Écrire et prononcer la terminaison -ed', level: 'B1',
    objective: 'Former le passé régulier et choisir entre /t/, /d/ et /ɪd/.',
    explanation: 'Les verbes réguliers prennent une terminaison en -ed au prétérit et au participe passé. On entend /t/ après un son sourd autre que /t/, /d/ après un son sonore autre que /d/ et /ɪd/ après /t/ ou /d/. Le dernier groupe seul ajoute normalement une syllabe. À l’écrit, vérifie le e final, le y après consonne et le doublement éventuel de la dernière consonne.',
    formulas: ['[v:base + -ed] → /t/ après un son sourd sauf /t/', '[v:base + -ed] → /d/ après un son sonore sauf /d/', '[v:base + -ed] → /ɪd/ après /t/ ou /d/'],
    important: ['Live → lived avec un seul e. Study → studied après consonne + y.', 'Stop → stopped, et prefer → preferred parce que la dernière syllabe est accentuée.', 'Le dernier son compte, comme /f/ dans laugh → laughed.'],
    exception: 'Certains adjectifs lexicalisés ont une syllabe supplémentaire, comme a learned scholar, où learned signifie érudit. Le verbe learned garde généralement une seule syllabe.',
    error: ['She studyed for the test.', 'She studied for the test.', 'Une consonne précède y, donc on écrit -ied.'],
    hint: 'Prononce d’abord le verbe sans la terminaison. Ajoute une syllabe seulement après le son /t/ ou /d/ pour les formes verbales régulières.',
    source: ['toolkit', 'bc-grammar'],
  }, `
    We walked home.|Nous sommes rentrés à pied.|Le /k/ sourd de walk entraîne /t/.
    They played chess.|Ils ont joué aux échecs.|La voyelle finale de play entraîne /d/.
    I waited outside.|J’ai attendu dehors.|Le /t/ de wait entraîne /ɪd/.
    The team needed help.|L’équipe avait besoin d’aide.|Le /d/ de need entraîne /ɪd/.
    The driver stopped suddenly.|Le conducteur s’est arrêté brusquement.|Stop double p à l’écrit. Le son /p/ entraîne /t/.
  `, `
    Quel son termine « washed » ?|/t/|Wash finit avec /ʃ/, un son sourd.|/d/|/ɪd/
    Quel son termine « cleaned » ?|/d/|Clean finit avec /n/, un son sonore.|/t/|/ɪd/
    Quel son représente la terminaison de « started » ?|/ɪd/|Start finit avec /t/.|/d/|/t/
    Quel est le prétérit de « carry » ?|carried|Consonne + y devient -ied.|carryed|carrid
    Quel est le prétérit de « plan » ?|planned|La consonne finale double après la voyelle courte de plan.|planed|plannned
  `, `
    « She ___ at the queue. » (look, passé)|looked|Look prend le suffixe régulier -ed.
    « We ___ near the coast. » (live, passé)|lived|Live contient déjà un e final.
    Donne le son de la terminaison de « called ».|/d/|Call finit par /l/, un son sonore.|d
    Donne le son de la terminaison de « kissed ».|/t/|Kiss finit par /s/, un son sourd.|t
    Donne le son de la terminaison de « added ».|/ɪd/|Add finit par /d/ et ajoute une syllabe.|ɪd
  `, `
    Corrige « We stoped at noon. »|We stopped at noon.|Stop double le p avant -ed.
    Mets « I study Arabic. » au passé simple.|I studied Arabic.|Study change consonne + y en -ied.
    Choisis le mot à syllabe ajoutée entre « played » et « wanted ».|wanted|Want se termine par /t/, donc ajoute /ɪd/.
    Corrige « He liveed in Lille. »|He lived in Lille.|Un seul e avant d suffit.
    Choisis le mot dont la terminaison se prononce /t/ entre « worked » et « turned ».|worked|Le /k/ sourd de work entraîne /t/.
  `),
  lesson({
    id: 'ing-spelling-sound', module: 'conjugation', title: 'Écrire et prononcer la terminaison -ing', level: 'B1',
    objective: 'Former V-ing et reconnaître le son anglophone /ŋ/.',
    explanation: 'Ajoute -ing à la base verbale. Pour les formes comme making et running, applique le changement orthographique avant d’ajouter la terminaison. Dans la prononciation standard, -ing se termine par /ɪŋ/. Pour produire /ŋ/, place l’arrière de la langue contre le voile du palais et laisse l’air passer par le nez. Entraîne-toi en terminant le mot sans relâcher un /g/ distinct.',
    formulas: ['[v:base + -ing] → work → working', '[v:e muet supprimé + -ing] → make → making', '[v:consonne finale doublée + -ing] → run → running', '[v:-ie → -ying] → lie → lying'],
    important: ['Une finale consonne-voyelle-consonne double généralement quand la dernière syllabe est accentuée, comme run ou begin.', 'Les finales w, x et y ne doublent normalement pas, comme fix → fixing.', 'La finale écrite -ing ajoute une syllabe. Le son /ŋ/ est une consonne nasale.'],
    exception: 'See garde ses deux e dans seeing. Travel donne travelling en anglais britannique et traveling en anglais américain. On peut entendre /ɪn/ dans certaines variétés familières.',
    error: ['They are makeing lunch.', 'They are making lunch.', 'Le e muet de make disparaît avant -ing.'],
    hint: 'Tiens le son final de sing sans produire un nouveau son. Réutilise ce /ŋ/ dans working.',
    source: ['toolkit', 'cambridge-grammar'],
  }, `
    I’m making soup.|Je prépare de la soupe.|Make perd le e muet avant -ing.
    Leila is running late.|Leila est en retard.|Run double le n avant -ing.
    The baby is lying on a blanket.|Le bébé est allongé sur une couverture.|Lie change -ie en -y avant -ing.
    My brother is fixing his bike.|Mon frère répare son vélo.|Fix garde un seul x.
    We’re opening the shop.|Nous ouvrons le magasin.|La dernière syllabe de open n’est pas accentuée. Le n ne double pas.
  `, `
    Quelle est la forme en -ing de « write » ?|writing|Le e muet disparaît.|writeing|writting
    Quelle est la forme en -ing de « swim » ?|swimming|Le m double après une voyelle courte accentuée.|swiming|swimmeng
    Quelle est la forme en -ing de « die » ?|dying|-ie devient -y avant -ing.|dieing|diing
    Quel est le dernier son de « working » en prononciation standard ?|/ŋ/|La fin standard est nasale, sans /g/ séparé.|/n/|/g/
    Quelle est la forme en -ing de « begin » ?|beginning|La dernière syllabe est accentuée, donc le n double.|begining|beggining
  `, `
    « They are ___ the answer. » (check)|checking|Check prend -ing sans ajouter de k.
    « He is ___ the box. » (move)|moving|Le e muet est retiré.
    « I’m ___ a bag. » (carry)|carrying|Le y reste avant -ing.
    « She’s ___ to the market. » (run)|running|Le n double dans ce monosyllabe.
    « The cat is ___ in the sun. » (lie)|lying|La fin -ie devient -y.
  `, `
    Corrige « He is stoping at the shop. »|He is stopping at the shop.|Stop double son p avant -ing.|He's stopping at the shop.
    Corrige « We are seeing the sun rise. » si tu trouves une erreur dans « seeing ». Réécris la phrase complète.|We are seeing the sun rise.|See garde les deux e dans seeing.|We're seeing the sun rise.
    Réécris au présent continu « She opens the window. »|She is opening the window.|Open ne double pas n car la dernière syllabe n’est pas accentuée.|She's opening the window.
    Corrige « I’m fixxing the printer. »|I'm fixing the printer.|Le x ne double pas.|I am fixing the printer.
    Transcris seulement la terminaison usuelle de « learning » en API.|/ɪŋ/|La terminaison standard associe la voyelle /ɪ/ et la nasale /ŋ/.|ɪŋ
  `),
  lesson({
    id: 'irregular-verbs', module: 'conjugation', title: 'Verbes irréguliers et formes V1, V2, V3', level: 'B1',
    objective: 'Sélectionner la base, le prétérit ou le participe selon la structure.',
    explanation: 'La base V1 suit notamment do, did ou un modal. V2 marque le past simple affirmatif. V3 s’appelle participe passé et suit have, has ou had dans les formes perfect. Certains verbes gardent une seule forme, comme cut–cut–cut. D’autres ont V2 et V3 identiques, comme buy–bought–bought, ou trois formes distinctes, comme write–wrote–written.',
    formulas: ['[a:did/does/modal] [v:V1]', '[s:Sujet] [v:V2] [t:passé révolu]', '[s:Sujet] [a:have/has/had] [v:V3]'],
    important: ['Go → went → gone. See → saw → seen. Take → took → taken.', 'Come → came → come. Run → ran → run.', 'Read garde la même orthographe. V1 se prononce /riːd/ et V2/V3 /red/.'],
    exception: 'Get donne got au prétérit et généralement got comme participe en anglais britannique. Gotten est courant en anglais américain pour des emplois tels qu’obtenir ou devenir.',
    error: ['She has took the keys.', 'She has taken the keys.', 'Has exige le participe passé taken.'],
    hint: 'Souligne l’auxiliaire avant de conjuguer. Did appelle la première colonne et have la troisième.',
    source: ['toolkit', 'tenses-pdf', 'cambridge-grammar'],
  }, `
    I took the early train.|J’ai pris le premier train.|Took est V2 de take.
    Have you taken your medicine?|As-tu pris ton médicament ?|Have est suivi de V3 taken.
    Did she write the note?|A-t-elle écrit la note ?|Did porte le passé et write reste en V1.
    He’s already written the note.|Il a déjà écrit la note.|Written suit has, ici contracté en ’s.
    We cut the paper yesterday.|Nous avons découpé le papier hier.|Cut garde la même forme, et yesterday situe le passé.
  `, `
    « They have ___ a new route. » (choose)|chosen|Chosen est V3 de choose.|chose|choose
    « I ___ the window yesterday. » (break)|broke|Broke est V2 de break.|broken|breaking
    « Did he ___ the book? » (bring)|bring|Did emploie la base verbale.|brought|bringing
    Quel son contient « read » dans « I read it yesterday » ?|/red/|Au prétérit, read rime avec red.|/riːd/|/raɪd/
    « We have ___ three miles. » (run)|run|Run a la même V1 et V3.|ran|running
  `, `
    « I ___ two emails this morning. » (write, past simple)|wrote|Wrote est le prétérit de write.
    « Have you ___ the notice? » (see)|seen|Seen est V3.
    « She didn’t ___ any coffee. » (drink)|drink|Après didn’t, écris la base.
    « By then, he had ___ the keys. » (find)|found|Found est le participe de find.
    « They ___ the tickets on Monday. » (buy, past simple)|bought|Bought est V2, comme V3.
  `, `
    Corrige « He has went home. »|He has gone home.|Has demande V3 gone.|He's gone home.
    Transforme en question « She found the receipt. »|Did she find the receipt?|Did fait revenir found à V1.
    Transforme au passé simple « I see the ocean. »|I saw the ocean.|Saw est V2, utilisé ici dans l’affirmation passée.
    Traduis « Nous avons déjà choisi. » avec already et le perfect.|We have already chosen.|Chosen suit have et already se place entre les deux.|We've already chosen.
    Corrige « They had ate before I came. »|They had eaten before I came.|Had prend V3 eaten.|They'd eaten before I came.
  `),
];
