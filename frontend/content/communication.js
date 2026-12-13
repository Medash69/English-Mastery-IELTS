function rows(block) {
  return block.trim().split('\n').map(line => line.trim().split(' | '));
}

function lesson(unit, data) {
  return {
    ...data,
    module: 'communication',
    examples: rows(data.examples),
    exercises: data.exercises.map(block => rows(block).map(([prompt, answer, reason, alternatives]) => (
      alternatives ? [prompt, answer, reason, alternatives.split(' ~ ')] : [prompt, answer, reason]
    ))),
    source: [`unit-${unit}`, 'toolkit', ...(data.source || [])],
  };
}

export const communication = [
  lesson(1, {
    id: 'weather-web-post', title: 'Unité 1 · Parler du temps et conseiller une période de voyage', level: 'B1',
    objective: 'Décrire un climat, exprimer une préférence et rédiger une réponse courte sur un forum.',
    explanation: 'Dans un message de voyage, réponds d’abord à la question sur la période. Ajoute des raisons précises sur le temps, le coût ou la fréquentation. Utilise it is + adjectif pour le temps, comme It’s usually mild in April, ou it rains pour la pluie. Pour comparer des préférences, emploie prefer A to B et garde des formes parallèles. Un post informel peut se terminer par une formule cordiale brève.',
    formulas: ['Météo : [s:It] [v:is] [c:adverbe + adjectif] [t:in + saison/mois]', 'Préférence : [s:I] [v:prefer] [c:A] to [c:B]', 'Conseil : [c:The best time to visit] [v:is] [t:in + mois] because [c:raison]'],
    examples: `It’s usually breezy on the coast in May. | Il y a généralement un peu de vent sur la côte en mai. | Breezy décrit la météo et usually donne la tendance habituelle.
    I prefer cool evenings to hot afternoons. | Je préfère les soirées fraîches aux après-midi chauds. | To relie deux groupes nominaux comparables.
    I don’t mind walking in light rain. | Marcher sous une pluie fine ne me dérange pas. | Mind prend la forme en -ing.
    Spring is a good time to visit because the trails are quieter. | Le printemps est une bonne période pour venir parce que les sentiers sont plus calmes. | Une raison concrète accompagne le conseil.
    In August, the town gets busy, so book early. | En août, la ville se remplit, alors réserve tôt. | So relie la conséquence pratique à la situation.`,
    important: ['Dans un post, une première phrase peut répondre directement : I’d visit in May.', 'Mild, cool, damp, windy et humid décrivent des conditions différentes. Weather s’emploie en général au singulier et sans a.'],
    exception: 'The weather is… est possible pour parler explicitement de la météo. It’s… sert souvent de tournure impersonnelle, même sans avoir nommé le temps auparavant.',
    error: ['I prefer spring than summer.', 'I prefer spring to summer.', 'Le verbe prefer accepte la construction A to B.'],
    hint: 'Relis ton post en cherchant une période, la météo et une raison pratique.',
    exercises: [`Which sentence gives typical weather? | It’s usually mild in April. | Usually + adjectif décrit une tendance d’avril. | I’m mild in April. ~ It’s usually mild in April. ~ It milder April.
    I prefer walking in spring ___ hiking in midsummer. | to | Prefer A to B relie les deux activités. | than ~ for ~ to
    Which sentence politely answers “When should I visit?” | I’d recommend September because the streets are quieter. | Elle recommande un mois et justifie la recommandation. | I’d recommend September because the streets are quieter. ~ The streets are somewhere. ~ Who did you visit last year?
    We had to wait indoors because it was ___. (light rain in tiny drops) | drizzling | Drizzle indique une pluie fine. | snowing ~ drizzling ~ baking
    Choose a natural forum sign-off. | Hope that helps! | Cette clôture brève convient à une réponse informelle. | Dear Sir or Madam ~ I demand a refund ~ Hope that helps!`,
    `It’s usually ___ (wind → adjective) in March. | windy | Windy est l’adjectif qui décrit la présence de vent.
    I prefer dry days ___ humid ones. | to | To introduit le second objet de prefer.
    I don’t mind ___ (pack) a waterproof jacket. | packing | Après mind, le verbe est en -ing.
    The weather is mild ___ spring. | in | In introduit la saison.
    It gets crowded at weekends, ___ book a table early. (result) | so | So introduit le conseil qui découle de la fréquentation.`,
    `Correct: The weather are warm in September. | The weather is warm in September. | Weather est indénombrable et prend is.
    Correct: I prefer hiking than swimming. | I prefer hiking to swimming. | To relie deux formes en -ing.
    Join with because: I recommend May. The gardens are in bloom. | I recommend May because the gardens are in bloom. | Le second fait donne la raison de la recommandation.
    Use the impersonal It: The conditions are foggy this morning. | It’s foggy this morning. | It’s + adjectif exprime la météo simplement. | It is foggy this morning.
    Begin “The best time to visit”: Go in June because rooms are cheaper. | The best time to visit is in June because rooms are cheaper. | La recommandation ouvre le post, puis because introduit son motif. | The best time to visit is June because rooms are cheaper.`],
  }),
  lesson(2, {
    id: 'directions-and-texts', title: 'Unité 2 · Demander son chemin et envoyer un SMS', level: 'B1',
    objective: 'Demander un itinéraire, donner des repères successifs et rétablir les mots omis dans un message bref.',
    explanation: 'Pour demander poliment où se trouve un lieu, commence par Excuse me ou Could you tell me. Après une introduction indirecte, conserve l’ordre sujet + verbe. Pour guider, emploie des impératifs brefs, des repères visibles et des prépositions précises. Dans un SMS entre proches, il est parfois possible d’omettre un sujet et un auxiliaire qu’on devine, comme On my way. Rétablis les phrases complètes dans un contexte formel.',
    formulas: ['Question : Could you tell me where [s:lieu] [v:is]?', 'Itinéraire : [v:Go/Turn/Cross/Walk] [c:direction et repère]', 'SMS : [s:I] [a:am] on my way → On my way.'],
    examples: `Excuse me, could you tell me where the library is? | Excusez-moi, pourriez-vous m’indiquer où est la bibliothèque ? | L’introduction transforme la question en ordre indirect.
    Take the second left after the bakery. | Prends la deuxième à gauche après la boulangerie. | Le point de départ est précisé après l’instruction.
    Walk past the pharmacy and turn right at the fountain. | Passe devant la pharmacie et tourne à droite à la fontaine. | Past signifie passer devant et at marque le point où tourner.
    Running ten minutes late. | J’ai dix minutes de retard. | Le message informel omet I’m, compris par son destinataire.
    Let me know when you get there. | Préviens-moi quand tu seras arrivé. | When introduit ici l’événement futur au présent.`,
    important: ['Left et right se comprennent depuis la position de la personne qui suit le trajet.', 'Lis chaque étape comme un segment distinct. Marque une courte pause au changement d’instruction.'],
    exception: 'Where is the library? garde l’inversion si la question est directe. Dans Could you tell me where the library is?, le bloc sous where s’écrit dans l’ordre déclaratif.',
    error: ['Could you tell me where is the market?', 'Could you tell me where the market is?', 'Après where dans une question indirecte, le sujet précède is.'],
    hint: 'Donne une action et un repère par étape, puis indique de quel côté se trouve la destination.',
    exercises: [`Which indirect question is correct? | Could you tell me where the clinic is? | Where est suivi de the clinic puis is. | Could you tell me where is the clinic? ~ Could you tell me where the clinic is? ~ Could you tell me where does the clinic be?
    Go ___ the cinema, then turn right. (pass it) | past | Past indique le passage devant un repère. | onto ~ under ~ past
    Which text means “I’m on my way”? | On my way. | Dans un SMS informel, le sujet et l’auxiliaire sont compris. | On my way. ~ Away from mine. ~ Out of order.
    The lift is ___ your left. | on | On your left est le groupe idiomatique. | in ~ on ~ into
    Which direction describes moving to the other side of a street? | Cross the street. | Cross signifie traverser d’un côté à l’autre. | Walk along the street. ~ Turn at the street. ~ Cross the street.`,
    `Could you tell me how to get ___ the museum? | to | To indique la destination.
    ___ left at the roundabout. (use turn) | Turn | L’impératif commence avec la base turn.
    The café is ___ the bank. (directly facing it; use opposite) | opposite | Opposite situe le café juste en face.
    “On my way.” → I ___ on my way. (full form) | am | La forme complète rétablit l’auxiliaire.
    You’ll see the library ___ your right. | on | On your right place le lieu du côté droit.`,
    `Correct: Could you tell me where is the exit? | Could you tell me where the exit is? | Le bloc indirect prend sujet + verbe.
    Expand the text using I am: Waiting by the door. | I am waiting by the door. | Le sujet et l’auxiliaire explicites conviennent à une phrase complète. | I’m waiting by the door.
    Put the words in order: the bank / at / turn / left. | Turn left at the bank. | L’impératif ouvre la phrase et at donne le point de repère.
    Use past: Go by the café and continue straight. | Go past the café and continue straight. | Past indique que le trajet continue après le café.
    Make it indirect: Where is the main entrance? Start “Could you tell me”. | Could you tell me where the main entrance is? | Après where, conserve l’ordre de phrase déclarative.`],
  }),
  lesson(3, {
    id: 'story-informal-email', title: 'Unité 3 · Raconter un événement et montrer qu’on écoute', level: 'B1',
    objective: 'Organiser un récit oral ou un courriel amical et poser une question de suivi.',
    explanation: 'Pose la scène avec le lieu, le moment et les personnes. Utilise le past continuous pour une action en cours et le past simple pour les actions qui font avancer le récit. At first, then, a few minutes later et in the end indiquent la progression. À l’oral, une courte réaction et une question aident l’autre à poursuivre. Dans un courriel amical, une salutation simple, le récit puis un mot de fin suffisent souvent.',
    formulas: ['Arrière-plan : [s:sujet] [a:was/were] [v:V-ing] when [s:sujet] [v:prétérit]', 'Suite : [t:At first/Then/Later/In the end], [s:sujet] [v:prétérit]', 'Réaction : [c:That sounds … / Really?] + [c:question courte]'],
    examples: `I was carrying the cake when the bottom of the box gave way. | Je portais le gâteau quand le fond de la boîte a cédé. | Le past continuous plante la scène et le past simple marque l’incident.
    At first, I hoped nobody had seen it. | Au début, j’espérais que personne n’avait rien vu. | At first ouvre la réaction initiale.
    A few minutes later, the chef brought a spare cake. | Quelques minutes plus tard, le chef a apporté un gâteau de rechange. | La durée relie deux événements successifs.
    That sounds stressful! What did you do next? | Ça a l’air stressant ! Qu’as-tu fait ensuite ? | La réaction est suivie d’une question qui fait progresser le récit.
    In the end, everyone laughed about it. | Finalement, tout le monde en a ri. | In the end donne l’issue, pas juste l’heure d’un événement.`,
    important: ['Évite de commencer toutes les phrases par then. Change de repère seulement si le lecteur en a besoin.', 'Dans un courriel amical, Hi Nora et See you soon conviennent à un destinataire proche.'],
    exception: 'At the end peut situer une chose à la fin d’une activité ou d’un objet, comme at the end of the concert. In the end indique l’issue d’une situation.',
    error: ['What you did next?', 'What did you do next?', 'La question directe au passé place did avant you et garde do à la base.'],
    hint: 'Raconte en trois temps : ce qui se passait, ce qui a changé, comment cela s’est terminé.',
    exercises: [`I ___ to work when my bike chain broke. (background in progress) | was cycling | Le past continuous pose l’arrière-plan de l’incident. | was cycling ~ had cycled ~ cycle
    Which phrase introduces the outcome? | In the end | In the end présente l’issue du récit. | At first ~ In the end ~ Before that
    Your friend says, “I found a dog on the train.” What invites more detail? | Really? What happened next? | Une réaction et une question encouragent la suite du récit. | Yours faithfully. ~ Did finish the report. ~ Really? What happened next?
    Which greeting is natural for an informal email to a friend? | Hi Maya, | Hi + prénom convient au registre amical. | Hi Maya, ~ Dear Sir or Madam, ~ To the Customer Service Manager,
    We ___ the broken box when the chef walked in. (completed discovery) | found | Past simple présente l’événement achevé dans ce cadre. | find ~ found ~ have finding`,
    `I ___ (wait, past continuous) for the coach when I got a call. | was waiting | Was waiting décrit l’action interrompue.
    At ___, I didn’t understand what had happened. (initially) | first | At first donne la situation initiale.
    What did you ___ (say) next? | say | Après did, le verbe est à la base.
    In the ___, we decided to walk home. (outcome) | end | In the end introduit l’issue.
    A few minutes ___, our driver arrived. (afterwards) | later | Later situe l’événement après ce qui précède.`,
    `Correct: I was walk home when I saw the fire engine. | I was walking home when I saw the fire engine. | Was + V-ing décrit l’action en cours.
    Begin “In the end”: Eventually, we all arrived safely. | In the end, we all arrived safely. | In the end annonce le résultat final.
    Correct: What did you saw next? | What did you see next? | Did porte le temps et see revient à la base.
    Join with when: I was reading. The lights went out. | I was reading when the lights went out. | L’événement soudain arrive pendant une action en cours.
    Use an informal greeting with Hi: Dear Sir or Madam, (writing to your friend Dan) | Hi Dan, | Hi + prénom adapte le registre à la relation. | Hi Dan`],
  }),
  lesson(4, {
    id: 'invitations-arrangements', title: 'Unité 4 · Inviter, proposer un autre créneau et confirmer', level: 'B1',
    objective: 'Faire une invitation naturelle, convenir d’un rendez-vous et repérer to en parole rapide.',
    explanation: 'Commence par vérifier la disponibilité, puis propose une action ou une heure. Would you like to + base formule une invitation et How about + nom ou V-ing propose une option. Pour refuser, remercie et, si tu le souhaites, propose un autre créneau. Dans un courriel de confirmation, indique la date, l’heure et le lieu. En parole liée, le to non accentué se réduit souvent à /tə/ devant une consonne, comme to meet. L’écriture garde to.',
    formulas: ['Invitation : Would you like to [v:V1]? · Are you free [t:on + jour]?', 'Proposition : How about [v:V-ing]? · Shall we [v:V1]?', 'Confirmation : [s:We] [a:are] [v:V-ing] [t:jour/heure] [c:lieu]'],
    examples: `Would you like to try the new noodle shop? | Aimerais-tu essayer le nouveau restaurant de nouilles ? | Would you like to formule une invitation à une activité.
    That sounds great. Shall we meet at seven? | Excellente idée. On se retrouve à sept heures ? | L’accord est suivi d’une proposition d’heure.
    Thanks for asking. I can’t make Friday. How about Sunday? | Merci d’avoir proposé. Je ne peux pas vendredi. Et dimanche ? | Le refus courtois laisse une alternative.
    We’re meeting outside the library on Tuesday at six. | On se retrouve devant la bibliothèque mardi à six heures. | Le present continuous confirme un arrangement avec des détails précis.
    I’d love to come. | J’aimerais beaucoup venir. | En parole spontanée, to avant come peut se prononcer /tə/.`,
    important: ['Après How about, utilise un jour, une heure ou V-ing. Après Shall we, utilise la base sans to.', 'Le to réduit reste présent dans la structure grammaticale, même si tu l’entends peu.'],
    exception: 'Le son de to peut changer selon l’accent, le mot qui suit et l’accentuation. La forme forte /tuː/ est possible quand le mot est mis en relief.',
    error: ['How about to meet after work?', 'How about meeting after work?', 'How about prend V-ing quand la proposition contient une action.'],
    hint: 'Termine le courriel en relisant les trois informations à confirmer : jour, heure et lieu.',
    exercises: [`Would you like ___ me for lunch? | to join | Would you like prend to + base dans une invitation. | joining ~ to join ~ join
    Which response declines and offers an alternative? | I can’t make Thursday. How about Friday? | Elle écarte le premier créneau et en propose un autre. | Thursday is fine. ~ I’m meeting you on Thursday. ~ I can’t make Thursday. How about Friday?
    How about ___ by the river? | meeting | How about sélectionne V-ing quand il est suivi d’une action. | meeting ~ to meet ~ meet
    In fast speech, the unstressed to in “to meet” often sounds like ___. | /tə/ | To est souvent réduit devant le son consonne /m/. | /tʃ/ ~ /tə/ ~ /taɪm/
    Which confirmation includes a day, time and meeting point? | See you on Saturday at two outside the gallery. | Les trois détails permettent de retrouver l’autre personne. | See you sometime. ~ See you outside. ~ See you on Saturday at two outside the gallery.`,
    `Shall we ___ (meet) at the station? | meet | Shall we prend un infinitif nu.
    Are you free ___ Wednesday? | on | On précède le jour.
    Would you like ___ (come) to a talk? | to come | Would you like suivi d’une activité prend to + base.
    I can’t ___ it tonight. (use make) | make | Can’t make it indique une indisponibilité.
    How about ___ (try) the earlier train? | trying | Le verbe prend -ing après How about.`,
    `Correct: Would you like coming to dinner? (invitation) | Would you like to come to dinner? | Pour inviter à cette action, emploie to come.
    Correct: Shall we to meet at five? | Shall we meet at five? | Le modal shall est suivi de la base sans to.
    Use How about + -ing: Why don’t we meet at the station? | How about meeting at the station? | La suggestion passe de l’ordre interrogatif au gérondif.
    Confirm with present continuous: We plan to meet at noon on Friday. Start “We’re”. | We’re meeting at noon on Friday. | Le present continuous est adapté à un rendez-vous confirmé. | We are meeting at noon on Friday.
    Correct: See you in Saturday at six. | See you on Saturday at six. | On introduit le jour et at marque l’heure.`],
  }),
  lesson(5, {
    id: 'minimalism-and-complaint', title: 'Unité 5 · Décrire un objet, raconter un changement et écrire une réclamation', level: 'B2',
    objective: 'Expliquer un mot inconnu, écrire un court blog sur ses habitudes et demander une solution au service client.',
    explanation: 'Quand un mot manque, décris la fonction, la forme ou la matière de l’objet : it’s a tool for…, it’s made of…, it’s used to…. Dans un blog sur le minimalisme, compare avant et maintenant avec used to et now, puis donne un résultat concret. Pour une réclamation, indique la commande et la date de livraison, décris l’objet puis les défauts observés, et demande un remboursement ou un échange. Une demande avec Could you please… rend l’attente précise et polie.',
    formulas: ['Fonction : It’s [c:a tool for] [v:V-ing] · It’s used to [v:V1]', 'Blog : [s:I] used to [v:V1]. [t:Now], [s:I] [v:présent simple].', 'Réclamation : I’m writing about [c:item/order]. Could you please [v:V1] [c:solution]?'],
    examples: `It’s a small metal clip for holding loose papers together. | C’est une petite pince en métal qui maintient des feuilles ensemble. | Fonction et matière donnent assez d’indices pour comprendre l’objet.
    I used to buy too many gadgets, but now I save up for useful equipment. | J’achetais trop de gadgets, mais maintenant j’économise pour du matériel utile. | Used to et now opposent deux habitudes. Gadgets se compte, equipment est indénombrable.
    I decided to keep only a few possessions. As a result, my desk is less cluttered. | J’ai décidé de ne garder que quelques affaires. Mon bureau est donc moins encombré. | Le résultat rend le changement concret. Possessions et cluttered illustrent la formation des mots.
    I am writing about a compact grey metal lamp from order NL-204. | Je vous écris à propos d’une lampe compacte en métal gris de la commande NL-204. | Le début donne une référence utile et décrit l’objet.
    The switch is loose and the cable is damaged. Could you please issue a refund? | L’interrupteur est desserré et le câble est endommagé. Pourriez-vous procéder à un remboursement ? | Deux défauts observables conduisent à une demande précise.`,
    important: ['Pour le blog, combine deux termes d’argent, deux quantifieurs et deux mots formés par suffixe. Exemple de choix : save up, afford, a few, too much, decision, useful.', 'Pour la réclamation, sépare les deux problèmes. Ajoute une cause et une conséquence avec because et as a result dans des constructions distinctes.'],
    exception: 'Dans la correspondance britannique, Yours faithfully suit généralement une salutation sans nom. Si tu connais le nom de la personne, Yours sincerely convient. Kind regards est aussi courant dans les courriels de service.',
    error: ['I want you to give back my money now.', 'Could you please issue a refund?', 'La formule précise la solution demandée avec le registre du service client.'],
    hint: 'Si le service client ne peut pas identifier la commande et agir après le premier courriel, ajoute les informations manquantes.', source: ['homework'],
    exercises: [`What describes an object’s function? | It’s used to measure distance. | Used to décrit ici l’usage d’un objet au passif. | It measures to distance. ~ It’s used to measure distance. ~ It used measuring distance.
    Which opening helps the service team locate your purchase? | I am writing about order NL-204, delivered on 6 May. | Le numéro et la date rendent la commande identifiable. | I’m writing about things you sell. ~ Hi, I received stuff. ~ I am writing about order NL-204, delivered on 6 May.
    I used to spend too ___ money on gadgets. | much | Money est indénombrable. | much ~ many ~ a few
    Which adjective contains a suffix meaning “having a useful quality” in this word? | useful | -ful forme useful à partir de use. | use ~ useful ~ using
    Which request is most appropriate in a formal complaint? | Could you please send a replacement? | Elle demande une action précise dans un registre courtois. | Send another one right now. ~ Give me my thing. ~ Could you please send a replacement?`,
    `It’s a device for ___ (open) jars. | opening | For est une préposition et appelle V-ing.
    I’m saving ___ for a sturdy desk. (putting money aside) | up | Save up exprime le fait d’économiser en vue d’un achat.
    The package arrived yesterday. As a ___, the return period has already started. | result | As a result relie la conséquence à la phrase précédente.
    Dear Sir or Madam, … Yours ___, (traditional British closing) | faithfully | Yours faithfully convient au destinataire inconnu dans cette convention.
    This ___ (decide + suffix; noun) helped me spend less. | decision | Decision est le nom qui correspond à decide.`,
    `Start “It’s used”: You open jars with this tool. | It’s used to open jars. | Used to + base indique la fonction de l’outil. | It is used to open jars.
    Correct: I used to buying too many clothes. | I used to buy too many clothes. | Used to + base exprime ici une ancienne habitude.
    Correct the punctuation using two sentences: The lid is cracked, it can’t seal. | The lid is cracked. It can’t seal. | Un point sépare les deux phrases autonomes. | The lid is cracked. It cannot seal.
    Begin “Could you please”: Please replace the lamp. | Could you please replace the lamp? | Le modal ouvre une demande polie et replace reste à la base.
    Use because: I cannot charge the lamp. The cable is damaged. | I cannot charge the lamp because the cable is damaged. | Because introduit le défaut qui explique le problème. | I can’t charge the lamp because the cable is damaged.`],
  }),
  lesson(6, {
    id: 'character-family-news', title: 'Unité 6 · Caractère, famille et réactions aux nouvelles', level: 'B2',
    objective: 'Décrire un proche, annoncer une nouvelle récente et réagir de façon appropriée.',
    explanation: 'Décris les traits de caractère avec un adjectif et un exemple, ou compare deux personnes avec as…as. Apprends les opposés en paire, comme patient/impatient, organised/disorganised et reliable/unreliable. Pour annoncer un fait récent sans date terminée, utilise souvent le present perfect avec just ou already entre le premier auxiliaire et le participe. Yet se place généralement à la fin d’une question ou d’une négation. Réagis selon la nouvelle puis pose une question brève. Une variation de hauteur peut rendre l’intonation plus expressive.',
    formulas: ['Comparaison : [s:sujet] [v:be] as [c:adjectif] as [c:référence]', 'Nouvelle récente : [s:sujet] [a:have/has] [t:just/already] [v:V3]', 'À ce stade : [a:Have/Has] [s:sujet] [v:V3] [t:yet]?'],
    examples: `My stepbrother is as patient as my aunt. | Mon demi-frère par alliance est aussi patient que ma tante. | Les deux as encadrent l’adjectif, et stepbrother indique un lien familial par alliance.
    My cousin is reliable. She always keeps her promises. | Ma cousine est fiable. Elle tient toujours ses promesses. | Un comportement concret illustre le trait de caractère.
    Guess what! I’ve just passed my driving test. | Devine quoi ! Je viens de réussir mon permis. | Just se place après have pour une nouvelle très récente.
    Have they confirmed the date yet? | Ont-ils déjà confirmé la date ? | Yet à la fin demande si l’événement attendu a eu lieu.
    I’m sorry to hear that. Is your brother feeling better? | Je suis désolé d’apprendre ça. Ton frère va-t-il mieux ? | La réaction empathique est suivie d’une question adaptée.`,
    important: ['Dans Just passed my exam! sur un réseau social, I’ve est implicite. Dans un texte complet, écris I’ve just passed my exam.', 'Les préfixes im-, dis- et un- ne sont pas interchangeables. Apprends les formes attestées, même si tu comprends déjà leur sens.'],
    exception: 'En anglais américain informel, on entend souvent I just passed. Garde le prétérit avec une date passée terminée comme I passed last Thursday.',
    error: ['I have passed just my exam.', 'I have just passed my exam.', 'Just se place ici entre have et le participe, pour indiquer que la réussite est toute récente.'],
    hint: 'Pour une nouvelle, essaie trois temps : annonce brève, réaction adaptée, question de suivi.',
    exercises: [`Nora hasn’t replied ___. We’re still waiting. | yet | Yet à la fin de la négation marque une action attendue. | already ~ yet ~ yesterday
    Which reply fits “My aunt has won an award”? | That’s wonderful news! What was the award for? | La réponse félicite et demande un détail. | Never mind, better luck next time. ~ I’m sorry to hear that. ~ That’s wonderful news! What was the award for?
    Which is the usual opposite of patient? | impatient | Im- forme le contraire attesté de patient. | impatient ~ dispatient ~ unpatient
    My parents’ siblings are my ___. | aunts and uncles | Aunts and uncles nomme les sœurs et frères des parents. | cousins ~ aunts and uncles ~ nieces and nephews
    Which sentence presents a recent announcement without a finished past date? | I’ve just received an offer! | Just + present perfect convient à une nouvelle liée au présent. | I’ve received an offer last week. ~ I’ll have received an offer yesterday. ~ I’ve just received an offer!`,
    `She has ___ sent the photos, earlier than expected. (use already) | already | Already présente un résultat déjà atteint.
    My uncle is as talkative ___ my dad. | as | Le second as introduit la personne de référence.
    He is often late and misses messages. He is ___ (opposite of reliable). | unreliable | Un- forme ici le contraire de reliable.
    I ___ (meet, past simple) my cousins last Sunday. | met | Last Sunday situe la rencontre à une date passée terminée.
    They haven’t told us the result ___. (at this point) | yet | Yet se place en fin de phrase dans ce contexte négatif.`,
    `Correct: She has passed already her exam. | She has already passed her exam. | Already entre has et passed porte sur la réalisation. | She’s already passed her exam. ~ She has passed her exam already.
    Correct: My cousin is as confident than her sister. | My cousin is as confident as her sister. | La comparaison d’égalité emploie as de chaque côté de l’adjectif.
    Use yet in a question: Has Noor found a flat? | Has Noor found a flat yet? | Yet à la fin demande si l’étape attendue a été franchie.
    Add a supportive opening “I’m sorry to hear that” to this question: Are you feeling better? | I’m sorry to hear that. Are you feeling better? | La première phrase montre l’empathie, puis vient la question de suivi. | I am sorry to hear that. Are you feeling better?
    Correct: I’ve visited my uncle last weekend. | I visited my uncle last weekend. | Last weekend impose un cadre passé terminé, bien rendu par le past simple.`],
  }),
  lesson(7, {
    id: 'hotel-notes-paraphrasing', title: 'Unité 7 · Arriver à l’hôtel, laisser une note et reconnaître une reformulation', level: 'B1',
    objective: 'Gérer l’arrivée à l’hôtel, comprendre une note courte et faire correspondre deux formulations de sens équivalent.',
    explanation: 'À la réception, dis que tu as une réservation et donne le nom sous lequel elle a été faite. Demande ensuite les renseignements utiles sur le départ, le petit-déjeuner ou les bagages. Dans une note informelle, indique le lieu, l’heure et l’action attendue, même si certains mots grammaticaux restent implicites. Une reformulation conserve les détails importants et peut changer la voix, le vocabulaire ou l’ordre des idées. Cette compétence aide à reconnaître la même information dans un texte IELTS.',
    formulas: ['Arrivée : I’d like to check in. I have a booking under [c:nom].', 'Renseignement : Could you tell me when [s:service] [v:starts/ends]?', 'Note : [c:lieu] + [t:heure] + [v:action attendue]'],
    examples: `Hello. I’d like to check in. The booking is under Noor Aziz. | Bonjour. Je voudrais récupérer ma chambre. La réservation est au nom de Noor Aziz. | Check in annonce l’arrivée et under introduit le nom.
    Could you tell me when breakfast ends? | Pourriez-vous m’indiquer quand le petit-déjeuner se termine ? | La question indirecte garde le sujet avant ends.
    Is there somewhere we can leave our luggage? | Y a-t-il un endroit où laisser nos bagages ? | Somewhere annonce un lieu sans le désigner.
    At the bus stop. Back at six. Please bring the room key. | À l’arrêt de bus. De retour à six heures. Apporte la clé de la chambre, s’il te plaît. | La note abrège des informations comprises tout en gardant l’action explicite.
    The room rate includes breakfast. Breakfast is included in the room rate. | Le prix de la chambre comprend le petit-déjeuner. Le petit-déjeuner est compris dans le prix de la chambre. | Le passage de l’actif au passif conserve le sens.`,
    important: ['Check in et check out sont des verbes à particule. Check-in et checkout peuvent servir de noms, selon les conventions de l’établissement.', 'Pour vérifier une paraphrase, compare surtout les nombres, les dates, les personnes et la portée de la négation.'],
    exception: 'Dans une note à un inconnu ou un hôtel, garde une consigne complète et polie si une abréviation peut empêcher de comprendre. On peut dire booking ou reservation.',
    error: ['What time we have to check out?', 'What time do we have to check out?', 'Dans une question directe avec have to, do vient avant le sujet.'],
    hint: 'Repère l’action principale, puis vérifie que la note ou la paraphrase garde le même qui, quand et où.',
    exercises: [`Which phrase gives the reservation name? | The room is booked under Rahman. | Under introduit le nom associé à la réservation. | The room is booked under Rahman. ~ The room is above Rahman. ~ Rahman booked below the room.
    What does “Lunch is included in the room rate” mean? | The room price covers lunch. | Covers reformule is included sans changer le repas ou le prix. | Lunch costs extra. ~ The room price covers lunch. ~ The room price covers dinner.
    Which sentence is a natural question about departure? | What time do we have to check out? | Do forme une question directe avec have to, et check out signifie rendre la chambre. | What time we check in? ~ What time do we have to check in? ~ What time do we have to check out?
    A note says “Back at seven”. When will the writer return? | at seven | La note omet I’ll be et conserve l’heure du retour. | at seven ~ before six ~ at eight
    Could we leave our ___ here after check-out? | luggage | Luggage désigne l’ensemble des bagages et reste indénombrable. | luggages ~ luggage ~ a luggage`,
    `I’d like to check ___, please. (arriving) | in | Check in désigne la formalité d’arrivée.
    Could you tell me where the lift ___? | is | La question indirecte conserve l’ordre sujet + verbe.
    The booking is ___ the name Diaz. | under | Under introduit le nom de la réservation.
    “Back by six” means no later ___ six. | than | No later than reformule la limite introduite par by.
    They’ve left the room. They’ve checked ___. | out | Check out désigne le départ officiel de la chambre.`,
    `Correct: Could you tell me when does breakfast start? | Could you tell me when breakfast starts? | Dans la question indirecte, breakfast précède starts sans does.
    Begin “I’d like to”: I want to check in. | I’d like to check in. | Would like rend la demande polie. | I would like to check in.
    Expand the note using I’ll: Back at six. | I’ll be back at six. | La phrase complète rétablit le sujet, l’auxiliaire et be. | I will be back at six.
    Paraphrase in the passive: The room price includes breakfast. Start “Breakfast”. | Breakfast is included in the room price. | Le passif conserve le service inclus et le prix de référence.
    Correct: May I leave my luggages here? | May I leave my luggage here? | Luggage est indénombrable et garde cette forme.`],
  }),
];
