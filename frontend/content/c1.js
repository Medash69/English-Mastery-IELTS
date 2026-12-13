function rows(block) {
  return block.trim().split('\n').map(line => line.trim().split(' | '));
}

function lesson(data) {
  const examples = rows(data.examples);
  return {
    ...data,
    module: 'c1',
    level: 'C1',
    examples: examples.map(([sentence, translation, reason]) => [sentence, translation, reason]),
    english: {
      ...data.english,
      examples: examples.map(([sentence, , , reason]) => [sentence, reason]),
    },
    exercises: data.exercises.map(block => rows(block).map(([prompt, answer, reason, alternatives]) =>
      alternatives ? [prompt, answer, reason, alternatives.split(' ~ ')] : [prompt, answer, reason])),
  };
}

export const additionalSources = {
  'ang-conditionals': ['ANGLAIS · Conditional 1, Conditional 2 et conditional-sentences_all_types', 'local'],
  'ang-inversion': ['ANGLAIS · Past Perfect HARDLY… WHEN / NO SOONER… THAN, corrigé et fiche illustrée', 'local'],
  'ang-tenses': ['ANGLAIS · Tableau des temps et fiche t24', 'local'],
  'ang-verb-patterns': ['ANGLAIS · Gerunds and Infinitives Verb List et fiches GI001 à GI003', 'local'],
  'ang-academic-lexis': ['ANGLAIS · IELTS Academic Vocabulary List', 'local'],
  'ang-speaking': ['ANGLAIS · Guide de vocabulaire oral et 42 sujets de Speaking Part 1', 'local'],
  'ang-reading': ['ANGLAIS · Reading B2 et TikTok & Teen Safety', 'local'],
  'ang-listening': ['ANGLAIS · Fiche-réponse et deux entraînements Listening avec audio', 'local'],
  'img-grammar': ['img-test · Photographies de questions de grammaire (Edumonde)', 'local'],
  'img-reading': ['img-test · Photographies de compréhension écrite A1 à C1 (Edumonde)', 'local'],
};

export const c1 = [
  lesson({
    id: 'c1-conditional-inversion', title: 'Inversion dans les conditionnelles',
    objective: 'Passer de if à une ouverture formelle et choisir le modal qui traduit le résultat envisagé.',
    explanation: 'Une condition formelle peut commencer par had, were ou should, suivis du sujet. Had + participe passé imagine un passé différent. Were + sujet + to + base présente une possibilité distante et were + sujet + attribut décrit un état hypothétique. Should + sujet + base présente une éventualité. Dans la principale, would présente le résultat attendu dans ce scénario, could une possibilité ou une capacité, et might une issue incertaine. Have + participe passé situe la conséquence dans le passé.',
    formulas: ['[a:Had] [s:sujet] [v:participe passé], [s:sujet] [a:modal + have] [v:participe passé]', '[a:Were] [s:sujet] to [v:base], [s:sujet] [a:modal] [v:base]', '[a:Should] [s:sujet] [v:base], [v:impératif]'],
    examples: `Had the printer arrived on Tuesday, we might have finished the posters by Friday. | Si l’imprimante était arrivée mardi, nous aurions peut-être terminé les affiches vendredi. | Had ouvre la condition passée. Might précise le degré de certitude. | Had opens the past condition. Might marks the outcome as uncertain.
    Should the lift stop between floors, use the intercom. | Si l’ascenseur s’arrête entre deux étages, utilisez l’interphone. | Should signale une éventualité dans une consigne. | Should presents a contingency in an instruction.
    Were the lease cheaper, the gallery could stay open. | Si le bail coûtait moins cher, la galerie pourrait rester ouverte. | Were précède le sujet et son attribut cheaper. | Were comes before the subject and its complement cheaper.
    Were the board to approve the plan, work would begin in May. | Si le conseil approuvait le projet, les travaux commenceraient en mai. | Were to présente le vote comme hypothétique. | Were to frames the vote as hypothetical.
    Had the route not changed, the stop would still be outside the library. | Si le trajet n’avait pas changé, l’arrêt serait toujours devant la bibliothèque. | La condition passée a un effet présent. | The past condition has a present consequence.`,
    important: ['Place not après le sujet dans une condition inversée négative.', 'Choisis le temps de la conséquence en observant ses propres repères.'],
    exception: 'Dans le registre courant, la condition en if est plus naturelle dans de nombreux échanges. Should en tête convient surtout aux consignes et aux courriers formels.',
    error: ['If had they tested it, the fault might have appeared.', 'Had they tested it, the fault might have appeared.', 'L’inversion en had remplit déjà le rôle de if.'],
    hint: 'Commence par distinguer une éventualité, un état hypothétique et un passé imaginaire.',
    english: {
      title: 'Inverted conditionals',
      objective: 'Open a formal conditional without if and choose the modal for the intended outcome.',
      explanation: 'Formal conditionals can begin with had, were or should before the subject. Had takes a past participle and imagines a different past. Were to takes a base verb and frames a remote possibility. Were can also introduce a hypothetical state. Should plus the base form presents a contingency. In the result clause, would presents an expected result, could a possible outcome or ability, and might uncertainty. A modal followed by have and a past participle places the result in the past.',
      important: ['Place not after the subject in a negative inverted condition.', 'Use the result clause’s own time cues to choose its verb form.'],
      exception: 'If is more natural in many everyday exchanges. Initial should is particularly common in instructions and formal correspondence.',
      error: ['If had they tested it, the fault might have appeared.', 'Had they tested it, the fault might have appeared.', 'Inverted had already introduces the conditional clause.'],
      hint: 'First distinguish a contingency, a hypothetical state and an unreal past.',
    },
    source: ['ang-conditionals', 'img-grammar', 'bc-mixed'],
    exercises: [
      `___ the grant to be withdrawn, the lab would lose two posts. | Were | Were + sujet + to présente une hypothèse distante. | Were ~ Had ~ Should
      ___ our insurer request a copy, please send the signed version. | Should | Should introduit l’éventualité qui déclenche une consigne. | Were ~ Had ~ Should
      ___ the alarm been audible, the caretaker could have responded. | Had | Been est un participe passé. Had ouvre la condition. | Should ~ Had ~ Were
      Which completion gives an uncertain outcome in the past? Had either witness stayed, the ruling ___. | might have changed | Might indique l’incertitude et have changed situe le résultat dans le passé. | might change ~ would change ~ might have changed
      Choose the standard negative inverted condition. | Had they not agreed | Not suit le sujet dans cette inversion. | Had not they agreed ~ Had they not agreed ~ Had they did not agree
      Which clause describes a hypothetical present state? | Were the studio quieter | Quieter est l’attribut associé à were. | Should the studio close ~ Had the studio closed ~ Were the studio quieter
      Were the path to reopen, the reserve ___ at weekends again. | could admit visitors | Could + base situe une possibilité dans le futur envisagé. | had admitted visitors ~ could admit visitors ~ admits visitors every weekend
      Should your card ___, call the number printed on it. | fail | Should se construit avec la base verbale. | failure ~ fail ~ failed
      Which alternative preserves the openness of “If you have any queries”? | Should you have any queries | Should présente ici une éventualité polie. | Had you had any queries ~ Were you to have had any queries ~ Should you have any queries
      Had the footbridge remained open, we ___ the village now. | could reach | Now place la conséquence au présent. | had reached ~ could have reached yesterday ~ could reach`,
      `Complete the inverted condition: ___ the tank leaked overnight, the floor would be wet now. (if + past perfect) | Had | Had précède le sujet et le participe leaked.
      Complete the formal contingency: ___ a vacancy arise, send me an email. | Should | Arise reste à la base après should.
      If the terms were clearer → ___ the terms clearer. | Were | Déplace were devant le sujet sans modifier clearer.
      Complete the verb: Were the council to ___ (revise) the rules, businesses would need time to adapt. | revise | Après to, emploie la base verbale.
      We can only speculate: Had the trial gone ahead, it ___ (might / expose) the problem last winter. | might have exposed | Last winter situe l’issue possible dans le passé.
      Had we ___ (not receive) the keys, we would have slept elsewhere. | not received | Not précède received et suit le sujet.
      If you should misplace it → ___ you misplace it. | Should | L’auxiliaire should passe devant le sujet.
      Had the driver ___ (see) the lane closure, she would have turned left. | seen | Après had, le participe irrégulier de see est seen.
      If the equipment were to break → ___ the equipment to break. | Were | Were ouvre l’hypothèse distante.
      Had both doors ___ (lock, passive), the crew might have been trapped. | been locked | Been locked construit le passif du past perfect.`,
      `Start with Had: If the courier had arrived yesterday, we would have signed the form. | Had the courier arrived yesterday, we would have signed the form. | Enlève if et place had devant le sujet. | Had the courier arrived yesterday, we'd have signed the form.
      Start with Should: If you encounter a delay, contact dispatch. | Should you encounter a delay, contact dispatch. | Should conserve le caractère éventuel de la condition.
      Start with Were: If the clinic were closer, more people could attend. | Were the clinic closer, more people could attend. | Were précède the clinic et conserve closer.
      Rewrite with if: Had the bell not rung, the class would have continued. | If the bell had not rung, the class would have continued. | Avec if, le sujet revient devant had. | If the bell hadn't rung, the class would have continued.
      Correct the condition: Should you need to cancel, you please inform the office. Give the condition only. | Should you need to cancel | La condition exprimant l’éventualité se termine à cancel.
      Replace might solve with an uncertain past outcome: Had they acted earlier, they ___. (solve it) | might have solved it | Le modal perfect combine might + have + solved.
      Start with Were: If the port were to close, ships would divert north. | Were the port to close, ships would divert north. | Were précède son sujet et to close reste en place.
      Start with Had: If the team had not kept a copy, the data would be lost now. | Had the team not kept a copy, the data would be lost now. | Not suit le sujet. Le résultat garde son repère présent.
      Correct the opening only: Were to the ticket price rise, demand would fall. | Were the ticket price to rise | La séquence est were + sujet + to + base.
      Express a possible past result: Had the leak been detected sooner, the damage ___ (could / prevent, passive). | could have been prevented | Après could, have been + participe place le passif dans le passé.`,
    ],
  }),
  lesson({
    id: 'c1-emphatic-inversion', title: 'Inversion emphatique et succession immédiate',
    objective: 'Souligner une rareté, une restriction ou deux événements rapprochés en choisissant l’inversion adaptée.',
    explanation: 'Un adverbe négatif ou restrictif en tête déclenche souvent l’inversion sujet–auxiliaire dans sa proposition. Si elle n’a aucun auxiliaire, ajoute do, does ou did et remets le verbe à la base. Quand Not until ou Only after introduisent un complément ou une subordonnée, l’inversion se trouve dans la principale. Dans le récit, Hardly/Scarcely had … when et No sooner had … than indiquent que le second événement suit le premier presque aussitôt.',
    formulas: ['Little / Rarely [a:do/does/did] [s:sujet] [v:base]', 'Only after [t:condition] [a:auxiliaire] [s:sujet] [v:verbe]', 'Hardly / Scarcely [a:had] [s:sujet] [v:V3] when …', 'No sooner [a:had] [s:sujet] [v:V3] than …'],
    examples: `Little did the editors know how late the shipment would be. | Les rédacteurs étaient loin de se douter du retard de la livraison. | Did porte le passé et know reprend sa base. | Did carries past tense and know returns to its base form.
    Only after we traced the cable did we find the loose connection. | Ce n’est qu’après avoir suivi le câble que nous avons trouvé le faux contact. | L’ordre de we traced ne change pas. | The word order in we traced stays the same.
    Hardly had we begun the interview when a drill started outside. | Nous venions à peine de commencer l’entretien quand une perceuse s’est mise en marche dehors. | L’entretien commence le premier, au past perfect. | The interview starts first and uses the past perfect.
    No sooner had the fog lifted than the wind rose. | À peine le brouillard s’était-il levé que le vent s’est mis à souffler. | No sooner se construit avec than. | No sooner pairs with than.
    Rarely does the port handle traffic after midnight. | Le port accueille rarement du trafic après minuit. | Does porte l’accord avec the port. | Does agrees with the singular subject the port.`,
    important: ['Associe hardly et scarcely à when, et no sooner à than dans ce modèle.', 'Quand only modifie directement le sujet, garde l’ordre déclaratif.'],
    exception: 'Only the caretaker knew garde l’ordre sujet–verbe, car only restreint la personne. Dans We had barely begun when the call came, barely reste au milieu et ne déclenche aucune inversion.',
    error: ['Only when the audience left we could lock the hall.', 'Only when the audience left could we lock the hall.', 'L’inversion touche la principale qui suit la subordonnée.'],
    hint: 'Trouve d’abord la proposition principale, puis déplace son premier auxiliaire devant son sujet.',
    english: {
      title: 'Emphatic inversion and immediate sequence',
      objective: 'Emphasise rarity, restriction or closely spaced events through the relevant inversion.',
      explanation: 'A negative or restrictive adverb at the front often triggers subject–auxiliary inversion. Add do, does or did if the clause lacks an auxiliary and use the base form of the main verb. When Not until or Only after introduce a phrase or clause, invert the main clause. In a narrative, Hardly or Scarcely had … when and No sooner had … than place one event immediately after another.',
      important: ['Pair hardly or scarcely with when, and no sooner with than in this pattern.', 'Keep ordinary word order if only directly modifies the subject.'],
      exception: 'Only the caretaker knew keeps ordinary word order because only modifies the subject. In We had barely begun when the call came, barely remains inside the clause and does not trigger inversion.',
      error: ['Only when the audience left we could lock the hall.', 'Only when the audience left could we lock the hall.', 'Invert the main clause after the subordinate clause.'],
      hint: 'Find the main clause and move its first auxiliary before its subject.',
    },
    source: ['ang-inversion', 'img-grammar', 'bc-inversion', 'cambridge-sooner'],
    exercises: [
      `Scarcely ___ the bell rung when the corridors filled. | had | Had précède le sujet et rung est le participe passé. | did ~ had ~ has
      No sooner had Rosa sat down ___ her client called. | than | Le corrélatif de no sooner est than. | that ~ when ~ than
      Only after the café closed ___ the sign missing. | did we notice | L’inversion porte sur la principale, avec did et notice. | did we notice ~ noticed we ~ we did notice
      Little ___ the host expect such a large audience. | did | Did forme l’inversion au passé avec expect à la base. | were ~ did ~ has
      Which sentence keeps ordinary subject–verb order? | Only three residents objected. | Only modifie directement le sujet three residents. | Never have they objected. ~ Only later did they object. ~ Only three residents objected.
      Rarely ___ this tunnel reopen before dawn. | does | Does porte l’accord du présent simple. | is ~ does ~ has
      Never ___ the board accepted a bid so quickly. | has | Accepted est un participe dans ce present perfect. | does ~ did ~ has
      Which connector belongs after “Hardly had the snow stopped”? | when | When introduit l’événement suivant. | than ~ when ~ unless
      Not until the museum reopened ___ the archive. | could the public visit | L’auxiliaire could passe devant its sujet the public. | the public could visit ~ could the public visit ~ did the public could visit
      Which construction stresses both achievements in a formal announcement? | Not only did Imani adapt the design, but she also rebuilt the model. | Not only en tête déclenche did Imani adapt. | Not only Imani did adapt the design, but she also rebuilt the model. ~ Not only did Imani adapted the design, but she also rebuilt the model. ~ Not only did Imani adapt the design, but she also rebuilt the model.`,
      `Rarely ___ (do, present) the harbour authority publish traffic forecasts. | does | The harbour authority est un sujet singulier.
      Scarcely had the crew ___ (begin) work when the phone rang. | begun | Had exige le participe begun.
      No sooner had the workshop ended ___ a second group arrived. | than | No sooner appelle than.
      Hardly had the kettle boiled ___ the power failed. | when | Hardly appelle when dans cette construction.
      Only after the screen went blank ___ (can, past) we restart the system. | could | L’inversion utilise l’auxiliaire modal could.
      Never before ___ (have, present) the twins seen a live orchestra. | have | Le sujet pluriel prend have.
      Little did Noor ___ (suspect) that a second notice had arrived. | suspect | Did porte le temps, suspect garde sa base.
      Not only ___ (be, past) the room cold, but the lights were off too. | was | Be s’inverse directement dans la principale.
      Not until Thursday ___ (do, past) we hear the outcome. | did | Did porte le passé du verbe lexical hear.
      Scarcely had the river ___ (rise) before the gate closed. | risen | Rise a pour participe passé risen.`,
      `Start with Hardly: The engine had started when the warning light appeared. | Hardly had the engine started when the warning light appeared. | Place had devant le sujet du premier événement.
      Start with No sooner: The doors had shut when the siren sounded. | No sooner had the doors shut than the siren sounded. | Remplace when par than après no sooner.
      Start with Only then: The audience understood the joke only then. | Only then did the audience understand the joke. | Did indique le passé et understand reste à la base.
      Start with Never before: I have never before received so much feedback. | Never before have I received so much feedback. | Have précède I.
      Correct the verb order: Only when the rain eased we could see the summit. | Only when the rain eased could we see the summit. | La subordonnée garde son ordre, la principale s’inverse.
      Use Not until at the start: The train did not move until nine. | Not until nine did the train move. | Did passe devant the train.
      Start with Seldom: The orchard floods seldom. | Seldom does the orchard flood. | Does porte l’accord et flood reste à la base.
      Correct the connector: No sooner had the lights come on when the door opened. | No sooner had the lights come on than the door opened. | No sooner se lie à than.
      Correct the tense form: Little did Elena knew what the envelope contained. | Little did Elena know what the envelope contained. | Did porte déjà le passé.
      Rewrite without inversion, keeping scarcely: Scarcely had I hung up when the phone rang again. | I had scarcely hung up when the phone rang again. | Scarcely après had permet l’ordre déclaratif. | I'd scarcely hung up when the phone rang again.`,
    ],
  }),
  lesson({
    id: 'c1-reporting-time', title: 'Antériorité et discours rapporté',
    objective: 'Reconstituer la chronologie d’un témoignage et employer les formes simples ou parfaites qui l’expriment.',
    explanation: 'Le prétérit du verbe de parole crée un repère passé. Le past perfect identifie alors ce qui s’était passé avant ce repère. Un past perfect déjà présent dans les paroles reste au past perfect. Le recul des temps dépend aussi du contexte. Une vérité générale peut rester au présent et une date précise peut permettre de garder le prétérit. Dans une question rapportée, if ou whether introduit une question fermée et le sujet précède le verbe. Dans un compte rendu impersonnel, is said to have + participe situe le fait rapporté avant le commentaire.',
    formulas: ['[s:sujet] [v:asked] whether [s:sujet] [a:had] [v:V3]', '[s:sujet] [v:said] (that) [s:sujet] [a:had been] [v:V-ing]', '[s:sujet] [a:is/was] [v:said] to have [v:V3]'],
    examples: `The inspector asked whether the crew had checked the outlet before the incident. | L’inspecteur a demandé si l’équipe avait vérifié la sortie avant l’incident. | Le contrôle éventuel précède l’incident et la question. | The possible check precedes both the incident and the question.
    Rina said she had been weighing her options for months when the offer came. | Rina a dit qu’elle pesait ses options depuis des mois lorsque l’offre est arrivée. | Le past perfect continu met l’accent sur la durée de la réflexion. | The past perfect continuous highlights the duration of her deliberation.
    The diary is believed to have been written during the crossing. | On pense que le journal a été écrit pendant la traversée. | To have been written forme un infinitif parfait passif. | To have been written is a perfect passive infinitive.
    The lecturer reminded us that copper conducts electricity. | L’enseignante nous a rappelé que le cuivre conduit l’électricité. | Le présent reste possible pour un fait général. | A general fact can stay in the present.
    He said the embargo would end the following day. | Il a dit que l’embargo prendrait fin le lendemain. | Would se lit comme un futur vu d’un repère passé. | Would marks a future viewed from a past moment.`,
    important: ['Le past perfect indique l’antériorité, même si l’événement se trouve en fin de phrase.', 'Les repères comme yesterday changent seulement si le point de vue temporel change.'],
    exception: 'She said she moved in 2019 et She said she had moved in 2019 sont possibles dans un récit où l’année suffit à situer le déménagement. Les exercices demandent parfois explicitement le recul des temps.',
    error: ['They wanted to know where had the boat anchored.', 'They wanted to know where the boat had anchored.', 'La question rapportée garde l’ordre sujet–auxiliaire.'],
    hint: 'Dessine mentalement l’événement, le moment des paroles et le moment où tu les rapportes.',
    english: {
      title: 'Earlier events in reported speech',
      objective: 'Reconstruct the timeline of a report and express it with simple or perfect forms.',
      explanation: 'A past reporting verb creates a past reference point. The past perfect identifies events that happened before that point, and a past perfect already used in direct speech stays in place. Backshift depends on context. A general truth can stay in the present, and a specific date can keep a past simple clear. In reported yes/no questions, if or whether introduces the clause and the subject comes before the verb. In impersonal reporting, is said to have followed by a past participle places the reported event earlier.',
      important: ['Use the past perfect for an earlier event even if it appears at the end of the sentence.', 'Change expressions such as yesterday only when their time reference changes.'],
      exception: 'She said she moved in 2019 and She said she had moved in 2019 can both work when the date makes the move clear. Some exercises specifically request backshift.',
      error: ['They wanted to know where had the boat anchored.', 'They wanted to know where the boat had anchored.', 'A reported question takes subject–auxiliary word order.'],
      hint: 'Picture the event, the moment of speaking and the moment of reporting on a mental timeline.',
    },
    source: ['ang-tenses', 'img-grammar', 'cambridge-grammar'],
    exercises: [
      `Choose the backshifted report of “I have lost my pass,” said Min. | Min said she had lost her pass. | Have lost devient had lost et les pronoms changent. | Min said had she lost her pass. ~ Min said she had lost her pass. ~ Min said she would lose her pass.
      The foreman asked whether the cable ___ before the outage. (completed passive event) | had been tested | Had been + participé passé marque le test antérieur au passif. | would have tested ~ had been tested ~ had tested
      She asked us ___ the previous evening. | where we had stayed | Le sujet we précède had dans la question rapportée. | where we had stayed ~ where had we stayed ~ where did we stay
      The bronze figure is thought ___ in the same workshop. (earlier production) | to have been cast | L’infinitif parfait passif situe la fabrication auparavant. | to have cast ~ to have been cast ~ to being cast
      Choose the direct statement behind “He said he would call the next morning.” | I will call tomorrow morning. | Would peut rapporter will. The next morning correspond à tomorrow morning. | I called this morning. ~ I will call tomorrow morning. ~ I had called the morning before.
      Which report expresses continuous activity up to an earlier point? | She said she had been studying for six hours. | Had been studying met l’accent sur la durée. | She said she had studied on six occasions. ~ She said she had been studying for six hours. ~ She said she would study for six hours.
      The witness asked ___ had switched off the lamp. | who | Who est lui-même le sujet de switched off. | whom ~ whether who ~ who
      Which report keeps a generally valid fact in the present? | The guide explained that light travels faster than sound. | Le présent exprime cette vérité générale. | The guide claimed that light will always travel faster than sound yesterday. ~ The guide explained that light travels faster than sound. ~ The guide asked did light travel faster than sound.
      On Monday she said “I sent it yesterday.” Reported on Wednesday, the email was sent ___. | on Sunday | Yesterday se lit à partir des paroles prononcées lundi. | on Tuesday ~ on Sunday ~ on Monday
      What does “They said they had already checked out” establish? | Their departure preceded their statement. | Had checked out exprime une antériorité par rapport à said. | Their departure is still in the future. ~ They were asking for permission to leave. ~ Their departure preceded their statement.`,
      `He said he ___ (already / finish, past perfect) the inventory. | had already finished | Already se place couramment entre had et finished.
      She asked ___ we had collected a receipt. Use the more formal of if and whether. | whether | Whether introduit une question fermée dans un registre formel.
      The tiles are believed to ___ (be / import, perfect passive) in 1905. | have been imported | Have been + participe forme l’infinitif parfait passif après to.
      Report with backshift: “I left before noon.” Lea said she ___ (leave) before noon. | had left | Had left situe le départ avant l’annonce.
      Report with backshift: “We will send a replacement.” They said they ___ a replacement. | would send | Would rapporte will depuis un repère passé.
      He asked where the vans ___ (wait, past perfect continuous) when the storm began. | had been waiting | Had been waiting exprime une activité en cours jusqu’au repère.
      She asked what ___ (fall, past perfect) from the gantry. | had fallen | What est le sujet. Fallen est le participe passé de fall.
      The engineers were said to ___ (overlook, perfect infinitive) a faulty reading. | have overlooked | Have overlooked situe l’omission avant le compte rendu.
      On Tuesday they said “We spoke yesterday.” Which day did they speak? | Monday | Yesterday se calcule à partir de mardi.
      She explained that the rotor ___ (not / turn, past perfect) during the first trial. | had not turned | La négation suit had. | hadn't turned`,
      `Report with backshift and whether: “Did the alarm go off?” Ivan asked. | Ivan asked whether the alarm had gone off. | La question fermée prend whether puis l’ordre déclaratif.
      Correct the order: The auditor asked where had we stored the receipts. | The auditor asked where we had stored the receipts. | Where est suivi de we had.
      Use a perfect passive infinitive: People believe that someone painted the panels abroad. | The panels are believed to have been painted abroad. | La construction impersonnelle garde la voix passive et l’antériorité.
      Report with backshift: “I am waiting outside,” she said. | She said she was waiting outside. | Am waiting devient was waiting. | She said that she was waiting outside.
      Report with backshift: “We have been cycling all morning,” they said. | They said they had been cycling all morning. | Le present perfect continu devient past perfect continu. | They said that they had been cycling all morning.
      Rewrite using said to have: People say the gardener discovered the well. | The gardener is said to have discovered the well. | L’infinitif parfait situe discovered avant le commentaire.
      Report using the next day: “I will move tomorrow,” Cleo said. | Cleo said she would move the next day. | Will recule en would et tomorrow change de repère. | Cleo said that she would move the next day.
      Correct the pronoun and tense: “My team has checked it,” Lia said. Lia said my team had checked it. | Lia said her team had checked it. | Her renvoie à Lia, qui prononce les paroles d’origine. | Lia said that her team had checked it.
      Report a still-valid fact in the present: “Ice floats on water,” our tutor explained. | Our tutor explained that ice floats on water. | Garde floats pour une vérité générale. | Our tutor explained ice floats on water.
      Keep the original past perfect: “I had already packed,” Ravi said. | Ravi said he had already packed. | Un past perfect reste au past perfect dans le discours rapporté. | Ravi said that he had already packed.`,
    ],
  }),
  lesson({
    id: 'c1-verb-complement-shifts', title: 'Compléments verbaux et changements de sens',
    objective: 'Choisir la forme en -ing ou l’infinitif selon la chronologie, le but et l’effet voulu.',
    explanation: 'Remember doing renvoie à un souvenir et remember to do à une tâche qu’on pense à accomplir. Stop doing signifie interrompre ou cesser l’activité, tandis que stop to do présente le but d’une pause. Try doing présente une méthode à tester et try to do un effort pour atteindre un objectif. Regret doing exprime un regret au sujet d’un fait. Regret to say ou regret to inform introduit une annonce regrettable. Après une préposition comme to dans be accustomed to, un verbe prend -ing.',
    formulas: ['[v:remember / regret] [v:V-ing] → expérience ou acte déjà réalisé', '[v:remember / try] to [v:base] → tâche ou tentative', '[v:stop] to [v:base] → but de la pause', 'be accustomed to [v:V-ing] → habitude'],
    examples: `I remember hearing the old bell from this courtyard. | Je me souviens d’avoir entendu la vieille cloche depuis cette cour. | Hearing renvoie au souvenir de l’expérience. | Hearing looks back to an experience.
    Remember to return the key before six. | Pense à rendre la clé avant six heures. | To return renvoie à une action encore à faire. | To return points to a task you still have to do.
    We stopped to compare the two maps. | Nous nous sommes arrêtés pour comparer les deux cartes. | La comparaison est le but de la pause. | Comparing the maps is the purpose of the stop.
    Try opening the air vent a little wider. | Essaie d’ouvrir un peu plus la bouche d’aération. | Opening propose une méthode à tester. | Opening offers a method to test.
    We regret to announce that the evening ferry has been cancelled. | Nous avons le regret d’annoncer l’annulation du ferry du soir. | To announce introduit le message que l’on est en train de donner. | To announce introduces the announcement being made.`,
    important: ['Avec stop, repère quelle activité cesse et quelle activité commence.', 'Avec try, précise si le contexte met l’accent sur l’effort ou sur la méthode.'],
    exception: 'Certains verbes acceptent les deux compléments avec peu de différence de sens. Dans It began raining et It began to rain, la pluie commence dans les deux cas.',
    error: ['We are accustomed to work outdoors.', 'We are accustomed to working outdoors.', 'To est ici une préposition et introduit working.'],
    hint: 'Compare « cesser l’activité » et « s’arrêter pour la faire ». Le changement de forme modifie le sens.',
    english: {
      title: 'Verb complements that change the meaning',
      objective: 'Select an -ing form or an infinitive according to time, purpose and the intended effect.',
      explanation: 'Remember doing looks back on a memory, while remember to do means remembering a task in time to do it. Stop doing means ending an activity, and stop to do gives the purpose of a pause. Try doing suggests testing a method, whereas try to do describes an effort to reach a goal. Regret doing refers to an action or event. Regret to say or regret to inform introduces unwelcome news. A verb takes -ing after a preposition, including to in be accustomed to.',
      important: ['With stop, identify which activity ends and which one begins.', 'With try, decide whether the emphasis is on the effort or on the method.'],
      exception: 'Some verbs take both complements with little difference. It began raining and It began to rain both describe the onset of rain.',
      error: ['We are accustomed to work outdoors.', 'We are accustomed to working outdoors.', 'To is a preposition here and introduces working.'],
      hint: 'Compare ending an activity with pausing in order to do it. The form changes the meaning.',
    },
    source: ['ang-verb-patterns', 'img-grammar', 'cambridge-grammar'],
    exercises: [
      `Which form refers to a memory of an event? | I remember seeing the comet. | La forme en -ing renvoie à une expérience passée. | I remember to see the comet. ~ I remember seeing the comet. ~ I remember see the comet.
      Which form is a reminder to carry out a task? | Remember to label the spare key. | L’infinitif renvoie à la tâche à effectuer. | Remember labelling the spare key. ~ Remember label the spare key. ~ Remember to label the spare key.
      The hikers halted in order to drink. They stopped ___. | to drink | To drink donne le but de l’arrêt. | drinking ~ to drink ~ drink
      The tapping finally ended. He stopped ___. | tapping | Tapping est l’activité qui a cessé. | tapping ~ to tap ~ tap
      Which advice proposes a method to test? | Try using a softer brush. | Using présente une méthode possible. | Try use a softer brush. ~ Try to have used a softer brush. ~ Try using a softer brush.
      Which sentence conveys an effort to open a stuck lid? | I tried to open it, but it would not budge. | To open exprime l’objectif de l’effort. | I tried to open it, but it would not budge. ~ I tried open it, but it would not budge. ~ I tried to opening it, but it would not budge.
      Which sentence introduces bad news formally? | We regret to inform you that the venue is unavailable. | Regret to inform annonce le message présent. | We regret informing you yesterday. ~ We regret to inform you that the venue is unavailable. ~ We regret inform you tomorrow.
      Which sentence expresses remorse about past behaviour? | He regrets interrupting the guest. | Interrupting désigne l’acte qu’il regrette déjà. | He regrets to interrupt the guest. ~ He regrets interrupt the guest. ~ He regrets interrupting the guest.
      After years on the night shift, Ana is used to ___ at dawn. | leaving | To est une préposition dans be used to. | leaving ~ leave ~ have left
      Which sentence says that travel was once a habit? | They used to travel by ferry. | Used to + base exprime l’habitude passée. | They are used to travelling by ferry. ~ They used to travel by ferry. ~ They were used to travelling by ferry.`,
      `I can still picture it: I remember ___ (cross) the old viaduct as a child. | crossing | Crossing décrit le souvenir.
      You must post the form today. Remember ___ (sign) it first. | to sign | L’infinitif présente l’étape à ne pas oublier.
      The bus paused so that the driver could check the engine. It stopped ___ (check) the engine. | to check | To check indique le but de l’arrêt.
      The dog went quiet. It stopped ___ (bark). | barking | Barking est l’action qui prend fin.
      As an experiment, try ___ (add) a second layer of fabric. | adding | Adding désigne la méthode à tester.
      It took all his strength. He tried ___ (lift) the hatch. | to lift | L’infinitif exprime l’objectif de l’effort.
      We regret ___ (say, formal introduction) that the course is full. | to say | Regret to say introduit une mauvaise nouvelle.
      She now regrets ___ (sell) the desk last year. | selling | Selling renvoie à la vente passée. | having sold
      The staff are accustomed to ___ (handle) fragile objects. | handling | La préposition to prend un complément en -ing.
      We look forward to ___ (hear) your ideas. | hearing | To fonctionne ici comme préposition.`,
      `Rewrite with remember: I have a memory of sitting in the front row. | I remember sitting in the front row. | La forme en -ing exprime un souvenir. | I remember having sat in the front row.
      Rewrite with remember: Don’t forget to lock the side gate. | Remember to lock the side gate. | L’infinitif indique une tâche à accomplir.
      Rewrite with stopped: Max paused to take a photograph. | Max stopped to take a photograph. | To introduit le but de l’arrêt.
      Rewrite with stopped: Sal no longer works weekends. | Sal stopped working weekends. | Working désigne la pratique interrompue. | Sal stopped working at weekends. ~ Sal stopped working on weekends.
      Correct the verb pattern: As a test, try to using a different cable. | As a test, try using a different cable. | Formule l’expérience à tester avec try + -ing.
      Rewrite with tried: Lin made an effort to reach the shelf. | Lin tried to reach the shelf. | Try + infinitif exprime l’effort.
      Introduce the news with We regret: The swimming pool will close indefinitely. Use inform you that. | We regret to inform you that the swimming pool will close indefinitely. | Regret to inform introduce l’annonce.
      Correct the pattern: They regret to reveal their strategy yesterday. | They regret revealing their strategy yesterday. | Leur regret porte sur une action passée. | They regret having revealed their strategy yesterday.
      Correct the pattern: I look forward to meet the new team. | I look forward to meeting the new team. | To est une préposition dans cette expression.
      Express the past habit with used: I cycled to work every day in 2020. | I used to cycle to work every day in 2020. | Used to suivi de la base exprime l’habitude.`,
    ],
  }),
  lesson({
    id: 'c1-formal-directives', title: 'Recommandations formelles et distance modale',
    objective: 'Formuler des recommandations avec le subjonctif anglais et distinguer urgence, préférence et regret.',
    explanation: 'Après recommend, insist au sens d’exiger ou essential, la proposition en that peut employer la base verbale à toutes les personnes. Au passif, écris be + participe. La négation prend not + base. Dans l’usage britannique, should + base exprime aussi cette recommandation. It is high time + sujet + prétérit présente une action nécessaire dès maintenant. Would rather + autre sujet + prétérit exprime une préférence actuelle ou future. Wish et would rather peuvent prendre un past perfect pour viser une action passée.',
    formulas: ['[v:recommend] that [s:sujet] [n:not] [v:base]', 'it is essential that [s:sujet] [a:be] [v:V3]', 'it is high time [s:sujet] [v:prétérit]', 'would rather [s:autre sujet] [v:prétérit / past perfect]'],
    examples: `The union recommended that each site appoint an observer. | Le syndicat a recommandé que chaque site nomme un observateur. | Appoint garde sa base après that. | Appoint stays in the base form after that.
    It is essential that the vial be stored upright. | Il est essentiel que le flacon soit conservé à la verticale. | Be stored construit le subjonctif passif. | Be stored forms a passive subjunctive.
    The staff insist that visitors not block the ramp. | Le personnel exige que les visiteurs ne bloquent pas la rampe. | Not précède block sans auxiliaire do. | Not comes before block without do-support.
    It is high time we redrew the evacuation plan. | Il est grand temps de revoir le plan d’évacuation. | Le prétérit redrew renforce ici l’urgence actuelle. | The past form redrew conveys present urgency in this pattern.
    I would rather you had called first. | J’aurais préféré que tu appelles d’abord. | Had called situe la préférence dans le passé. | Had called places the preference in the past.`,
    important: ['Utilise be sans flexion dans un subjonctif passif.', 'Avec le même sujet, would rather prend directement la base dans une préférence actuelle.'],
    exception: 'Insist peut aussi affirmer un fait. Dans She insists that the file is complete, is présente ce qu’elle soutient. Ailleurs, insist that the file be completed formule une exigence.',
    error: ['The chair recommended that each member signs twice.', 'The chair recommended that each member sign twice.', 'Dans la construction au subjonctif, sign reste à la base.'],
    hint: 'Pour une consigne au subjonctif, pense à la forme d’un verbe sur une étiquette de dictionnaire.',
    english: {
      title: 'Formal recommendations and modal distance',
      objective: 'Use the mandative subjunctive and distinguish urgency, preference and regret.',
      explanation: 'After recommend, insist in the sense of demand, or essential, a that-clause can use the base form with any subject. Use be and a past participle in the passive. Put not directly before a negative subjunctive. British English also uses should with the base form for recommendations. It is high time followed by a past simple expresses present urgency. Would rather with a different subject takes a past form for a present or future preference. Wish and would rather can take a past perfect to refer to a past event.',
      important: ['Use uninflected be in a passive subjunctive.', 'Use the bare infinitive for a present preference when would rather has the same subject.'],
      exception: 'Insist can also assert a fact. She insists that the file is complete reports her claim. She insists that the file be completed expresses a demand.',
      error: ['The chair recommended that each member signs twice.', 'The chair recommended that each member sign twice.', 'In the subjunctive construction, sign stays in its base form.'],
      hint: 'For a mandative subjunctive, think of the verb form you would see in a dictionary entry.',
    },
    source: ['img-grammar', 'cambridge-grammar'],
    exercises: [
      `Choose the mandative subjunctive: The panel recommends that the contractor ___ a revised budget. | submit | Submit reste à la base pour tous les sujets. | submits ~ submit ~ submitted
      It is vital that the alarm ___ replaced before Monday. (mandative subjunctive) | be | Be forme le subjonctif passif. | is ~ being ~ be
      Which version uses a negative subjunctive? | The curator requests that guests not touch the cloth. | Not précède la base sans do auxiliaire. | The curator requests that guests not touch the cloth. ~ The curator requests that guests did not touch the cloth. ~ The curator requests that guests they not touch the cloth.
      Which version uses a valid British recommendation with should? | They suggested that he should leave at once. | Should précède la base leave. | They suggested that he should leaves at once. ~ They suggested that he should left at once. ~ They suggested that he should leave at once.
      It is high time we ___ for backup copies. | paid | It is high time prend le prétérit dans cette proposition. | pay ~ paid ~ paying
      Which form expresses my preference about your action tomorrow? | I would rather you waited until noon. | Sujet différent et préférence future donnent le prétérit. | I would rather you wait yesterday. ~ I would rather you had waited yesterday. ~ I would rather you waited until noon.
      I would rather ___ here myself. | wait | Le même sujet permet la base après would rather. | wait ~ to wait ~ waiting
      Which expresses regret about a missed opportunity in the past? | I wish I had booked sooner. | Wish + past perfect marque le regret passé. | I wish I book sooner. ~ I wish I had booked sooner. ~ I wish I will book sooner.
      Which sentence reports a claim about present facts? | Mira insists that the seal is intact. | Is intact rapporte la position que Mira soutient. | Mira insists that the seal be inspected. ~ Mira insists that we check the seal. ~ Mira insists that the seal is intact.
      Which sentence expresses a past preference about another person’s choice? | I would rather he had taken the later train. | Had taken situe cette préférence dans le passé. | I would rather he had taken the later train. ~ I would rather he takes the later train last night. ~ I would rather he taking the later train.`,
      `Use the mandative subjunctive: We propose that each meter ___ (display) a code. | display | La base display suit that dans cette recommandation.
      Use the passive subjunctive: We demand that the sums ___ (verify). | be verified | Le passif prend be + participe.
      Use the negative subjunctive: The rules require that a guard ___ (not / leave) this post before nine. | not leave | Not précède la base leave.
      It’s high time we ___ (begin) the repairs. | began | Le prétérit began présente cette urgence.
      I’d rather you ___ (speak, present preference) to the technician first. | spoke | Le sujet de speak diffère de I, ce qui autorise le prétérit de distance.
      I would rather ___ (stay) in the library myself. | stay | Après would rather, le même sujet garde la base.
      Now I wish I ___ (record, past regret) the meeting. | had recorded | Le past perfect situe l’action manquée auparavant.
      Add should to this recommendation: We advised that she ___ (rest). | should rest | Should prend la base rest.
      Noa insists that the parcel ___ (be, present fact) already at the depot. | is | Is rapporte ce que Noa affirme actuellement.
      Yesterday ended badly. I’d rather you ___ (not / send, past perfect) that message. | had not sent | Not suit had dans cette préférence sur le passé. | hadn't sent`,
      `Use a subjunctive: “The vendor must provide a receipt.” The clerk insisted that ___. Give only the missing words. | the vendor provide a receipt | Provide reste à la base.
      Use a passive subjunctive: Someone must verify the accounts. It is essential that ___. | the accounts be verified | Be + participe respecte la voix passive.
      Correct the subjunctive: The dean recommended that Maia attends the meeting. | The dean recommended that Maia attend the meeting. | Attend conserve la base au subjonctif.
      Rewrite with It is high time: The office really needs to replace its lock now. | It is high time the office replaced its lock. | Le prétérit exprime l’urgence actuelle. | It's high time the office replaced its lock. ~ It is high time that the office replaced its lock.
      Rewrite with would rather: I would prefer you to email me tomorrow. | I would rather you emailed me tomorrow. | Le prétérit suit le second sujet et exprime une préférence future. | I'd rather you emailed me tomorrow.
      Rewrite with would rather: I prefer to walk myself. | I would rather walk myself. | Le premier sujet reste le sujet implicite de walk. | I'd rather walk myself.
      Rewrite with wish: I regret not learning to swim earlier. Keep learning to swim earlier. | I wish I had learnt to swim earlier. | Wish s’accompagne du past perfect pour ce regret. | I wish I had learned to swim earlier. ~ I wish I'd learnt to swim earlier. ~ I wish I'd learned to swim earlier.
      Use a negative subjunctive: The coach requested that the team should not train outside. | The coach requested that the team not train outside. | Supprime should et garde not suivi de train.
      Correct the high time construction: It is high time you begin reviewing the logs. | It is high time you began reviewing the logs. | Replace begin par le prétérit began.
      Add should: They recommended that the samples be frozen. | They recommended that the samples should be frozen. | Should se place avant be dans cette variante.`,
    ],
  }),
  lesson({
    id: 'c1-participle-clauses', title: 'Propositions participiales et sujet implicite',
    objective: 'Condenser deux idées avec un participe et vérifier qui accomplit ou subit l’action.',
    explanation: 'Une proposition participiale peut exprimer une action simultanée avec -ing, une action terminée avec having + participe passé ou un état souvent passif avec un participe passé seul. Having been + participe passé combine antériorité et passif. Dans ces constructions, le sujet implicite du groupe participial est en principe le sujet de la principale. Si les deux sujets diffèrent, une subordonnée complète permet d’indiquer qui fait quoi.',
    formulas: ['[v:V-ing] …, [s:même sujet] [v:verbe]', 'having [v:V3] …, [s:même sujet] [v:verbe]', 'having been [v:V3] …, [s:sujet qui subit] [v:verbe]', '[v:V3] …, [s:sujet qui subit] [v:verbe]'],
    examples: `Checking the hinges, Max found a bent screw. | En vérifiant les charnières, Max a trouvé une vis tordue. | Max accomplit les deux actions. | Max performs both actions.
    Having compared five estimates, the trustees chose a supplier. | Après avoir comparé cinq devis, les administrateurs ont choisi un fournisseur. | La comparaison précède le choix. | The comparison precedes the choice.
    Having been postponed twice, the auction attracted fewer bidders. | Reportée deux fois, la vente aux enchères a attiré moins d’enchérisseurs. | La vente a subi les reports avant d’avoir lieu. | The auction was postponed before it took place.
    Surrounded by ash trees, the farmhouse stays cool in summer. | Entourée de frênes, la ferme reste fraîche en été. | Surrounded décrit ici l’état du bâtiment. | Surrounded describes the building’s state.
    Not knowing the password, I asked for a temporary code. | Comme je ne connaissais pas le mot de passe, j’ai demandé un code temporaire. | Not nie knowing et le sujet I est commun. | Not negates knowing and I is the shared subject.`,
    important: ['Associe le sujet implicite du groupe participial au sujet exprimé de la principale.', 'Emploie having + participe quand l’achèvement avant le second événement mérite d’être explicite.'],
    exception: 'Des expressions figées, comme generally speaking, portent sur l’énoncé entier. Dans les exercices, applique la règle du sujet commun aux actions concrètes.',
    error: ['Having measured the room, the sketch was updated.', 'Having measured the room, the designer updated the sketch.', 'C’est la personne qui mesure la pièce et met le plan à jour.'],
    hint: 'Pose la question « qui a fait la première action ? » puis compare avec le sujet après la virgule.',
    english: {
      title: 'Participle clauses and implicit subjects',
      objective: 'Condense two ideas into a participle clause and check who performs or undergoes the action.',
      explanation: 'A participle clause can present a simultaneous activity with an -ing form, an earlier completed activity with having and a past participle, or an often passive state with a past participle alone. Having been plus a past participle combines an earlier action with passive voice. In these patterns, the implied subject normally matches the subject of the main clause. A full clause can name the subject when the two differ.',
      important: ['Match the implicit subject of the participle clause to the stated subject of the main clause.', 'Use having plus a past participle to emphasise that the action was complete before the next event.'],
      exception: 'Fixed expressions such as generally speaking qualify the whole statement. Apply the shared-subject rule to the concrete actions in these exercises.',
      error: ['Having measured the room, the sketch was updated.', 'Having measured the room, the designer updated the sketch.', 'The designer measured the room and updated the sketch.'],
      hint: 'Ask who did the first action, then check the subject that follows the comma.',
    },
    source: ['img-grammar', 'ang-tenses', 'cambridge-grammar'],
    exercises: [
      `Which opening makes completion before the decision explicit? | Having checked all the seals | Having checked situe ce contrôle avant le choix. | To check all the seals ~ Having checked all the seals ~ Being checked by all the seals
      ___ through the window, the guard noticed movement. (simultaneous) | Looking | The guard regarde et remarque le mouvement au même moment. | Looked ~ Looking ~ Having been looked
      ___ by salt water, the cable had to be replaced. (passive) | Damaged | Le câble subit les dommages. | Damaged ~ Having damaged ~ To damage
      Which sentence gives the participle a logical subject? | Opening the locker, I found a note. | I accomplit les deux actions. | Opening the locker, a note was visible. ~ Opening the locker, the hinge creaked. ~ Opening the locker, I found a note.
      ___ invited twice already, Lina was surprised to receive a third invitation. | Having been | Having been invited indique les invitations antérieures au passif. | Having been ~ Having ~ Had been
      Which opening gives a negative cause? | Not seeing a queue | Not nie seeing et explique le comportement. | Having not been shown at the venue ~ Not seeing a queue ~ To see no queue tomorrow
      Who checked the figures in “Having checked the figures, Ren called the client”? | Ren | Le sujet explicite Ren est aussi le sujet de having checked. | The client ~ Ren ~ The figures
      Which opening describes the current state of a room? | Lit by a single bulb | Lit est un participe passé employé au passif. | Having lit a single bulb ~ To light a single bulb ~ Lit by a single bulb
      Which preserves two different agents? | After the guide returned, we closed the gate. | La subordonnée complète nomme the guide et la principale nomme we. | Having returned the guide, we closed the gate. ~ Having returned, we closed the gate. ~ After the guide returned, we closed the gate.
      Which version uses an active perfect participle? | Having read the manual, Bel reset the unit. | Having + read marque l’action antérieure de Bel. | Having read the manual, Bel reset the unit. ~ Having been read, Bel reset the unit. ~ Being read, Bel reset the unit.`,
      `___ (check, simple active participle) the tide chart, Amari pointed to the evening slot. | Checking | Checking exprime une activité concomitante.
      Having ___ (write) to the manager, they waited for an answer. | written | Having exige le participe passé written.
      Having been ___ (choose) by lot, each team sent a delegate. | chosen | Chosen est le participe passé irrégulier de choose.
      ___ (close, past participle) for repairs, the bridge was unavailable. | Closed | Closed décrit l’état du pont.
      ___ (not / know, simple active participle) the way, I followed the signs. | Not knowing | Not précède knowing.
      Having ___ (find) the invoice, Luz showed it to the accountant. | found | Found est le participe passé de find.
      ___ (hear, simple active participle) a siren, the driver slowed down. | Hearing | Hearing indique le déclencheur perçu par le conducteur.
      ___ (confuse, past participle) by the new layout, Sam missed the exit. | Confused | Sam subit l’effet du nouvel agencement.
      Having ___ (be / wash, passive) twice, the cloth no longer smelled of smoke. | been washed | Been + washed construit le passif parfait.
      ___ (not / see, perfect active participle) the first notice, I missed the deadline. | Not having seen | Le négatif précède having dans cette action antérieure.`,
      `Use Having: After Ada signed the letter, she scanned it. | Having signed the letter, Ada scanned it. | Ada est le sujet de l’action achevée et de la principale.
      Use a participle starting with Covered: Because it was covered in mud, the boot looked heavier. | Covered in mud, the boot looked heavier. | Le participe passé décrit l’état de la botte.
      Correct the implied subject by making Zev the main subject: Having unlocked the case, the label was visible to Zev. | Having unlocked the case, Zev could see the label. | Zev accomplit l’ouverture et voit l’étiquette. | Having unlocked the case, Zev saw the label.
      Use a finite clause naming Liv: Walking home, the streetlights came on. | While Liv was walking home, the streetlights came on. | La subordonnée donne à walking un sujet humain. | As Liv was walking home, the streetlights came on.
      Begin with Not: Because he did not recognise the caller, Ben ended the call. | Not recognising the caller, Ben ended the call. | Not + -ing exprime la cause négative. | Not recognizing the caller, Ben ended the call.
      Use Having been: After the books had been repaired, they were returned to the shelves. | Having been repaired, the books were returned to the shelves. | Les livres subissent la réparation puis le retour.
      Correct the participle form: Having drank the water, Mina filled the bottle again. | Having drunk the water, Mina filled the bottle again. | Drunk est le participe passé de drink.
      Use an -ing clause: While Moni was examining the map, she saw a shortcut. | Examining the map, Moni saw a shortcut. | Moni réalise simultanément les deux actions. | While examining the map, Moni saw a shortcut.
      Use Having: Once the team had agreed on a date, it booked the hall. | Having agreed on a date, the team booked the hall. | Agree précède book et le sujet est commun.
      Use a past participle: Because the cabinet was locked from inside, it resisted being opened. | Locked from inside, the cabinet resisted being opened. | Locked décrit un état subi. | Locked from the inside, the cabinet resisted being opened.`,
    ],
  }),
  lesson({
    id: 'c1-concession-cohesion', title: 'Concession, contraste et cohésion du paragraphe',
    objective: 'Choisir un connecteur qui indique précisément la relation logique et le niveau de langue voulu.',
    explanation: 'Although introduit une proposition avec sujet et verbe. Despite introduit un nom ou un groupe en -ing. Much as peut introduire une concession appuyée et formelle. Albeit est particulièrement naturel devant un adjectif, un adverbe ou un groupe réduit. Whereas compare deux éléments sur un axe commun. Nevertheless marque le maintien d’un résultat malgré l’obstacle évoqué. Thereby indique le résultat obtenu par l’action précédente et s’emploie volontiers devant -ing.',
    formulas: ['Although [s:sujet] [v:verbe], [c:principale]', 'Despite [c:nom / -ing], [c:principale]', 'Much as [s:sujet] [v:verbe], [c:principale]', '[c:énoncé], albeit [c:adjectif / groupe réduit]', '[c:action], thereby [v:V-ing]'],
    examples: `Although the warehouse is remote, its rent outweighs the transport cost savings of a central site. | Bien que l’entrepôt soit isolé, son loyer avantageux compense largement les économies de transport d’un site central. | Le premier fait concède un inconvénient avant l’avantage financier. | The opening clause concedes a drawback before the financial advantage.
    Despite losing a week, the crew met the deadline. | Malgré une semaine perdue, l’équipe a tenu le délai. | Losing forme le complément de despite. | Losing heads the complement of despite.
    Much as I appreciate the offer, I need more time. | J’apprécie beaucoup l’offre, mais j’ai besoin de plus de temps. | Much as reconnaît la valeur de l’offre avant le report. | Much as acknowledges the value of the offer before the request for time.
    The room is comfortable, albeit rather dim. | La salle est confortable, quoique plutôt sombre. | Albeit introduit le groupe adjectival rather dim. | Albeit introduces the adjective phrase rather dim.
    The clinic moved its booking system online, thereby shortening the queues. | Le centre a mis les réservations en ligne, réduisant ainsi les files d’attente. | Thereby identifie un résultat obtenu grâce au changement. | Thereby gives a result achieved by the change.`,
    important: ['Place nevertheless au début d’une nouvelle phrase si les deux parties peuvent être autonomes.', 'Vérifie si tu annonces un contraste, une concession ou un résultat direct.'],
    exception: 'Despite the fact that permet une proposition complète. La locution the fact that fournit le groupe nominal qui suit despite.',
    error: ['Despite the battery was low, the tracker worked.', 'Although the battery was low, the tracker worked.', 'Although accepte ici la proposition complète the battery was low.'],
    hint: 'Regarde ce qui suit le connecteur. Un sujet et un verbe constituent une proposition complète.',
    english: {
      title: 'Concession, contrast and paragraph cohesion',
      objective: 'Choose a connector that matches both the logical relation and the register.',
      explanation: 'Although introduces a finite clause. Despite takes a noun phrase or an -ing complement. Much as can introduce an emphatic formal concession. Albeit is especially natural before an adjective, an adverb or a reduced phrase. Whereas contrasts two things along a shared dimension. Nevertheless maintains a result in the face of a drawback. Thereby introduces a result achieved by the previous action and often precedes an -ing form.',
      important: ['Start a new sentence with nevertheless when both statements can stand alone.', 'Check whether the second idea expresses a contrast, a concession or a direct result.'],
      exception: 'Despite the fact that can take a full clause because the fact that supplies the noun phrase after despite.',
      error: ['Despite the battery was low, the tracker worked.', 'Although the battery was low, the tracker worked.', 'Although can introduce the finite clause the battery was low.'],
      hint: 'Look at what follows the connector. A subject and a finite verb make a full clause.',
    },
    source: ['img-grammar', 'ang-academic-lexis', 'cambridge-grammar'],
    exercises: [
      `___ the pavement was icy, the library opened on time. | Although | Although accepte la proposition complète. | Albeit ~ Although ~ Despite
      ___ a shortage of paint, the team completed the set. | Despite | Malgré introduit ici un groupe nominal. | Despite ~ Whereas ~ Although
      The second sample was usable, ___ rather small. | albeit | Albeit introduit une restriction en groupe adjectival. | thereby ~ whereas ~ albeit
      Some households use electric heating, ___ others still burn oil. | whereas | Whereas compare les modes de chauffage des deux groupes. | thereby ~ whereas ~ albeit
      The warehouse changed its layout, ___ reducing the average walking distance. | thereby | Thereby relie le résultat à l’action qui l’a produit. | thereby ~ despite ~ whereas
      The booking window was short. ___, every workshop sold out. | Nevertheless | L’affluence se maintient malgré le délai. | Similarly ~ Therefore ~ Nevertheless
      ___ we respect their expertise, the conflict of interest warrants a review. | Much as | Much as introduit ici une concession explicite. | As much ~ Much as ~ Much despite
      Which sentence uses the correct complement after despite? | Despite arriving early, Asha missed the opening talk. | Despite peut précéder une forme en -ing. | Despite Asha arrived early, she missed the talk. ~ Despite arriving early, Asha missed the opening talk. ~ Despite to arrive early, Asha missed the talk.
      Which opening introduces an explicit contrast between the two routes? | Whereas the old route was direct | Whereas annonce un contraste entre elles. | Thereby making the old route direct ~ Whereas the old route was direct ~ Despite the old route was direct
      Which linker signals a consequence of adding insulation? The council added insulation, ___ lowering demand for heat. | thereby | La baisse est présentée comme un résultat de l’isolation. | whereas ~ albeit ~ thereby`,
      `___ (although / despite) several volunteers arrived late, the rehearsal began at six. | Although | Sujet et verbe suivent although.
      ___ (although / despite) the delay, the shipment arrived before noon. | Despite | The delay est un nom précédé d’un déterminant.
      Complete the formal concession with much: ___ I welcome the discount, I still have questions. | Much as | Much as marque la reconnaissance d’un avantage.
      Use the reduced concession marker: The review was positive, ___ somewhat brief. | albeit | Albeit peut précéder un adjectif modifié par un adverbe.
      Use the result marker meaning by doing so: We changed the time, ___ giving everyone a longer break. | thereby | La modification a donné ce résultat.
      Use whereas or whereby for a contrast: The old plan paid weekly, ___ the new one pays monthly. | whereas | Whereas met en regard deux fréquences.
      Complete the concessive linker: ___ the fact that help was available, we finished the work alone. | Despite | The fact est le nom qui permet la proposition en that.
      Join with despite + the -ing form: ___ (miss) the first train, we still arrived early. Give the whole opening. | Despite missing | Despite prend le complément en -ing.
      Use a linker meaning even so: The book is dense. ___, I would recommend it. | Nevertheless | La recommandation reste valable malgré la difficulté. | Nonetheless
      Use an adjective from the cue after albeit: Their answer was accurate, albeit ___ (briefly). | brief | Brief décrit answer par un adjectif.`,
      `Begin with Although: The lab was short-staffed, but it met the deadline. | Although the lab was short-staffed, it met the deadline. | Although permet de supprimer but en conservant la concession.
      Replace Although with Despite the fact that: Although the bill rose, demand stayed steady. | Despite the fact that the bill rose, demand stayed steady. | The fact that permet de garder la proposition avec son verbe.
      Begin with Despite and use -ing: Although Rina felt nervous, she spoke clearly. | Despite feeling nervous, Rina spoke clearly. | Feeling est le complément de despite et Rina en est le sujet implicite.
      Join using albeit: The path was safe. It was rather narrow. | The path was safe, albeit rather narrow. | Albeit introduit le groupe adjectival de concession.
      Join using whereas: The older model is repairable. The newer one is sealed. | The older model is repairable, whereas the newer one is sealed. | Whereas met en contraste les deux caractéristiques.
      Join using thereby and -ing: The director staggered entry times. This reduced crowding. | The director staggered entry times, thereby reducing crowding. | Thereby reducing exprime le résultat de l’échelonnement.
      Replace the second sentence’s opener with Nevertheless: The kit was expensive. Even so, the school bought it. | The kit was expensive. Nevertheless, the school bought it. | Nevertheless conserve la concession entre les deux phrases.
      Correct the linker: Despite the lights dimmed, the audience could read the screen. | Although the lights dimmed, the audience could read the screen. | La proposition complète demande although. | Despite the fact that the lights dimmed, the audience could read the screen.
      Begin with Much as: I value your feedback, but I cannot accept every change. | Much as I value your feedback, I cannot accept every change. | L’ouverture exprime la concession et remplace le lien en but. | Much as I value your feedback, I can't accept every change.
      Supply the correct result linker: The library allowed online renewals, whereas reducing late fees. Give the replacement word only. | thereby | Le second groupe exprime une conséquence de l’action.`,
    ],
  }),
  lesson({
    id: 'c1-hedging', title: 'Nuancer une affirmation selon les preuves',
    objective: 'Ajuster le degré de certitude, la portée et l’attribution d’une affirmation à ce que les données autorisent.',
    explanation: 'Pour nuancer une affirmation, choisis une formulation qui correspond à la force de la preuve. May ou might indique une possibilité. Suggest et appear présentent une conclusion provisoire. In this sample limite la portée à l’échantillon. According to attribue une affirmation à une source. Une association décrit des variables qui changent ensemble. Pour affirmer une cause, il faut des éléments qui soutiennent ce lien précis. Dans un texte académique, indique la limite concrète, comme la taille de l’échantillon ou la durée du suivi.',
    formulas: ['[s:the results] [v:suggest] that [c:interprétation]', '[s:sujet] [a:may / might] [v:base]', 'in [c:groupe observé], [c:constat]', '[s:a factor] [v:is associated with] [c:outcome]'],
    examples: `The pattern may reflect changing work schedules. | Cette tendance pourrait refléter une évolution des horaires de travail. | May présente une interprétation possible. | May presents a possible interpretation.
    In this sample, evening readers reported less fatigue. | Dans cet échantillon, les lecteurs du soir ont déclaré ressentir moins de fatigue. | La portée se limite aux personnes interrogées. | The scope is limited to the people surveyed.
    The findings suggest that clearer signs could reduce missed turns. | Les résultats laissent penser qu’une signalétique plus claire pourrait réduire les erreurs de trajet. | Suggest et could expriment une implication provisoire. | Suggest and could present a provisional implication.
    Longer commutes were associated with shorter lunch breaks. | Les trajets plus longs étaient associés à des pauses déjeuner plus courtes. | L’énoncé décrit une association. | The sentence states an association.
    According to the survey respondents, the new timetable was easier to follow. | Selon les répondants, le nouvel horaire était plus facile à suivre. | According to attribue précisément le jugement. | According to attributes the judgement to the respondents.`,
    important: ['Choisis une limite concrète comme in this sample, during the first month ou among respondents.', 'Sépare l’observation mesurée du mécanisme explicatif proposé.'],
    exception: 'Une mesure directement observée peut être énoncée de façon affirmative si son contexte est clair. Exemple original : Twenty-four of the sixty respondents chose the evening session.',
    error: ['The survey proves that early starts cause higher productivity.', 'The survey suggests that early starts are associated with higher self-reported productivity.', 'La correction indique la source, le type de résultat et la force du lien observé.'],
    hint: 'Repère ce que tu connais directement, ce que tu infères et à qui le résultat s’applique.',
    english: {
      title: 'Hedging claims to match the evidence',
      objective: 'Match certainty, scope and attribution to what the evidence supports.',
      explanation: 'Choose wording that matches the strength of the evidence. May and might present possibilities. Suggest and appear signal provisional conclusions. In this sample limits a claim to the people or cases studied. According to attributes a claim to a source. An association describes variables that vary together. A causal claim requires evidence for that specific link. In academic writing, name the concrete limitation, such as sample size or follow-up time.',
      important: ['Name a concrete limit such as in this sample, during the first month or among respondents.', 'Distinguish an observed result from a proposed explanation.'],
      exception: 'You can state a directly observed measurement confidently when its scope is clear. For example, twenty-four of the sixty respondents chose the evening session.',
      error: ['The survey proves that early starts cause higher productivity.', 'The survey suggests that early starts are associated with higher self-reported productivity.', 'The revision specifies the source, the type of result and the strength of the observed relationship.'],
      hint: 'Identify what you observed directly, what you inferred and whom the result applies to.',
    },
    source: ['img-reading', 'ang-reading', 'ang-academic-lexis', 'ielts'],
    exercises: [
      `Ten volunteers reported better sleep. Which claim matches the evidence? | The ten volunteers reported better sleep. | Le témoignage est limité au groupe observé. | The intervention cured insomnia. ~ The intervention improved sleep for everyone. ~ The ten volunteers reported better sleep.
      Which verb introduces a provisional interpretation? | suggest | Suggest exprime une conclusion possible. | prove conclusively ~ establish beyond doubt ~ suggest
      Which word identifies a possible, untested mechanism? Longer queues ___ reflect reduced staffing. | might | Might marque une explication possible. | always ~ might ~ demonstrably
      Which phrase attributes an opinion to a named group? | According to the participants | La locution précise à qui attribuer l’opinion. | Across all possible groups ~ According to the participants ~ As everyone knows
      Which phrase explicitly limits scope to the study sample? | in this sample | Le groupe de personnes étudié fixe la portée. | in every household ~ throughout the country ~ in this sample
      Commuting time and sick leave rose together. Which wording expresses association? | Commuting time was associated with sick leave. | Une association peut être formulée à partir des évolutions conjointes. | Commuting time caused every absence. ~ Commuting time was associated with sick leave. ~ Sick leave was definitely the sole cause of the longer commute.
      Which observation may be stated confidently if recorded accurately? | Twelve of the forty visitors chose the blue card. | Le nombre et le dénominateur sont directement observés. | The blue card is always more useful. ~ Twelve of the forty visitors chose the blue card. ~ The blue card will sell nationwide.
      Which wording marks the judgement as based on appearances? | The pattern appears to be seasonal. | Appears signale une lecture provisoire du motif. | The pattern guarantees a summer peak. ~ The pattern appears to be seasonal. ~ The pattern is universally recognised.
      Which statement separates the result and its proposed reason? | Attendance fell, possibly because of the fare increase. | Possibly limite le degré de certitude de l’explication. | The fare increase caused attendance to fall in every town. ~ It is certain that attendance fell only because of the fare increase. ~ Attendance fell, possibly because of the fare increase.
      Which claim stays within two weeks of observation? | Usage increased during the first two weeks. | La période mesurée délimite le résultat. | Usage increased during the first two weeks. ~ The increase will be permanent. ~ Usage must have increased throughout the year.`,
      `Use may: Early interest ___ (indicate) a wider demand. | may indicate | Après may, le verbe est à la base.
      Use the time limiter only: Sales rose ___ the first month. | during | During borne la période du constat. | in
      Use suggest, present: These interviews ___ that parking is a concern. | suggest | Le sujet pluriel prend la base suggest.
      Complete the attribution: ___ the survey, most evening users preferred the old route. | According to | According to introduit l’origine des réponses.
      Use appear, present: The pattern ___ (be) seasonal. | appears to be | Appears exprime une conclusion provisoire.
      Use the preposition in the association: Higher footfall was associated ___ longer waits. | with | Associated with est la construction attendue.
      Use the adjective possible as an adverb: Costs fell, ___ because of the bulk order. | possibly | Possibly qualifie l’explication.
      Limit scope with among: This view was common ___ respondents over sixty. | among | Among délimite le groupe de répondants.
      Use tend, present: Weekday visitors ___ (arrive) earlier. | tend to arrive | Tend to présente une tendance, avec la base du sujet pluriel.
      Use the noun evidence: There is insufficient ___ to establish a cause. | evidence | Evidence est indénombrable dans cette construction.`,
      `Rewrite using may: The light changed the birds’ feeding habits. | The light may have changed the birds’ feeding habits. | May have changed transforme la cause passée en possibilité. | The light may have changed the birds' feeding habits.
      Rewrite the result as associative: Longer study sessions caused higher scores. Use were associated. | Longer study sessions were associated with higher scores. | Were associated with indique le lien mesuré.
      Add in this sample at the beginning: Evening users were more likely to book ahead. | In this sample, evening users were more likely to book ahead. | Le complément initial limite la portée.
      Attribute with According to: The interviewed drivers said the route was stressful. | According to the interviewed drivers, the route was stressful. | Le jugement est attribué aux personnes interrogées. | According to the drivers interviewed, the route was stressful.
      Replace proves with a present-tense form of suggest: The exercise proves that spacing matters. | The exercise suggests that spacing matters. | Suggests limite le degré d’assurance de l’interprétation.
      Use appears to be: The change seems temporary. | The change appears to be temporary. | Appears to be signale un jugement provisoire.
      Keep only the recorded result: We tracked usage in May and June. Usage rose then, so it will keep rising forever. | Usage rose in May and June. | La réponse s’en tient à la période suivie. | Usage rose during May and June. ~ Usage increased in May and June.
      Express a possible past reason with might have: Delays occurred. Maybe dense fog caused them. Start with Dense fog. | Dense fog might have caused the delays. | Might have présente une cause passée possible.
      Replace the unqualified group with among the 28 respondents: Interest was high. | Interest was high among the 28 respondents. | Le complément cible le groupe étudié. | Among the 28 respondents, interest was high.
      Use tended to: People who booked earlier generally arrived on time. | People who booked earlier tended to arrive on time. | Tended to présente ce comportement comme une tendance.`,
    ],
  }),
  lesson({
    id: 'c1-lexical-precision', title: 'Précision lexicale et collocations académiques',
    objective: 'Choisir un mot selon les propriétés des données, sa construction et sa collocation.',
    explanation: 'Un synonyme apparent peut avoir une intensité, une construction ou un emploi différent. Fluctuate décrit un mouvement à la hausse et à la baisse et decline une réduction. Marginal qualifie un changement d’ampleur très faible. Dans un rapport statistique, statistically significant décrit un résultat au regard d’un test et d’un seuil. Substantial indique une ampleur importante. Attribute an effect to a factor présente une explication. Draw a conclusion, pose a challenge, and account for a share illustrent des combinaisons conventionnelles de mots.',
    formulas: ['[s:valeur] [v:fluctuates] between [t:borne basse] and [t:borne haute]', '[v:attribute] [c:effet] to [c:facteur]', '[s:partie] [v:accounts] for [c:proportion]', '[v:draw] [c:a tentative conclusion]'],
    examples: `The daily count fluctuated between twelve and thirty. | Le nombre quotidien a oscillé entre douze et trente. | Fluctuated indique des mouvements répétés. | Fluctuated indicates repeated changes in both directions.
    Output declined steadily over six months. | La production a diminué régulièrement pendant six mois. | Declined indique le sens et steadily la régularité. | Declined gives the direction and steadily the regularity.
    The engineers attributed the losses to a loose connector. | Les ingénieurs ont attribué les pertes à un connecteur mal fixé. | To introduit le facteur explicatif avancé. | To introduces the proposed explanation.
    Evening classes account for a third of all bookings. | Les cours du soir représentent un tiers des réservations. | Account for indique une part d’un total. | Account for gives a share of the total.
    The decrease was marginal, from 51% to 50.9%. | La baisse était minime, passant de 51 % à 50,9 %. | Marginal qualifie la faible ampleur. | Marginal indicates the small magnitude.`,
    important: ['Écris by pour la variation chiffrée et to pour la valeur atteinte.', 'Associe le mot au graphique ou à la mesure réelle avant de le choisir.'],
    exception: 'Significant peut signifier « important » dans un sens général. Statistically significant possède un sens technique lié à la méthode d’analyse.',
    error: ['The rate rose by 60%, from 50% to 60%.', 'The rate rose to 60%, from 50%.', 'To donne la valeur finale. Cette variation est de dix points de pourcentage.'],
    hint: 'Définis d’abord le mouvement en mots simples, puis choisis le verbe qui le décrit le plus exactement.',
    english: {
      title: 'Lexical precision and academic collocations',
      objective: 'Select words based on the data, their grammar and their usual collocations.',
      explanation: 'Apparent synonyms can have different intensities, constructions and uses. Fluctuate describes repeated movements up and down, and decline describes a reduction. Marginal marks a very small change. In a statistical report, statistically significant describes a result in relation to a test and a threshold. Substantial refers to magnitude. Attribute an effect to a factor introduces an explanation. Draw a conclusion, pose a challenge and account for a share are conventional collocations.',
      important: ['Use by for the amount of change and to for the value reached.', 'Check the pattern in the graph or data before choosing the word.'],
      exception: 'Significant can mean important in general usage. Statistically significant has a technical meaning tied to the method of analysis.',
      error: ['The rate rose by 60%, from 50% to 60%.', 'The rate rose to 60%, from 50%.', 'To gives the final value. The difference is ten percentage points.'],
      hint: 'Describe the movement in simple terms first, then pick the verb that matches it closely.',
    },
    source: ['ang-academic-lexis', 'ang-speaking', 'img-reading', 'ielts'],
    exercises: [
      `The count was 18, then 24, then 17, then 23. Which verb fits? | fluctuated | La série varie dans les deux sens. | declined steadily ~ remained stable ~ fluctuated
      Numbers fell a little each week over a term. Which expression fits? | declined gradually | Le mouvement est à la baisse et progressif. | rose sharply ~ declined gradually ~ fluctuated wildly
      The difference was extremely small. Which adjective fits? | marginal | Marginal qualifie une variation minime. | marginal ~ substantial ~ dramatic
      Which phrase describes a large change without interpreting a statistical test? | a substantial increase | Substantial indique l’ampleur du changement. | a negligible increase ~ a statistically significant increase ~ a substantial increase
      Analysts attributed the shortfall ___ a stock shortage. | to | Attribute an effect to its cause. | from ~ with ~ to
      Which collocation means form an interpretation after analysis? | draw a conclusion | Draw a conclusion est la combinaison consacrée. | pose a conclusion ~ draw a conclusion ~ attribute a conclusion
      Which wording means exactly 41% is the final value? | The share rose to 41%. | To indique le point d’arrivée. | The share rose to 41%. ~ The share rose by 41%. ~ The share was 41 percentage points higher.
      Which wording gives the magnitude of a fall in units? | The count fell by twenty. | By quantifie la variation. | The count fell to twenty. ~ The count fell by twenty. ~ The count started at twenty.
      The delays ___ a challenge for the team. | posed | Posed a challenge est la collocation usuelle. | drew ~ accounted ~ posed
      Online orders ___ for 60% of revenue. | account | Account for introduit une part du total. | attribute ~ account ~ fluctuate`,
      `Use fluctuate, simple past: Demand ___ between one and three tonnes. | fluctuated | La demande fait des allers-retours entre les bornes.
      Complete the preposition: Price rose ___ ten euros, from twenty to thirty. | by | By introduit la différence de dix euros.
      Complete the preposition: Price rose ___ thirty euros, from twenty. | to | To introduit la valeur finale.
      Complete the collocation: The review ___ a problem, past tense of pose. | posed | Pose a problem signifie soulever un problème.
      Use draw, simple past: We ___ a tentative conclusion from the interviews. | drew | Drew est le prétérit de draw.
      Complete with the conventional preposition: They attributed the error ___ a conversion mistake. | to | Le facteur explicatif suit to.
      We recorded a ___ (margin) change of 0.05 points. | marginal | L’adjectif marginal décrit la très faible ampleur.
      Group tickets account ___ most reservations. | for | For introduit la proportion.
      Use the adverb form of steady: Sales declined ___ every week. | steadily | Steadily qualifie la régularité du verbe declined.
      Use the adjective from substance meaning large: Delays imposed a ___ cost on the project. | substantial | Substantial exprime ici l’importance du coût.`,
      `Replace moved up and down with one verb: The number moved up and down throughout the year. | The number fluctuated throughout the year. | Fluctuated exprime les deux directions.
      Replace fell little by little with declined plus one adverb: Usage fell little by little. | Usage declined gradually. | Gradually décrit la baisse progressive.
      Correct the collocation: The researchers posed a conclusion. | The researchers drew a conclusion. | Draw s’associe couramment avec conclusion.
      Fix the preposition: The team attributed the improvement with a new filter. | The team attributed the improvement to a new filter. | Attributed … to introduit le facteur avancé.
      Use account for: Recycled parts represent one quarter of the total. | Recycled parts account for one quarter of the total. | Account for exprime une part du total. | Recycled parts account for a quarter of the total.
      Give the point change using by: The rate moved from 30% to 32%. | The rate rose by two percentage points. | La différence entre 30 % et 32 % est de deux points. | The rate rose by 2 percentage points. ~ The rate increased by two percentage points. ~ The rate increased by 2 percentage points.
      Give the final value using to: The index rose by 3, from 42. | The index rose to 45. | Quarante-deux plus trois donne quarante-cinq. | The index increased to 45.
      Use marginal: There was a very small improvement in the response rate. | There was a marginal improvement in the response rate. | Marginal remplace very small.
      Use pose a challenge in the simple past: The new schedule was difficult for part-time staff. | The new schedule posed a challenge for part-time staff. | Pose a challenge décrit la difficulté créée. | The new schedule posed a challenge to part-time staff.
      Remove the claim of a statistical test, but keep the large magnitude: There was a statistically significant difference. Use substantial. | There was a substantial difference. | Substantial exprime l’ampleur sans revendiquer un résultat statistique.`,
    ],
  }),
  lesson({
    id: 'c1-clefts-nominalisation', title: 'Phrases clivées et nominalisation',
    objective: 'Mettre en relief un élément nouveau et reprendre une idée sous une forme nominale claire.',
    explanation: 'La phrase clivée en It was X that met X au premier plan, souvent pour corriger une hypothèse. La structure What we need is X place le point central à la fin. La nominalisation reprend une action ou un état sous forme de nom, comme The road reopened puis the reopening of the road. Elle peut faire le lien entre deux phrases. Une chaîne de noms abstraits peut masquer l’auteur d’une action. Rétablis un verbe et nomme l’agent quand ils comptent pour l’argument.',
    formulas: ['It [v:is/was] [c:élément mis en relief] that [c:proposition]', 'What [s:sujet] [v:verbe] [a:is/was] [c:élément mis en relief]', '[s:agent] [v:decided] → [c:the decision by the agent]'],
    examples: `It was the north gate that remained open. | C’est la porte nord qui est restée ouverte. | La porte, plutôt que l’heure ou le bâtiment, répond à la question implicite. | The north gate answers the implicit question of which gate stayed open.
    What we need is an extra day. | Ce qu’il nous faut, c’est un jour de plus. | What we need introduit une attente. An extra day la comble. | What we need sets up an expectation. An extra day fulfils it.
    The station expanded last year. This expansion created three new platforms. | La gare s’est agrandie l’an dernier. Cet agrandissement a créé trois nouveaux quais. | This expansion reprend l’action sous forme nominale. | This expansion picks up the preceding action as a noun phrase.
    The library’s closure affected evening readers. | La fermeture de la bibliothèque a touché les lecteurs du soir. | Closure permet de parler de la fermeture comme d’un événement. | Closure names the event as a noun.
    It was after the vote that the objections arrived. | C’est après le vote que les objections sont arrivées. | Le groupe temporel est l’information mise en relief. | The time phrase is the focus.`,
    important: ['Mets l’information qui répond à la question implicite dans la partie mise en relief.', 'Garde l’agent visible si son rôle importe et si la nominalisation le ferait disparaître.'],
    exception: 'Dans une clivée, who est possible à la place de that pour une personne. Exemple original : It was Reza who spotted the crack.',
    error: ['What the centre needs it is a backup generator.', 'What the centre needs is a backup generator.', 'Toute la proposition What the centre needs forme déjà le sujet de is.'],
    hint: 'Imagine la question posée par ton lecteur. La partie mise en relief est la réponse en quelques mots.',
    english: {
      title: 'Cleft sentences and nominalisation',
      objective: 'Focus new information and refer back to an idea with a clear noun phrase.',
      explanation: 'An it-cleft puts one element in focus, often to correct an assumption. A what-cleft such as What we need is X puts the focus at the end. Nominalisation turns an action or state into a noun, as when The road reopened becomes the reopening of the road. It can link two sentences. A chain of abstract nouns can hide who did something. Restore a verb and name the agent when they matter to the point.',
      important: ['Put the answer to the implicit question in the focus position.', 'Keep the agent visible if their role matters and a nominalisation would hide it.'],
      exception: 'In an it-cleft, who can replace that when the focus is a person, as in It was Reza who spotted the crack.',
      error: ['What the centre needs it is a backup generator.', 'What the centre needs is a backup generator.', 'The whole clause What the centre needs is already the subject of is.'],
      hint: 'Imagine the reader’s question. The focus gives the answer in a few words.',
    },
    source: ['img-reading', 'ang-academic-lexis', 'cambridge-grammar'],
    exercises: [
      `Which sentence focuses on who repaired the door? | It was Nia who repaired the door. | Nia occupe la position de l’information mise en relief. | Nia repaired the door after lunch. ~ It was the door that Nia repaired. ~ It was Nia who repaired the door.
      Which sentence focuses on when the meeting ended? | It was at noon that the meeting ended. | At noon donne la réponse à la question temporelle. | It was the meeting that ended at noon. ~ It was at noon that the meeting ended. ~ What ended at noon was the meeting.
      What the staff need ___ advance notice. | is | La proposition en what constitue le sujet de is. | is ~ it is ~ being
      Which noun refers back to “The building was renovated”? | renovation | Renovation reprend l’action de rénover. | renovates ~ renovatingly ~ renovation
      The tram service expanded. This ___ brought two districts into the network. | expansion | Expansion reprend expanded dans la seconde phrase. | expanding ~ expansion ~ expansive
      Which wording keeps the decision maker clear and uses a finite action verb? | The council approved the permit. | Le nom council est le sujet de l’action approved. | An approval took place. ~ Permit approval was achieved. ~ The council approved the permit.
      Which what-cleft focuses on the needed object? | What the pilot needs is a better map. | A better map se place en fin de phrase pour recevoir l’accent. | It was the pilot who needed a map. ~ What the pilot needs is a better map. ~ What happened was that the pilot needed a map.
      Which nominalisation can refer back to “The lake froze”? | the freezing of the lake | The freezing nomme le processus. | frozen the lake ~ the lake freeze ~ the freezing of the lake
      It was the second test ___ revealed the error. | that | That est le relatif usuel avec le nom the second test. | whom ~ whose ~ that
      Which version clarifies what a named team did? | The engineers replaced the valve. | Le sujet et le verbe d’action rendent la responsabilité explicite. | The valve replacement operation occurred. ~ The engineers replaced the valve. ~ Valve replacement provision was implemented.`,
      `Use an it-cleft: It was the caretaker ___ turned off the lights. | who | Who peut introduire la suite après le nom d’une personne. | that
      Complete the it-cleft: It was in March ___ the appeal succeeded. | that | La clivée en it emploie that après le complément de temps.
      Choose the singular verb: What the site lacks ___ reliable lighting. | is | La proposition entière en what forme le sujet.
      Use the noun from decide: The board’s ___ was announced at noon. | decision | Decision nomme le choix du conseil.
      Use the noun from close: The ___ of the crossing disrupted the route. | closure | Closure désigne l’interruption de l’accès. | closing
      Use the noun from expand: This ___ created room for two more desks. | expansion | Expansion reprend l’agrandissement.
      Use the noun from revise: The committee requested a ___ of the first section. | revision | Revision nomme le travail demandé.
      Complete the nominal group: The rejection ___ the offer surprised the staff. | of | Of indique ce qui a été rejeté.
      Use the noun from approve: Formal ___ arrived the following morning. | approval | Approval nomme la décision favorable.
      Complete the what-cleft: ___ surprised us was the short wait. | What | What forme la proposition sujet.`,
      `Start with It was and focus on Leila: Leila fixed the switch. | It was Leila who fixed the switch. | La responsable de l’action devient le point focal. | It was Leila that fixed the switch.
      Start with It was and focus on time: The damage occurred after midnight. | It was after midnight that the damage occurred. | After midnight occupe la position focalisée.
      Start with What: We need a new password. | What we need is a new password. | Le groupe a new password reçoit l’accent de fin.
      Replace They rejected the offer with a nominal subject: They rejected the offer. This surprised us. | Their rejection of the offer surprised us. | Rejection transforme l’action en sujet tout en conservant l’agent. | The rejection of the offer surprised us.
      Use expansion to refer back to “The market expanded.” Complete: The market expanded. ___ helped local traders. | This expansion | This assure le lien avec la phrase précédente. | The expansion
      Correct the extra pronoun: What I want it is a quieter room. | What I want is a quieter room. | What I want est déjà le sujet du verbe is.
      Use a finite verb from replace: The replacement of the filter by the assistant took place on Monday. | The assistant replaced the filter on Monday. | L’agent devient le sujet du verbe d’action.
      Start with It was and focus on the object: Rory chose the blue folder. | It was the blue folder that Rory chose. | Le dossier choisi occupe la position focalisée.
      Use closure as the subject: The dock closed, which delayed the ferry. | The closure of the dock delayed the ferry. | Closure nomme l’événement responsable du retard. | The dock’s closure delayed the ferry. ~ The dock's closure delayed the ferry.
      Start with What and focus on the outcome: The sudden price drop surprised everyone. | What surprised everyone was the sudden price drop. | La cause de la surprise reçoit l’accent en fin de phrase.`,
    ],
  }),
  lesson({
    id: 'c1-critical-reading', title: 'Lecture critique et inférences justifiées',
    objective: 'Distinguer ce que le texte constate, ce qu’il suggère et ce qu’il laisse hors champ.',
    explanation: 'Une observation est un fait présenté par le texte comme vu, mesuré ou enregistré. Une inférence relie cette observation à une interprétation. Pour justifier la tienne, cite un détail qui privilégie une lecture parmi les autres. Repère aussi les restrictions qui bornent une idée, l’hypothèse implicite nécessaire à un argument et les données que l’auteur a exclues. Si un passage présente les résultats pour un seul groupe, sa conclusion vaut d’abord pour ce groupe. Dans une question fermée, appuie ta réponse sur le passage fourni.',
    formulas: ['Détail du passage → observation', 'Détail + lien logique → inférence', 'Données manquantes → portée limitée', 'Adverbe ou concession → degré de certitude'],
    examples: `The testing room was empty at noon. The sign on its door read “Back at one”. | La salle d’essai était vide à midi. L’écriteau sur sa porte indiquait « De retour à treize heures ». | La salle vide est observée. La pause temporaire est une inférence raisonnable. | The empty room is observed. A temporary break is a reasonable inference.
    The review included only clients who renewed their contracts. | L’étude ne portait que sur les clients qui avaient renouvelé leur contrat. | Only exclut le groupe des clients partis. | Only excludes clients who left.
    The first results are encouraging, though the batteries were tested indoors. | Les premiers résultats sont encourageants, bien que les batteries aient été testées à l’intérieur. | Though signale une limite pour généraliser aux conditions extérieures. | Though signals a limit on generalising to outdoor conditions.
    The editor placed the most surprising figures first. | La rédactrice a placé les chiffres les plus surprenants en premier. | L’ordre est une décision de présentation qui peut orienter l’attention. | The sequence is a presentation choice that may guide attention.
    The building filled after the advertisement appeared. | Le bâtiment s’est rempli après la diffusion de l’annonce. | After confirme la succession des événements. Des éléments supplémentaires pourraient établir un lien causal. | After establishes sequence. Further evidence could establish a causal link.`,
    important: ['Repère les mots qui limitent la portée, comme only, some, in winter et to date.', 'Une cause, un motif ou une intention demande des indices plus précis qu’une succession.'],
    exception: 'Une inférence peut être très forte quand plusieurs détails convergent. Garde la nuance inscrite dans la question, entre possible, likely et explicitly stated.',
    error: ['The article says the new tool caused the improvement.', 'The article reports that scores rose after the tool was introduced.', 'La chronologie suffit à la seconde affirmation. Le lien causal nécessiterait d’autres éléments.'],
    hint: 'Souligne l’indice exact du passage et compare-le avec chaque mot de la réponse.',
    english: {
      title: 'Critical reading and supported inferences',
      objective: 'Separate what a text observes, what it suggests and what it leaves out.',
      explanation: 'An observation is something the text presents as seen, measured or recorded. An inference connects that observation to an interpretation. Support your reading with a detail that favours it over alternatives. Notice qualifications that narrow a claim, assumptions an argument depends on and evidence the writer leaves out. If a passage reports results for one group, the conclusion first applies to that group. Base a closed-question response on the supplied passage.',
      important: ['Look for modifiers that constrain scope, such as only, some, in winter and to date.', 'Evidence for cause, motive or intent needs more than the sequence of events.'],
      exception: 'An inference can be strong when several clues point the same way. Retain the distinction between possible, likely and explicitly stated in the question.',
      error: ['The article says the new tool caused the improvement.', 'The article reports that scores rose after the tool was introduced.', 'The timing supports the second statement. A causal link would require more evidence.'],
      hint: 'Underline the exact clue in the passage and compare it with each word of your answer.',
    },
    source: ['img-reading', 'ang-reading', 'ielts'],
    exercises: [
      `“The council counted bus users on four dry days. It proposed a covered stop for winter.” Which detail limits the evidence? | Users were counted only on dry days. | Les jours de pluie n’entrent pas dans ce relevé. | The proposal was definitely voted down. ~ Users were counted only on dry days. ~ The bus company counted its costs.
      “A sharp drop followed the fee increase. No comparison site was observed.” Which conclusion is supported? | The drop occurred after the fee increased. | Followed établit l’ordre des deux événements. | The higher fee definitely caused the drop. ~ The comparison site recorded the same drop. ~ The drop occurred after the fee increased.
      “The dictionary displays popular searches first.” What follows about visibility? | Ranking affects which entries readers see first. | Popular searches first décrit une mise en avant par classement. | Ranking affects which entries readers see first. ~ Readers all use the same words. ~ All entries receive equal attention.
      “Reviewers liked the interface. However, they had already used an earlier version.” Why include the second sentence? | To qualify how widely the results may apply | L’expérience préalable du groupe limite la généralisation aux nouveaux utilisateurs. | To argue that the reviews were fabricated ~ To qualify how widely the results may apply ~ To prove the interface is impossible to learn
      “The notes record blank parts of the map. The author calls them ‘promising’.” What is most likely implied? | The blanks present opportunities for further work. | Promising présente favorablement un espace exploratoire. | The blanks present opportunities for further work. ~ The map contains no useful records. ~ The author wants the blanks to disappear from view.
      “Only current subscribers took part in the survey.” Which group is missing? | Former subscribers | Former subscribers ne font pas partie des abonnés actuels. | Current subscribers ~ Former subscribers ~ All subscribers who answered the survey
      “The editor repeated the claim in each summary, but offered just one original citation.” What distinction matters? | Frequency of mention and amount of independent evidence | La répétition n’ajoute aucune source indépendante dans ce passage. | Frequency of mention and amount of independent evidence ~ Word count and number of editors ~ Author surname and article date
      “A grower says that buyers prefer small boxes because small boxes sold first. The grower placed those boxes right at the entrance.” Which assumption supports the preference claim? | Placement had no effect on what sold first. | Cette hypothèse permet d’attribuer le résultat à la préférence plutôt qu’à l’emplacement. | Small boxes were more expensive. ~ Placement had no effect on what sold first. ~ All customers walked past the entrance.
      “The plan seems feasible, provided the land is available.” How certain is the assessment? | It depends on a condition. | Provided introduit la condition de faisabilité. | It is certain under all circumstances. ~ The land has already been purchased. ~ It depends on a condition.
      “The agency notes three gains, then identifies a cost in a footnote.” What can we infer about the presentation? | The gains are more prominent than the cost. | La présentation donne aux gains une position plus visible. | The footnote proves the cost is zero. ~ The gains are more prominent than the cost. ~ The agency lists no costs.`,
      `“The results apply only to weekday bookings.” Copy the one word that limits scope. | only | Only exclut les réservations faites à d’autres moments.
      “The figures suggest that the change helped.” Copy the one verb that makes the conclusion provisional. | suggest | Suggest annonce une interprétation provisoire.
      “The guests left after the lights went out.” Copy the word that establishes sequence. | after | After situe le départ après l’extinction.
      “The trials covered spring and summer, but omitted winter.” Which season is absent? | winter | Le passage indique explicitement que l’hiver a été omis.
      “Twelve of the forty drivers took the bypass.” How many took it? Give the number only. | 12 | Twelve est la quantité observée. | twelve
      “The reviewers say the route felt longer.” Who supplies the judgement? Give the noun phrase. | the reviewers | Say attribue le jugement à the reviewers. | reviewers
      “The guides saw a wet road and assumed an earlier shower.” Label the shower observation or inference. | inference | Le passage précise que la personne a déduit l’averse.
      “Although it is slower, the new train carries more bikes.” Copy the concession marker. | although | Although reconnaît la lenteur avant l’avantage.
      “The top result is chosen by an algorithm.” What determines which result comes first? Copy the agent phrase without by. | an algorithm | By introduit l’agent de la sélection. | algorithm
      “The benefit may persist, but nobody has tested it after June.” Copy the modal that signals uncertainty. | may | May présente la persistance comme possible.`,
      `“We sampled tenants who extended their leases.” Complete with the contrasting two-word group: The sample excluded ___ tenants. Use former before tenants and give the whole group. | former tenants | Les personnes ayant quitté le logement ne figurent pas dans ce groupe d’enquête. | the former tenants
      “The software was installed on Tuesday. Complaints fell on Wednesday.” Give the day of the observed fall. | Wednesday | La seconde phrase donne le repère précis.
      “The sample included only new users.” Copy the three words that describe who was included. | only new users | Ces mots donnent la portée du groupe étudié.
      “The lamps came on, then a delivery driver appeared.” Supply the sequence word from the passage. | then | Then relie les deux événements par leur ordre.
      “The landing was smooth, though the wind was strong.” Copy the full concession clause. | though the wind was strong | Le groupe en though concède une difficulté. | the wind was strong
      “The writer says the new display may be easier to read.” Is ease of reading presented as certain or possible? | possible | May marque une possibilité. | a possibility
      “The report lists visible cracks. It proposes a loose joint as the cause.” Give the two-word observation after visible. Use the adjective and noun. | visible cracks | Les fissures sont observées. La cause est proposée.
      “The orders rose in July. The report gives no figures for August.” Which month lacks evidence? | August | La seconde phrase nomme explicitement le mois absent.
      “Some visitors preferred the shorter route.” Replace the overstatement: All visitors preferred the shorter route. | Some visitors preferred the shorter route. | Some limite le nombre de visiteurs concernés.
      “The product was tested on a flat track. Hill performance remains unknown.” Give the two-word noun phrase naming the untested performance. | hill performance | Le passage présente la performance sur pente comme inconnue.`,
    ],
  }),
  lesson({
    id: 'c1-speaking-register', title: 'Registre et précision dans une réponse orale',
    objective: 'Développer une réponse spontanée, distinguer opinion et expérience et adapter le langage à l’interlocuteur.',
    explanation: 'À l’oral, une réponse directe peut devenir plus précise grâce à une raison et à un exemple. Si ton expérience est limitée, indique quand ou dans quel contexte ton avis s’applique. Utilise une tournure courante comme It depends pour introduire une condition pertinente. Une reformulation brève, par exemple What I mean is…, permet de préciser ton intention. Dans une discussion plus abstraite, examine un avantage ou une limite pour expliquer ton jugement. Les expressions apprises gagnent en naturel quand elles servent une idée personnelle et précise.',
    formulas: ['[c:réponse directe] + because [c:raison] + for example [c:exemple]', 'In my experience, [c:tendance personnelle]', 'It depends on [c:critère]', 'What I mean is [c:précision]'],
    examples: `I usually shop nearby because I can walk there. For instance, I buy bread on my way home. | En général, je fais mes courses près de chez moi parce que je peux y aller à pied. Par exemple, j’achète le pain en rentrant. | Une raison et un exemple précisent le choix. | A reason and example develop the choice.
    It depends on the time of year. In winter, I would rather stay indoors. | Cela dépend de la saison. En hiver, je préfère rester à l’intérieur. | La condition est nommée, puis illustrée. | The condition is named and then illustrated.
    In my experience, smaller teams settle routine decisions faster. | D’après mon expérience, les petites équipes règlent les décisions courantes plus vite. | L’expression limite la portée à l’expérience personnelle. | The phrase limits the scope to personal experience.
    What I mean is that I prefer to choose when I travel. | Ce que je veux dire, c’est que je préfère choisir quand je me déplace. | La reformulation isole l’idée centrale. | The reformulation singles out the main point.
    Online lessons save travel time, although some learners value the social side of a classroom. | Les cours en ligne font gagner du temps de trajet, même si certains apprécient les échanges en salle. | La concession ajoute une autre perspective précise. | The concession acknowledges a specific alternative perspective.`,
    important: ['Donne un détail concret qui fait avancer la réponse, comme un lieu, une fréquence ou une situation.', 'À l’oral, formule d’abord l’idée puis choisis le vocabulaire qui l’exprime naturellement.'],
    exception: 'Une question sur un fait simple peut appeler une réponse courte. Développe quand une raison ou un exemple ajoute une information pertinente.',
    error: ['I am of the irrefutable opinion that parks constitute an invariably superior environment.', 'I prefer parks because I can move around and get some fresh air.', 'La seconde formulation répond directement et donne une raison concrète.'],
    hint: 'Imagine une personne qui te demande « pourquoi ? » ou « dans quel cas ? ». Ajoute la précision qu’elle cherche.',
    english: {
      title: 'Register and precision in spoken answers',
      objective: 'Develop a spontaneous answer, distinguish opinion from experience and adapt your language to the listener.',
      explanation: 'A direct spoken response gains precision from a reason and an example. If your experience is limited, name the time or situation where it applies. A common phrase such as It depends can introduce a relevant condition. A brief reformulation such as What I mean is allows you to clarify. In a more abstract discussion, examine a specific benefit or limitation to develop your view. Learn expressions you can use naturally to convey a personal, precise idea.',
      important: ['Give a concrete detail that advances the answer, such as a place, frequency or situation.', 'Think of your point first, then choose words that sound natural for the conversation.'],
      exception: 'A question about a simple fact may warrant a brief answer. Develop your answer when a reason or example adds relevant information.',
      error: ['I am of the irrefutable opinion that parks constitute an invariably superior environment.', 'I prefer parks because I can move around and get some fresh air.', 'The revised answer is direct and gives a concrete reason.'],
      hint: 'Imagine the listener asking why or in which situation. Add the relevant detail.',
    },
    source: ['ang-speaking', 'ang-listening', 'img-grammar', 'ielts'],
    exercises: [
      `Which reply gives a preference and a reason in everyday speech? | I prefer the tram because it runs later. | La préférence répond à la question et because introduit un motif concret. | Pursuant to infrastructural considerations, all modes are optimal. ~ I prefer the tram because it runs later. ~ Yet furthermore, transport in a society.
      Which opener limits a claim to personal experience? | In my experience | L’expression indique l’origine personnelle du constat. | Beyond dispute ~ In every case ~ In my experience
      Which reply explains when a choice changes? | It depends on the weather. I cycle on dry days. | La condition et son effet sont explicites. | It depends on the weather. I cycle on dry days. ~ It depends on everything, really. ~ In summary, all cases are identical.
      Which phrase introduces an example? | For instance | For instance annonce un cas concret. | Despite that ~ For instance ~ In any case
      Which reply restates a point for clarity? | What I mean is that I use it for planning. | What I mean is signale une précision. | I mean yes, no, perhaps. ~ As stated above in the appended findings. ~ What I mean is that I use it for planning.
      Which response acknowledges a drawback to an online service? | It saves time, although you need a stable connection. | Although introduit une limite concrète. | It saves time, although you need a stable connection. ~ It saves time. Every user will have a perfect connection. ~ I have conclusively disproved the question.
      Which answer gives a concrete frequency? | I go twice a month. | Twice a month précise avec quelle fréquence la personne y va. | I attend with total dedication. ~ I go now and in the world. ~ I go twice a month.
      Which reply invites clarification politely? | Could you clarify what you mean by local? | Could you et clarify formulent une demande précise et polie. | Could you clarify what you mean by local? ~ The question is obviously wrong. ~ You should already know my answer.
      Which spoken answer makes a comparison explicit? | I find the library quieter than my flat. | Quieter than donne l’axe de comparaison. | I find the library in that location. ~ I find the library quieter than my flat. ~ The library is a superlative entity.
      Which reply introduces a preference without claiming everyone agrees? | Personally, I would choose the smaller class. | Personally limite la préférence au locuteur. | Everybody always chooses the smallest class. ~ Personally, I would choose the smaller class. ~ There is only one possible choice for humanity.`,
      `Complete the reason: I travel early ___ the roads are quieter. | because | Because introduit la raison. | since ~ as
      Start an example: For ___, I borrowed a bike last summer. | instance | For instance annonce un exemple. | example
      Complete the dependence phrase: It depends ___ the price. | on | Depend se construit avec on. | upon
      Use the noun from experience: In my ___, the evening classes are busier. | experience | In my experience situe le constat.
      Complete the clarification: What I ___ is that buses are easier with luggage. | mean | What I mean is introduit la reformulation.
      Complete the concession: I enjoy cooking, ___ I have little time on weekdays. Use although. | although | Although reconnaît la contrainte.
      Choose the preposition: I prefer walking ___ driving for short journeys. | to | Prefer X to Y compare deux activités.
      Complete a polite clarification: Could you ___ what you mean by practical? Use the verb from clarification. | clarify | Could you précède la base verbale clarify.
      Use an adverb from personal: ___, I would choose a morning session. | Personally | Personally porte sur la préférence exprimée.
      Use a frequency adverb meaning two times: I visit the market ___ a month. | twice | Twice a month précise la fréquence.`,
      `Give the reason with because: I like the sports hall. It is open late. | I like the sports hall because it is open late. | Because établit le lien entre préférence et raison. | I like the sports hall because it's open late.
      Rephrase as a personal preference starting with Personally: The smaller group suits me best. I would choose it. Use I would choose the smaller group. | Personally, I would choose the smaller group. | Personally limite l’affirmation à un choix individuel. | Personally, I'd choose the smaller group.
      Replace It varies with It depends on: It varies with the season. | It depends on the season. | La reformulation nomme le critère déterminant. | It depends upon the season.
      Add For example at the beginning: I call my grandmother every Sunday. | For example, I call my grandmother every Sunday. | L’expression marque le détail comme un exemple. | For instance, I call my grandmother every Sunday.
      A listener misheard your view. Start with What I mean is that: I want more time to practise. | What I mean is that I want more time to practise. | La tournure reformule clairement le besoin. | What I mean is that I want more time to practice.
      Begin with In my experience: Buses tend to be crowded before eight. | In my experience, buses tend to be crowded before eight. | Le début situe la tendance dans une expérience vécue.
      Use twice a week: I go to the pool two times every week. | I go to the pool twice a week. | Twice a week est l’expression de fréquence usuelle.
      Combine using although: The room is warm. It is quite small. Start with The room is warm. | The room is warm, although it is quite small. | Although ajoute la réserve en seconde proposition. | The room is warm, although it's quite small.
      Turn this into a polite clarification with Could you clarify: What do you mean by nearby? | Could you clarify what you mean by nearby? | La question indirecte garde l’ordre you mean.
      Make the comparison with prefer and to: For short journeys, I like cycling more than driving. | For short journeys, I prefer cycling to driving. | Prefer X to Y convient à cette comparaison. | I prefer cycling to driving for short journeys.`,
    ],
  }),
];
