const academicFormat = 'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-';

const source = (skill, label) => ({ label: `IELTS officiel · ${label}`, url: `${academicFormat}${skill}` });
const truth = ['True', 'False', 'Not Given'];
const opinion = ['Yes', 'No', 'Not Given'];

const listening = {
  title: 'IELTS Listening',
  minutes: 32,
  summary: '40 questions en quatre parties. Chaque enregistrement est diffusé une fois en examen. Sur ordinateur, comptez environ 30 à 34 minutes, dont deux minutes pour relire vos réponses. Les scripts originaux sont lus par une voix de synthèse.',
  source: source('listening', 'format Listening'),
  timingSource: { label: 'IDP IELTS · durée sur ordinateur', url: 'https://ielts.idp.com/uae/about/which-test-do-i-take/computer-delivered-ielts' },
  strategies: [
    'Avant la lecture audio, repérez le type de réponse attendu pour chaque blanc. Un tarif appelle un nombre, une adresse appelle un nom et parfois un numéro.',
    'Continuez après une réponse manquée. Écoutez les rectifications, notamment actually, instead et we moved it to, pour retrouver la décision finale.',
    'Pour un plan, localisez d’abord l’entrée et son orientation. Pour un appariement, écoutez les responsabilités ou les caractéristiques distinctives.',
    'Au dernier contrôle, vérifiez l’orthographe, les pluriels et la limite de mots indiquée dans chaque consigne.',
  ],
  dictations: [
    { title: 'Date et heure', text: 'The session starts at a quarter past six on the fourteenth of May.', tip: 'Distinguez fourteen de forty et écrivez la date en toutes lettres pour cette dictée.' },
    { title: 'Nombres et prix', text: 'The fee is fifteen pounds, but the deposit is fifty pounds.', tip: 'Écoutez l’accent tonique de fifteen et fifty.' },
    { title: 'Nom épelé', text: 'My surname is Clarke. That is C, L, A, R, K, E.', tip: 'Le e final est audible dans l’épellation.' },
    { title: 'Adresse', text: 'Please deliver the parcel to thirty-one Willow Lane, Flat Four B.', tip: 'Vérifiez le numéro, le type de voie et l’identifiant du logement.' },
  ],
  sections: [
    {
      title: 'Part 1 · Booking a repair workshop',
      text: `Maya: Good morning, Riverside Repair Hub. Maya speaking. How can I help?

Daniel: Hi. I saw your notice in a café about a class for people whose bikes need a bit of attention. Mine is usable, but the gears skip when I go uphill. I was going to book your advanced maintenance course until a friend pointed out that I don't even know how to take a wheel off.

Maya: Let's put you on the beginners' course, then. We call that workshop Bike Basics. You can bring your own bike or practise on one of ours, and everyone works on the same set of skills. The advanced session assumes you already know what all the tools are called. Can I take the name for the booking?

Daniel: Daniel Kershaw. The surname is K, E, R, S, H, A, W. Some people put an extra E near the end, especially if they've only heard it over the phone.

Maya: Thank you, Daniel. The café poster may still say the twelfth of June. That was correct when we printed it, but the centre is being used for a meeting that weekend. The class is now on the nineteenth of June. I can take a provisional booking if you need to check your calendar first.

Daniel: The new date actually suits me better. Is it still in the afternoon? I work some Saturday mornings, but I can swap with a colleague provided I give enough notice.

Maya: Yes. The doors open at one thirty in the afternoon so we can check everyone in. The instructor starts the workshop at two fifteen. People often remember the earlier time because it's shown on the door, but they're welcome to arrive any time before the teaching starts. Payment is twenty-two pounds per person. That includes the use of all our tools and a printed guide to take home.

Daniel: Twenty-two is fine. My neighbour mentioned a discount for people who volunteer at the hub, but I'm not a member. What should I bring apart from the bike?

Maya: You can borrow an apron and goggles from us. We do need you to bring gloves of your own because the fit matters. Ordinary gardening ones are fine if they're clean. We deliberately use equipment people already have at home, so you won't be asked to buy a kit during the class.

Daniel: That's useful. I'm coming on the bus, so I should use one of your bikes to practise on. Is the workshop near the library on King Street? I remember seeing a room with a repair sign there.

Maya: That room takes donations. The workshop entrance is at eighteen Willow Lane. The front door looks like it belongs to the shop next door, so look for the little wheel painted above it. Please use that door instead of following the signs down to our storage yard.

Daniel: Right. Do you need my mobile number? I switch the phone off while I'm at work, but you can leave a message if you need me urgently.

Maya: An email address is enough for the booking. You'll receive a confirmation as soon as I save this, but that message won't have the route from the bus stop. We send a map by email the day before the class, along with a reminder about what to bring. That's especially handy if you've never been to this part of town.

Daniel: Sounds good. What happens if I fall ill and have to cancel? My current shift is fixed, but it's possible someone might ask me to cover at short notice.

Maya: You can get a full refund if you give forty-eight hours' notice. After that, the best we can do is transfer the booking to another date if there's a place free. People can offer their place to a friend at any point, though we need the new name before the class starts.

Daniel: Excellent. I think I'll come with a friend, but she can book separately. Does she need to be a cyclist?

Maya: Anyone can book. The safety rule is that participants must be at least sixteen. Some of our other workshops take younger visitors with an adult, which may be what she's seen online. Once your friend has booked, tell her to reply to her confirmation if you both want to share a bench.

Daniel: Thanks, Maya. I'll check my email when I get home.`,
      questions: [
        ['Complete the booking form. Write NO MORE THAN TWO WORDS. Workshop: ___', 'Bike Basics', 'La conseillère donne le nom du cours débutant.', null, 'We call that workshop Bike Basics.'],
        ['Complete the form. Write ONE WORD. Customer surname: Daniel ___', 'Kershaw', 'Le nom est suivi de son épellation complète.', null, 'The surname is K, E, R, S, H, A, W.'],
        ['Complete the form. Write a day and a month. Revised workshop date: ___', '19 June|19th June|19th of June|June 19|June 19th|June nineteenth|nineteenth of June|19/06|19/6', 'Le 12 correspond à l’ancienne date annoncée sur l’affiche.', null, 'The class is now on the nineteenth of June.'],
        ['What time does teaching start?', '2:15 p.m.', '13 h 30 est l’heure d’ouverture des portes.', ['1:30 p.m.', '2:00 p.m.', '2:15 p.m.'], 'The instructor starts the workshop at two fifteen.'],
        ['Complete the form. Write ONE NUMBER. Workshop fee per person: £___', '22', 'Le prix inclut l’usage des outils et le guide.', null, 'Payment is twenty-two pounds per person.'],
        ['Complete the form. Write ONE WORD. Each participant must bring their own ___', 'gloves', 'Le tablier et les lunettes sont prêtés. Les gants doivent être à la bonne taille.', null, 'We do need you to bring gloves of your own because the fit matters.'],
        ['Complete the form. Write NO MORE THAN TWO WORDS AND A NUMBER. Entrance address: ___', '18 Willow Lane|eighteen Willow Lane', 'King Street correspond au point de dépôt, pas à l’atelier.', null, 'The workshop entrance is at eighteen Willow Lane.'],
        ['Complete the form. Write ONE WORD. One day before the class, participants will receive a ___', 'map', 'Le plan est envoyé la veille du cours. La confirmation arrive dès la réservation.', null, 'We send a map by email the day before the class'],
        ['Complete the form. Write ONE NUMBER. Notice required for a full refund: ___ hours', '48', 'Ce délai permet le remboursement intégral.', null, 'You can get a full refund if you give forty-eight hours’ notice.'],
        ['Complete the form. Write ONE NUMBER. Minimum participant age: ___', '16', 'D’autres ateliers acceptent des personnes plus jeunes, mais celui-ci impose 16 ans.', null, 'The safety rule is that participants must be at least sixteen.'],
      ],
    },
    {
      title: 'Part 2 · A tour of Marshfield Library',
      visual: `<table><caption>Ground floor plan · north is at the top</caption><thead><tr><th>West</th><th>Centre</th><th>East</th></tr></thead><tbody><tr><td>Room A</td><td>Room B</td><td>Room C</td></tr><tr><td>Room D</td><td>Main corridor</td><td>Room E</td></tr><tr><td>Room F</td><td>South entrance ↑</td><td>Room G</td></tr></tbody></table>`,
      text: `Welcome to Marshfield Library. I'm Leon, one of the volunteers. Most of you will be regular visitors to the old building by the market square, so bear with me while I explain what's changed. For its first year the council thought this building would only open in the afternoons. Local businesses and residents argued for longer hours, and we've now settled on opening early on weekdays. On Saturdays we still open later, as you might have noticed this morning. I'm going to describe the ground floor first, and then we'll walk through it together. Please look at the plan with the entrance at the bottom.

When you walk through the south entrance, you face north. The room immediately to your left is the returns room. You can use it whenever the library is open, including evenings when fewer staff are present. Many people used to hand books back at the information desk, but the new machine is quicker. Late returns are still recorded in the same way as before. You can also bring in books borrowed from another library in the same district.

Now go one row north and look to the east side of the central corridor. That's the repair café, which used to meet in the community hall. We were originally going to put it next to the entrance, but we moved it away from the doors because the volunteers need a room where they can leave equipment set up throughout the week. The room near the entrance on the east is currently used by library staff to sort deliveries, so please don't go in there.

At the far end, take the door in the middle. That's our quiet study room. People studying for exams can reserve a desk there, and there's also a desk available for anyone who arrives without a reservation. At the top left corner on your plan, in the room west of the quiet study area, we've put the local archive. Much of this material has never been digitised. If you're curious about the history of your street, you can book a time with a member of staff and look at the old photographs and directories together.

Finally, on the far right of that same northern row is the children's studio. It has no direct entrance from the corridor, so please follow the signs from the quiet study room. The studio is soundproofed because the two spaces are next to each other. We're expecting the book club to use the room west of the main corridor. That's still being painted, so we'll leave it off today's route.

A few things to know before you sign up for any of our activities. You can book a computer for two hours. We did trial one-hour slots, but then people completing lengthy application forms had to move halfway through. If a computer is free afterwards, speak to the desk before you simply carry on. Your session does not extend automatically. You can bring a laptop and work in the general reading area without booking a desk.

As for printing, it used to be cash only. In this building you pay with your library card. The staff at the desk can put credit on it if you've run out. The printer by the desk offers colour and black and white, and the fee is shown before you send anything. Sometimes people take their card out before the last page comes through, so leave it in until the screen tells you to remove it.

Next month's Wednesday programme includes a digital help session. Participants of all ages can come, whether they have a small question about changing a phone setting or want to set up a new account. You should bring your own device. We can demonstrate on one of ours if necessary, but you're much more likely to remember how to do something when you've tried it on the actual device you'll use at home.

We're also starting a books-by-post service. It is for people who cannot travel to the library. Initially there was talk of making it available to anyone who lives outside the town centre, but for now it's reserved for readers who have difficulty getting here. And finally, if you'd like to volunteer, we'll ask you to attend an introduction. It used to be called a training interview, which made it sound more formal than it is. Sign up at the information desk after the tour, and we'll give you a choice of dates.`,
      questions: [
        ['Label the plan. Where is the returns room?', 'Room F', 'Depuis l’entrée sud, la pièce immédiatement à gauche est celle du retour des livres.', ['Room A', 'Room D', 'Room F', 'Room G'], 'The room immediately to your left is the returns room.'],
        ['Label the plan. Where is the repair café?', 'Room E', 'Avancez d’une rangée vers le nord. La pièce est à l’est du couloir.', ['Room B', 'Room D', 'Room E', 'Room G'], 'Now go one row north and look to the east side of the central corridor. That’s the repair café'],
        ['Label the plan. Where is the quiet study room?', 'Room B', 'Au fond, la porte centrale mène à la salle calme.', ['Room A', 'Room B', 'Room C', 'Room D'], 'At the far end, take the door in the middle. That’s our quiet study room.'],
        ['Label the plan. Where is the local archive?', 'Room A', 'La salle est au nord-ouest, à gauche de la salle calme.', ['Room A', 'Room C', 'Room D', 'Room F'], 'At the top left corner on your plan, in the room west of the quiet study area, we’ve put the local archive.'],
        ['Label the plan. Where is the children’s studio?', 'Room C', 'Il est à l’extrémité est de la même rangée nord.', ['Room A', 'Room C', 'Room E', 'Room G'], 'on the far right of that same northern row is the children’s studio'],
        ['How long is a regular computer reservation?', 'Two hours', 'Le créneau d’une heure a été testé puis abandonné.', ['One hour', 'Two hours', 'Three hours'], 'You can book a computer for two hours.'],
        ['How do visitors pay for printing?', 'With a library card', 'Le paiement en espèces correspond à l’ancien bâtiment.', ['With a library card', 'With a bank card', 'With cash'], 'In this building you pay with your library card.'],
        ['What should participants bring to the digital help session?', 'Their own device', 'La bibliothèque peut dépanner, mais la consigne donne la priorité à l’appareil personnel.', ['A photo ID', 'Their own device', 'A printed form'], 'You should bring your own device.'],
        ['Who can currently use the postal book service?', 'Readers unable to visit', 'Le projet prévoyait un périmètre plus large. L’accès actuel est réservé aux personnes qui ne peuvent se déplacer.', ['All people outside the town centre', 'Everyone with a library card', 'Readers unable to visit'], 'It is for people who cannot travel to the library.'],
        ['Complete the note. Write ONE WORD. Before volunteering, attend an ___.', 'introduction', 'Le nom de la première rencontre est introduction. Training interview est l’ancienne appellation.', null, 'if you’d like to volunteer, we’ll ask you to attend an introduction.'],
      ],
    },
    {
      title: 'Part 3 · Evaluating a campus food-waste project',
      text: `Priya: I read the tutor's email about our project meeting. She asked us to narrow the question before we collect anything else. In the original proposal, we were going to compare food waste across all the campus cafés. But they prepare different dishes in different ways, and some of them don't have records of how many meals they serve.

Hugo: Exactly. We should measure what happens when one café offers a choice of portion size. We can spend one week measuring the waste before that change and one week after. The supervisor suggested looking at customer satisfaction too, but we have enough time to answer only one main question properly. We can still mention comments we hear during service.

Priya: That's more manageable. The other thing we have to settle is what counts as waste. The manager is happy for us to weigh what's left on customers' plates. The staff already collect peelings and things that are never served, so combining those with leftovers would make it harder to see the effect of portion size.

Hugo: Right. I was worried we'd get only a total for each day, but the kitchen can record the number of meals sold. So our main result should be the weight per meal. A large total might mean we had more customers that day. We should also write down which meals were available, although that record will go in the appendix, not the main result. And we shouldn't assume that all the food left on plates came from one dish.

Priya: Good. We also need to agree on the way we check the measurement. I thought I'd just weigh the first bin twice, but then it occurred to me that this only tells us about one set of leftovers. The café has an unopened bag of flour that we could weigh just before each session. That way, if the scale changes over time, we'll see it. And we'll weigh each container empty so we don't accidentally include its weight.

Hugo: What do you think about asking customers why they leave food?

Priya: A full interview would interrupt lunch. The café could leave a short feedback card on the tables, and people who have time could tick a box or write one sentence. We can say how many cards were returned, but we can't treat those answers as typical of everyone. People with strong opinions might be more likely to reply.

Hugo: True. Now shall we divide up the work? I'm happy to enter the figures when we have them. I thought it would help if we keep the values in one file. Can you run the checks on the data, such as looking for dates that appear twice, before I produce the charts?

Priya: Yes, I can handle that. And Nina offered to ask the café manager to approve the feedback card. She works the early shift near the café, so she can print it and go over the wording in person. I could email the manager, but it would probably take three or four messages to settle something they can do in a few minutes face to face.

Hugo: Shall we ask Callum to write the limitations section? In his last project he was good at separating the things we can improve now from the things we'd need a much larger study to investigate. He might also help me with the graphs later, but I'll ask him to take responsibility for that section first.

Priya: Good. For the final presentation, I want to show actual portions. I brought photos from last semester, but the café has replaced its plates, so those pictures make the portions look very different. Let's bring two clean plates to the room and put sample portions on them. We can ask people to estimate the difference before we show them the data.

Hugo: That sounds much clearer than describing the grams on a slide. What do we say if the result looks promising?

Priya: I'd say that the café could extend the trial for a month. Two weeks are enough for us to learn how to run the project, but the weather, the dish of the day or even timetables might have influenced the result. A longer trial at the same café will give better evidence before the university spends money on new signs at every location.

Hugo: Fair enough. I'll make a note of that for our meeting.`,
      questions: [
        ['What will the students investigate?', 'Portion choice in one café', 'Ils abandonnent la comparaison de tous les cafés au profit d’une intervention ciblée.', ['Satisfaction across all cafés', 'Portion choice in one café', 'Purchasing patterns in several cafés'], 'We should measure what happens when one café offers a choice of portion size.'],
        ['What material will they weigh?', 'Food left on plates', 'Les déchets de préparation sont déjà collectés séparément.', ['Food left on plates', 'Kitchen peelings', 'Meals left unsold'], 'The manager is happy for us to weigh what’s left on customers’ plates.'],
        ['Complete the note. Write ONE WORD. Main measure: weight per ___.', 'meal', 'Diviser par les repas permet de tenir compte de la fréquentation.', null, 'our main result should be the weight per meal'],
        ['Complete the note. Write ONE WORD. Test the scale with a bag of ___.', 'flour', 'Le sac non ouvert fournit un poids stable d’une session à l’autre.', null, 'an unopened bag of flour that we could weigh just before each session'],
        ['What concern does Priya raise about the feedback cards?', 'Respondents may be unrepresentative', 'Les personnes ayant un avis fort pourraient répondre davantage.', ['The wording is too technical', 'Respondents may be unrepresentative', 'The forms will be filled in twice'], 'People with strong opinions might be more likely to reply.'],
        ['Match a team member to this responsibility: Hugo.', 'Enter the figures', 'Hugo se propose de saisir les chiffres.', ['Enter the figures', 'Check the data', 'Approve the card with the manager', 'Write the limitations'], 'I’m happy to enter the figures when we have them.'],
        ['Match a team member to this responsibility: Priya.', 'Check the data', 'Priya accepte de vérifier les données et les dates en double.', ['Enter the figures', 'Check the data', 'Approve the card with the manager', 'Write the limitations'], 'Can you run the checks on the data, such as looking for dates that appear twice, before I produce the charts?'],
        ['Match a team member to this responsibility: Nina.', 'Approve the card with the manager', 'Nina rencontrera le responsable pour faire valider le document.', ['Enter the figures', 'Check the data', 'Approve the card with the manager', 'Write the limitations'], 'Nina offered to ask the café manager to approve the feedback card.'],
        ['Match a team member to this responsibility: Callum.', 'Write the limitations', 'Il pourra aider sur les graphiques plus tard. Sa responsabilité principale est la rédaction des limites.', ['Enter the figures', 'Check the data', 'Approve the card with the manager', 'Write the limitations'], 'Shall we ask Callum to write the limitations section?'],
        ['What will the students use to show portion sizes in the presentation?', 'Plates with sample portions', 'Les clichés datent de l’ancien service de vaisselle. Les étudiants veulent montrer deux portions.', ['Photos from the previous semester', 'A diagram with weights in grams', 'Plates with sample portions'], 'Let’s bring two clean plates to the room and put sample portions on them.'],
      ],
    },
    {
      title: 'Part 4 · The science of measuring urban shade',
      text: `Today I'd like to explain how a team of researchers mapped shade in a district that was losing several of its mature trees. The council needed to decide where to plant new ones. It already knew how many trees there were and roughly how large they were, but those details didn't tell it where pedestrians actually experienced heat. The researchers therefore began with a survey of walking routes. Their first principle was to prioritise streets leading to bus stops. People tend to stop and wait there, so providing shade in the right places would have a sizeable benefit even if the wider network took years to improve.

You might assume the obvious starting point would be a photograph with the sun overhead. In fact, the most useful images were taken at three in the afternoon. At that time the sun cast longer shadows, and the researchers could see which side of each street was already protected when temperatures were often highest. A midday photograph was still useful for estimating the area covered by leaves, but it answered a different question. It was also important to compare pictures taken at similar times of day so that a shift in shadows could be attributed to a change on the ground.

The team measured surface temperature with an infrared camera. You may have used a similar device to find where heat escapes through a window. This technique can compare the temperature of a stone pavement with that of a planted area nearby. It does not capture exactly how warm a person feels. A breeze, for example, may make someone feel much more comfortable without making the pavement immediately cooler. To understand conditions closer to a person's experience, the team installed another type of instrument at pedestrian level. These sensors had to be placed inside white shields. The shields prevented direct sunlight from heating the instrument while allowing air to move freely around it.

Some results challenged what the project sponsors had expected. The darkest pavements were frequently the warmest surfaces, even at sites where two pavements were equally exposed to the sun. That finding was easy to explain because darker surfaces may absorb more energy. But the shaded pavements still differed from one another, so the researchers decided they would have to keep track of pavement colour in future comparisons. A wider research project could also account for materials and how much water each surface retained after rain.

We now turn to the computer model. Earlier maps used the same tree shape at every point, essentially a circle of similar size. The updated model added the height of nearby buildings. That change mattered especially in narrow streets, where a building could shade an area hours before a new tree would. There are plans to include local wind conditions as well, but the research team does not yet have enough reliable measurements to do that. A model with fewer input variables can still be useful, provided that its limits are taken into account when interpreting the result.

The next step was to validate the map. The team selected several points and asked local volunteers to note when shade reached a marker on the ground. One of the surprises came from a canvas awning, which produced a patch of shade the model had missed completely. An awning had never appeared on the earlier city maps, so the computer had no way of knowing it was there. That discovery encouraged the team to keep a separate register of temporary objects and tell users when the online map had last been updated.

After the study, the planners did not publish a list of streets ranked from best to worst. They produced a map in which different colours represented different levels of confidence. If an area had been visited often and the observations agreed, its colour was clear. If it had only been observed once, the display was pale. This helped staff distinguish a finding from an area they needed to check. A final issue was maintenance. A new tree would not reach its expected size unless it survived the first few dry summers. The district therefore added a watering schedule to each new planting plan. And for immediate relief at the hottest waiting areas, the council is testing temporary shelters. These can offer shade this year while the new trees grow.`,
      questions: [
        ['Complete the lecture notes. Write NO MORE THAN TWO WORDS. Walking routes were prioritised if they led to ___.', 'bus stops', 'L’équipe cherche à protéger les lieux où les piétons attendent.', null, 'prioritise streets leading to bus stops'],
        ['Complete the notes. Write a time. The most useful photographs were taken at ___.', '3 p.m.|3pm|3:00 pm|15:00|three in the afternoon', 'Les photos de midi ont un autre usage. Les ombres sont plus instructives à 15 heures.', null, 'the most useful images were taken at three in the afternoon'],
        ['Complete the notes. Write NO MORE THAN TWO WORDS. Surface temperature was recorded with an ___.', 'infrared camera', 'La caméra compare directement les températures de surface.', null, 'The team measured surface temperature with an infrared camera.'],
        ['Complete the notes. Write NO MORE THAN TWO WORDS. At pedestrian height, sensors were placed within ___.', 'white shields', 'Ces protections laissent passer l’air et évitent le chauffage direct par le soleil.', null, 'These sensors had to be placed inside white shields.'],
        ['Complete the notes. Write ONE WORD. Future comparisons should track pavement ___.', 'colour|color', 'Des chaussées exposées de façon comparable peuvent différer selon leur couleur.', null, 'keep track of pavement colour in future comparisons'],
        ['Complete the notes. Write ONE WORD. The revised model incorporated the height of nearby ___.', 'buildings', 'Les immeubles produisent aussi de l’ombre, notamment dans les rues étroites.', null, 'The updated model added the height of nearby buildings.'],
        ['Complete the notes. Write NO MORE THAN TWO WORDS. A source of shade absent from the model was a ___.', 'canvas awning|awning', 'Les observations ont montré l’ombre d’un auvent que la carte ignorait.', null, 'a canvas awning, which produced a patch of shade the model had missed completely'],
        ['Complete the notes. Write ONE WORD. Map colours indicated levels of ___.', 'confidence', 'La couleur reflète la qualité des observations, ce qui aide à cibler les vérifications.', null, 'different colours represented different levels of confidence'],
        ['Complete the notes. Write NO MORE THAN TWO WORDS. Each new planting plan included a ___.', 'watering schedule', 'L’arrosage permet aux jeunes arbres de survivre aux premiers étés secs.', null, 'the district therefore added a watering schedule to each new planting plan'],
        ['Complete the notes. Write NO MORE THAN TWO WORDS. At the hottest waiting areas, the council is testing ___.', 'temporary shelters', 'Ces abris donnent de l’ombre pendant la croissance des arbres.', null, 'the council is testing temporary shelters'],
      ],
    },
  ],
};

const depotLocations = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
const fieldHeadings = [
  'i · How a proxy distorted the picture',
  'ii · The long-term maintenance problem',
  'iii · A compromise between two recording methods',
  'iv · Which measurements deserve more weight?',
  'v · A trial that exposed a practical weakness',
  'vi · The difficulties of attracting regular participants',
  'vii · Measuring success by what others can check',
  'viii · Why physical conditions matter to the comparison',
];

const reading = {
  title: 'IELTS Reading',
  minutes: 60,
  summary: 'Trois passages et 40 questions en 60 minutes, avec saisie directe des réponses. Les textes et les exemples chiffrés de cet entraînement sont originaux.',
  source: source('reading', 'format Reading Academic'),
  strategies: [
    'Skimming. Parcourez la première et la dernière phrase de chaque paragraphe pour cartographier les idées avant de lire en détail.',
    'Scanning. Cherchez un nom, une date ou un chiffre pour localiser un passage utile. Lisez ensuite les phrases qui l’entourent.',
    'Repérez les mots-clés puis cherchez leur reformulation. Une idée peut réapparaître sous la forme d’un synonyme, d’un changement de voix ou d’une expression opposée.',
    'True / False juge les faits. Yes / No juge le point de vue de l’auteur. Choisissez Not Given lorsque le texte ne tranche pas la proposition entière.',
    'Consacrez environ 17 minutes au premier passage, 20 au deuxième et 23 au troisième. Essayez cette répartition, puis ajustez-la selon vos résultats.',
    'Pour une phrase ou un résumé à trous, relisez l’ensemble avec votre réponse. Vérifiez que les mots viennent du texte, que la grammaire fonctionne et que la limite est respectée.',
  ],
  sections: [
    {
      title: 'Passage 1 · A library that lends more than books',
      text: `A. In the town of Fenbrook, the idea of lending household equipment did not begin at a public meeting. It began when three residents independently asked the same neighbourhood group if anyone had a ladder. One of them wanted to paint a ceiling, another needed to reach a broken light, and the third had offered to help a neighbour clear leaves. A carpenter named Sara Nair noticed that each request was answered, but the exchanges took days to arrange. She proposed a shared store of equipment that people could collect without making private arrangements.

B. In 2018 the council agreed to let the group set up a lending depot on two shelves inside its public library. The council also supplied insurance and a place to keep records. Residents provided all of the original equipment. The first items included a drill, a set of long-handled garden tools and several kitchen appliances. Staff rejected two damaged ladders, which would have been expensive to make safe. A small group of volunteers tested each item before it could enter the collection. In its first six months the depot opened only on Saturday mornings. People could reserve equipment by telephone, just as they could reserve a book, although it was kept in a separate room.

C. Expansion seemed obvious when the depot recorded four hundred loans in its second year, but the numbers hid an imbalance. Two high-pressure cleaners were borrowed every week during spring, whereas three donated wallpaper removers sat on the shelves almost untouched. Although volunteers were tempted to accept every donation, they had to be selective. Keeping spare equipment in the building cost money because it occupied space that the main library needed. They began to publish a short list of wanted items, updated every six weeks. The list was based mainly on requests made by users, while safety and ease of repair determined whether a specific item was accepted.

D. The depot also adjusted its charging policy. At first, every loan required a deposit, which borrowers got back on return. The money made it easier to replace something if it was lost, but some families explained that they could not leave even a modest sum at the desk. The depot replaced the deposit with a small annual membership fee. To keep the scheme accessible, it allowed residents receiving income support to join without payment. Borrowers still had to bring an item back within seven days. If they needed more time, they could ask for an extension unless somebody else had already made a reservation.

E. A loan did not always go smoothly after the item left the building. Some users rang to ask how a tool should be used. Others had followed a video for a similar model and missed a basic safety check. The depot therefore placed a laminated instruction card in each case, written in everyday language and illustrated with diagrams. Each case carried a photograph of its contents. That helped users see whether a small attachment was still at home before they returned the equipment. If a part was missing, staff could note it without carrying the case back to the workshop for a full check.

F. Fenbrook tracks how often equipment is lent, but it has found estimates of environmental impact harder to interpret. When a family uses a borrowed floor polisher, for example, it might otherwise have bought one. Equally, it might have rented one from a shop or simply postponed the job. To avoid overstating savings, the library asks borrowers a short question when they return an item. Its annual report places prevented purchases in a separate column from occasions when borrowing simply saved a trip. Figures based on questionnaires still have limitations, even when the library describes clearly what it measured.

G. The next change concerns collection. Borrowers in neighbourhoods at the edge of Fenbrook have twice the journey time of those nearer the library. A second branch would require staff and secure storage, so the depot will instead test a weekly mobile van. The van will carry reserved items rather than a full collection. Anyone who wants to compare the sizes of different tools will still need to visit the library. The experiment will run through autumn, when the demand for garden equipment normally falls. The organisers will count how many borrowers use the van, whether items come back promptly and whether the new route reaches streets where few people currently borrow.`,
      questions: [
        ['True / False / Not Given. The proposal grew out of several residents asking to borrow the same kind of equipment.', 'True', 'Trois personnes demandaient chacune une échelle. Ces échanges ont inspiré le dépôt.', truth, 'three residents independently asked the same neighbourhood group if anyone had a ladder.'],
        ['True / False / Not Given. The council purchased the original equipment.', 'False', 'Le conseil a fourni assurance et espace. Les habitants ont donné les premiers objets.', truth, 'Residents provided all of the original equipment.'],
        ['True / False / Not Given. During its first six months the depot opened on six days each week.', 'False', 'Le dépôt n’ouvrait que les samedis matin au démarrage.', truth, 'In its first six months the depot opened only on Saturday mornings.'],
        ['True / False / Not Given. The depot’s four hundred second-year loans involved exactly two hundred different residents.', 'Not Given', 'Le chiffre concerne les emprunts. Le nombre d’usagers distincts n’est pas indiqué.', truth, 'the depot recorded four hundred loans in its second year'],
        ['True / False / Not Given. Users’ requests were the main input when deciding which items to seek.', 'True', 'La décision dépend principalement des demandes, puis de critères pratiques pour chaque objet.', truth, 'The list was based mainly on requests made by users'],
        ['Matching information. Which paragraph mentions a way to estimate how many purchases were avoided?', 'F', 'Le questionnaire distingue un achat évité d’un trajet économisé.', depotLocations, 'Its annual report places prevented purchases in a separate column'],
        ['Matching information. Which paragraph describes a visual check for missing accessories?', 'E', 'Une photo du contenu aide à repérer les petites pièces manquantes.', depotLocations, 'Each case carried a photograph of its contents.'],
        ['Matching information. Which paragraph introduces a service designed for more distant neighbourhoods?', 'G', 'Un véhicule doit rapprocher les objets réservés des habitants excentrés.', depotLocations, 'the depot will instead test a weekly mobile van.'],
        ['Sentence completion. Use ONE WORD from the passage. At the beginning, borrowers could reserve equipment by ___.', 'telephone', 'Le paragraphe B compare la réservation d’un outil à celle d’un livre.', null, 'People could reserve equipment by telephone'],
        ['Sentence completion. Use ONE WORD from the passage. The original charge refunded on return was a ___.', 'deposit', 'La caution rendue au retour précède les frais annuels d’adhésion.', null, 'every loan required a deposit, which borrowers got back on return.'],
        ['Sentence completion. Use TWO WORDS from the passage. Membership was free for users who received ___.', 'income support', 'Le paragraphe D précise la condition ouvrant droit à la gratuité.', null, 'it allowed residents receiving income support to join without payment.'],
        ['Sentence completion. Use ONE WORD from the passage. A borrower could ask for an extension unless someone else had made a ___.', 'reservation', 'Le délai peut être prolongé si personne n’a réservé l’objet.', null, 'they could ask for an extension unless somebody else had already made a reservation.'],
        ['Sentence completion. Use ONE WORD from the passage. The van trial is scheduled for ___.', 'autumn', 'L’essai a lieu lorsque les demandes d’outils de jardin diminuent.', null, 'The experiment will run through autumn'],
      ],
    },
    {
      title: 'Passage 2 · Counting river colour',
      text: `A. The first attempt to monitor the River Alwen relied on a surprisingly indirect measurement. A local conservation group asked walkers to report whether the water looked brown, believing that brown water would usually indicate a recent release of sediment. The idea appealed to volunteers because it required no equipment. Brown reports increased in autumn, and a group of students followed the pattern upstream. They found that many of the darkest sections received clear water from streams that drained leaf litter. Dissolved substances from the leaves coloured the water even when there was little solid material suspended in it. Along some stretches, clarity and colour were simply different properties. Using one as a substitute for the other led the team to send investigators to places where there was little to investigate.

B. The group could either train volunteers to use an inexpensive measuring device or continue collecting photographs. Its eventual decision kept both channels open. It asked trained volunteers to lower a marked tube and record the depth at which a black pattern disappeared from view. Residents who preferred a quicker task could upload pictures from marked spots. The tube offered a more direct estimate of clarity, but a photograph could capture nearby construction or flooding as well as the river itself. Volunteers used their preferred method, and a small group agreed to collect both kinds of record on the same day each month. This arrangement gave the group a way to examine the correspondence between the two sets without obliging every participant to buy a tube.

C. The group tested the plan first on a single stretch with three observation points. The photographs looked consistent on the project website, yet review of the original images revealed that people regularly stood a few steps away from the intended spot. One point was next to a bench that blocked the view whenever somebody sat on it. Moving closer to the river gave photographers a clear view, but it changed the angle so considerably that the settings could not be compared. The team moved the markers and added arrows showing where to stand. The issue could have been avoided with a larger introductory session. Finding it during a small trial meant fewer records had to be discarded.

D. The next challenge was to find out which records to trust when they conflicted. The team learned that a detailed record with a slightly unusual result might be more useful than a common observation with no location. Rather than discarding unusual values automatically, it rated each record by the quality of its supporting information. Observations with exact locations, timestamps and a consistent method could be examined later. A review group compared such an observation with rainfall records and any flagged events upstream. Poorly documented measurements were retained in an archive, but they did not help determine the main trend shown on the public dashboard. The distinction allowed the group to learn from surprises without giving every surprise the same influence.

E. An apparently technical problem soon raised a seasonal question. In winter the river often flowed faster, carrying visible material farther from its source. In summer, when the flow was weak, the same disturbance could remain concentrated in a short stretch. For that reason the team stopped comparing every observation with a single annual average. It began to compare measurements with other records taken under similar flow conditions. Light also mattered. To avoid strong reflections in photographs near the bridge, volunteers were asked to collect those images before noon. Their instructions elsewhere stayed the same, since other bridges faced different directions. It would have been tidier to impose one schedule on everyone, but that would have introduced further noise in the results.

F. The project now asks a more modest question about its achievement. Its main goal is to let residents see why an apparent change was investigated and, if necessary, check the basis for the decision. Each summary links to a short account of the search process and explains which observations were used. It also lists what would make the team change its conclusion, such as a further visit during similar weather. The group once used the number of entries on its website as its primary measure of success. More entries can still help, especially at locations people rarely visit. Yet there is greater value in evidence that a local group can examine, challenge and use to plan the next round of monitoring.`,
      questions: [
        ['Matching headings. Choose the best heading for paragraph A.', fieldHeadings[0], 'La couleur servait d’indicateur indirect du sédiment, mais les feuilles pouvaient aussi brunir l’eau.', fieldHeadings, 'Using one as a substitute for the other led the team to send investigators to places where there was little to investigate.'],
        ['Matching headings. Choose the best heading for paragraph B.', fieldHeadings[2], 'Le groupe conserve le tube et les photos. Certains volontaires utilisent les deux.', fieldHeadings, 'Its eventual decision kept both channels open.'],
        ['Matching headings. Choose the best heading for paragraph C.', fieldHeadings[4], 'Le petit essai révèle un problème de position et de comparabilité des photos.', fieldHeadings, 'Finding it during a small trial meant fewer records had to be discarded.'],
        ['Matching headings. Choose the best heading for paragraph D.', fieldHeadings[3], 'Le paragraphe explique comment le groupe pondère les observations contradictoires en fonction des métadonnées.', fieldHeadings, 'it rated each record by the quality of its supporting information.'],
        ['Matching headings. Choose the best heading for paragraph E.', fieldHeadings[7], 'Les saisons, le débit et la lumière modifient la valeur des comparaisons.', fieldHeadings, 'It began to compare measurements with other records taken under similar flow conditions.'],
        ['Matching headings. Choose the best heading for paragraph F.', fieldHeadings[6], 'La possibilité de vérifier et contester les observations devient le principal indicateur de réussite.', fieldHeadings, 'there is greater value in evidence that a local group can examine, challenge and use'],
        ['Multiple choice. What was one advantage of collecting photographs?', 'They could show relevant activity near the river', 'Une photo peut montrer des travaux ou une inondation à proximité.', ['They directly measured the amount of sediment', 'They made a consistent viewpoint unnecessary', 'They could show relevant activity near the river', 'They could display seasonal flow predictions'], 'a photograph could capture nearby construction or flooding as well as the river itself.'],
        ['Multiple choice. What caused a problem at one pilot observation point?', 'A bench could obstruct the view', 'S’approcher du bord résolvait le problème visuel mais modifiait l’angle.', ['A sign was too far from the path', 'A bench could obstruct the view', 'The river was too shallow for the tubes', 'The website displayed the wrong date'], 'One point was next to a bench that blocked the view whenever somebody sat on it.'],
        ['Multiple choice. What happened to measurements with weak supporting details?', 'They were archived but excluded from the main trend', 'Les observations restent accessibles dans une archive et ne déterminent pas la tendance publique.', ['They replaced unusual records', 'They were deleted immediately', 'They were used only in winter', 'They were archived but excluded from the main trend'], 'Poorly documented measurements were retained in an archive, but they did not help determine the main trend'],
        ['Summary completion. Use NO MORE THAN TWO WORDS from the passage. The reviewers checked detailed unusual records against upstream events and ___.', 'rainfall records', 'Ces données permettent de contextualiser l’observation locale.', null, 'A review group compared such an observation with rainfall records and any flagged events upstream.'],
        ['Summary completion. Use ONE WORD from the passage. In ___, faster flow could take material farther from its source.', 'winter', 'Le paragraphe E oppose le débit rapide en hiver au débit faible en été.', null, 'In winter the river often flowed faster, carrying visible material farther from its source.'],
        ['Summary completion. Use ONE WORD from the passage. Images near one bridge were requested before ___ to prevent strong reflections.', 'noon', 'L’horaire est spécifique au pont considéré.', null, 'volunteers were asked to collect those images before noon.'],
        ['Summary completion. Use NO MORE THAN TWO WORDS from the passage. Later visits in similar ___ might justify a change of conclusion.', 'weather', 'Un résultat comparable par météo similaire pourrait modifier l’interprétation.', null, 'such as a further visit during similar weather.'],
      ],
    },
    {
      title: 'Passage 3 · The case for visible uncertainty',
      text: `A. Public dashboards commonly convert a complicated measurement into a single, apparently precise number. A town might report that its typical commute lasts 24 minutes, for example. I would argue that a clearly explained range is often more honest and more useful for decisions than a single estimate. Take a parent deciding whether a change to the school bus route has reduced waiting time. If the new estimate is two minutes below the old one, the apparent improvement might matter, but it is difficult to interpret when the figure moves by three minutes from one week to the next. A range allows the reader to consider whether the change is large relative to ordinary variation. It also limits the temptation to read too much into small differences between neighbourhoods.

B. This is not a case for filling every screen with statistical detail. Under time pressure users may overlook an elaborate explanation even if the document is well written. A main value and a visible range usually give them enough context to ask the next sensible question. Where extra detail is appropriate, I favour progressive disclosure: a short explanation under the figure, with a link to the assumptions and data. It is sometimes argued that a single number is best for newcomers because it is easier to scan. I agree that a clean layout is valuable, but I reject the idea that the reader should have to know enough statistics to suspect hidden uncertainty before being shown it. The information needed to understand the main claim belongs beside that claim.

C. My concern is especially acute when a dashboard presents data from sensors. Imagine a group installing sound monitors near several busy roads to compare neighbourhood noise. A large difference might be informative, but a small one could be explained by the height of a monitor, the material of a nearby wall or the time since the device was last calibrated. To make a comparison defensible, the group could first standardise installation height. It could then compare the monitors against a reference instrument at the start and end of each deployment. These steps would reduce some uncertainty, and a brief methods note would tell readers which sources of uncertainty still remained. There is no need for a mathematically trained reader to find faults before the designers address them.

D. What matters just as much is how the display communicates missing data. Suppose a monitor fails on nights when the temperature is particularly low. We cannot assume the remaining nights represent the whole winter. Yet substituting a monthly average for every missing reading could imply continuous monitoring, particularly if the substituted values resemble real values. I prefer a display that distinguishes estimates from observations with a different line style. If there is too little evidence to support an estimate, the display can simply leave a gap. The gap is a piece of information about the measurement process. A label giving the dates and reason for the outage can be more informative than a smooth continuation.

E. A practical example comes from a housing association that wanted to compare the speed of repairs in two districts. The dashboard originally reported a mean completion time, and this encouraged a manager to move contractors to the district with the slower average. An internal review found that a handful of complex repairs accounted for most of the difference. The organisation added the median and a separate count of repairs that were open for more than a month. Staff could then see whether a rise was typical of most jobs or concentrated in the most difficult cases. The new view did not prescribe a decision, but it clarified what decision the evidence could support. This is the purpose I think uncertainty displays should serve.

F. Finally, a designer needs to make it possible for readers to reproduce a conclusion. The association now publishes a version number beside each monthly release. It also publishes a list of corrections with the reasons for them and keeps older releases in an archive. A reader referring to a chart from the previous month can check whether a difference reflects new results or a correction. None of these design choices guarantees that everyone will agree with the interpretation. Indeed, trust and agreement are distinct. An explanation can earn trust by showing how a decision was made, even when readers believe a different decision would have been better. In my view a good dashboard supports that kind of considered disagreement.`,
      questions: [
        ['Yes / No / Not Given. The writer considers a range more useful than a single number in many decisions.', 'Yes', 'L’auteur défend explicitement l’utilité d’un intervalle pour interpréter les résultats.', opinion, 'I would argue that a clearly explained range is often more honest and more useful for decisions than a single estimate.'],
        ['Yes / No / Not Given. The writer wants statistical detail to fill every dashboard screen.', 'No', 'L’auteur préconise un affichage simple suivi d’un lien vers les détails.', opinion, 'This is not a case for filling every screen with statistical detail.'],
        ['Yes / No / Not Given. The writer considers a university qualification essential for people managing a dashboard.', 'Not Given', 'Le texte parle des lecteurs formés ou non aux statistiques, sans exiger un diplôme du gestionnaire.', opinion, 'The information needed to understand the main claim belongs beside that claim.'],
        ['Yes / No / Not Given. The writer believes designers should act on measurement flaws without waiting for expert readers to identify them.', 'Yes', 'L’auteur confie aux concepteurs la responsabilité de traiter les défauts connus.', opinion, 'There is no need for a mathematically trained reader to find faults before the designers address them.'],
        ['Yes / No / Not Given. The writer thinks an average should replace all missing readings.', 'No', 'Un remplacement systématique peut donner l’illusion d’une mesure continue. L’auteur préfère indiquer la lacune.', opinion, 'If there is too little evidence to support an estimate, the display can simply leave a gap.'],
        ['Yes / No / Not Given. The writer believes that a dashboard can earn trust even when readers disagree with a decision.', 'Yes', 'Le dernier paragraphe distingue la confiance dans la démarche de l’accord sur la décision.', opinion, 'An explanation can earn trust by showing how a decision was made, even when readers believe a different decision would have been better.'],
        ['Multiple choice. Why does the writer compare a two-minute change with a three-minute weekly variation?', 'To show why an apparent change needs context', 'L’exemple montre qu’une amélioration apparente peut être petite en regard de la variabilité ordinaire.', ['To propose a fixed minimum improvement', 'To show why an apparent change needs context', 'To claim the bus change was unsuccessful', 'To explain how to calculate the mean'], 'A range allows the reader to consider whether the change is large relative to ordinary variation.'],
        ['Multiple choice. What does progressive disclosure mean here?', 'Starting with essentials and allowing the reader to open more detail', 'Un résumé accompagne le chiffre et un lien donne accès aux hypothèses et aux données.', ['Starting with essentials and allowing the reader to open more detail', 'Removing old releases in stages', 'Keeping assumptions available only to staff', 'Limiting each user to a single figure'], 'a short explanation under the figure, with a link to the assumptions and data.'],
        ['Multiple choice. Why might a monitor’s failure in cold weather matter?', 'The available readings may misrepresent the winter as a whole', 'Les nuits manquantes ont une caractéristique commune et le reste peut ne pas être représentatif.', ['Readers will see the measured values as colder', 'The monitor cannot be calibrated in daylight', 'The available readings may misrepresent the winter as a whole', 'The monthly average will exactly match the missing nights'], 'We cannot assume the remaining nights represent the whole winter.'],
        ['Multiple choice. What had driven most of the original repair-time difference?', 'A small group of unusually difficult repairs', 'Quelques interventions complexes faussaient la comparaison globale entre districts.', ['Different ways of counting closed repairs', 'Moving contractors between two districts', 'A faster response to every ordinary repair', 'A small group of unusually difficult repairs'], 'a handful of complex repairs accounted for most of the difference.'],
        ['Short answer. Use NO MORE THAN TWO WORDS from the passage. Which installation feature could the sound-monitoring team standardise?', 'installation height', 'Uniformiser la hauteur rend la comparaison entre capteurs plus défendable.', null, 'the group could first standardise installation height.'],
        ['Short answer. Use NO MORE THAN TWO WORDS from the passage. What visual feature could distinguish an estimate from an observation?', 'line style', 'L’auteur propose d’utiliser un style de trait différent pour l’estimation.', null, 'distinguishes estimates from observations with a different line style.'],
        ['Short answer. Use ONE WORD from the passage. Which statistic was added alongside an overdue-repairs count?', 'median', 'La médiane complétait le comptage des interventions ouvertes depuis plus d’un mois.', null, 'The organisation added the median and a separate count of repairs'],
        ['Short answer. Use NO MORE THAN TWO WORDS from the passage. What item of metadata is shown beside each monthly release?', 'version number', 'Ce numéro permet d’identifier la version consultée.', null, 'The association now publishes a version number beside each monthly release.'],
      ],
    },
  ],
};

const dataTable = (caption, headers, rows) => `<table><caption>${caption}</caption><thead><tr>${headers.map(header => `<th scope="col">${header}</th>`).join('')}</tr></thead><tbody>${rows.map(([label, ...values]) => `<tr><th scope="row">${label}</th>${values.map(value => `<td>${value}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

const barChart = (label, unit, values) => `<figure><figcaption>${label} (${unit})</figcaption><table><tbody>${values.map(([name, value]) => `<tr><th scope="row">${name}</th><td><meter min="0" max="100" value="${value}" aria-label="${name}: ${value} ${unit}">${value}</meter></td><td>${value}</td></tr>`).join('')}</tbody></table></figure>`;

const task1Instruction = 'Summarise the information by selecting and reporting the main features, and make comparisons where relevant.';
const task2Instruction = 'Give reasons for your answer and include any relevant examples from your own knowledge or experience.';

const writing = {
  title: 'IELTS Writing',
  minutes: 60,
  summary: 'Deux productions en 60 minutes. Prévoyez environ 20 minutes et au moins 150 mots pour la Task 1, puis environ 40 minutes et au moins 250 mots pour la Task 2. La Task 2 compte deux fois plus dans la note de Writing.',
  source: source('writing', 'format et critères Writing'),
  strategies: [
    'Task 1. Dans l’introduction, reformulez le sujet. Dans l’overview, résumez la ou les caractéristiques principales. Dans les deux paragraphes de détail, regroupez les données et choisissez des chiffres utiles à vos comparaisons.',
    'De 40 % à 50 %, la part augmente de 10 points de pourcentage. La hausse relative est de 25 %. Choisissez une formulation qui nomme l’unité exacte.',
    'Pour une tendance, utilisez rose from 40 to 50, reached a peak of 50 ou remained stable at 50. Employez le passé pour une période terminée, le présent pour un processus général et une forme adaptée pour une projection.',
    'Task 2. Présentez le problème et votre thèse. Commencez chaque paragraphe par une idée directrice, puis expliquez-la avec un mécanisme et un exemple. Revenez à votre position dans la conclusion.',
    'Relisez les accords, les articles et les mots répétés. Vérifiez que chaque partie de la consigne a une réponse explicite et étayée.',
  ],
  criteria: [
    'Task Achievement / Task Response. Task 1 couvre les principales caractéristiques avec des données exactes. Task 2 développe une position et répond à tous les aspects de la consigne.',
    'Coherence and Cohesion. Les idées suivent un ordre logique. Les paragraphes, les renvois et les connecteurs rendent la progression claire.',
    'Lexical Resource. Le vocabulaire est suffisamment varié, précis et adapté au sujet et au registre.',
    'Grammatical Range and Accuracy. Les structures simples et complexes sont variées et maîtrisées, avec une ponctuation claire.',
  ],
  tasks: [
    {
      title: 'Task 1 · Table · Digital skills courses',
      mock: true,
      minutes: 20,
      words: 150,
      prompt: `The table shows the percentage of adults completing four types of digital skills course at a city learning centre in 2019, 2021 and 2023. Each figure is a percentage of the adults enrolled in that course.\n\n${task1Instruction}`,
      visual: dataTable('Course completion rates (%)', ['Course', '2019', '2021', '2023'], [['Basic computing', 72, 75, 79], ['Spreadsheets', 58, 64, 73], ['Data visualisation', 41, 56, 69], ['Online safety', 67, 65, 66]]),
      model: `The table compares the proportion of enrolled adults who completed four digital skills courses at a city learning centre in three years between 2019 and 2023.

Overall, basic computing had the highest completion rate throughout the period, while data visualisation showed the largest improvement. Completion rates rose in three courses, whereas the figure for online safety remained broadly stable.

The percentage completing basic computing increased gradually, from 72% in 2019 to 75% in 2021 and 79% in 2023. The spreadsheets course also recorded a steady rise, although its increase was more pronounced. Its rate climbed from 58% to 73% over the period, an increase of 15 percentage points. As a result, the gap between these two courses narrowed from 14 to six points.

Data visualisation began with the lowest rate, at 41%, but reached 69% by 2023. By contrast, the figure for online safety fell slightly from 67% to 65% before recovering to 66%. Consequently, data visualisation overtook online safety in the final year.`,
      tips: 'Reformulez « completing » et « enrolled » avec précision. Dans l’overview, retenez le premier rang de Basic computing et la hausse de Data visualisation. Comparez les écarts en points de pourcentage. Les valeurs décrivent des taux de complétion par cours.',
      samples: [
        { title: 'Extrait B1 · premières comparaisons', text: 'Basic computing had the highest completion rate in all three years. The rate went up from 72% to 79%. Data visualisation started at 41% and reached 69%, so it increased much faster. Online safety changed very little.', explanation: 'Cet extrait identifie deux tendances et donne deux comparaisons. Pour une réponse complète, ajoutez une overview distincte, la série Spreadsheets et une comparaison entre les écarts.' },
        { title: 'Extrait B2 · comparaison intégrée', text: 'As a result, the gap between these two courses narrowed from 14 to six points.', explanation: 'Le sujet de la phrase est l’écart entre deux séries. Cette formulation compare les données au-delà d’une liste de chiffres.' },
      ],
    },
    {
      title: 'Task 2 · Opinion essay · AI and independent learning',
      mock: true,
      minutes: 40,
      words: 250,
      prompt: `Some people believe that university students should be allowed to use generative AI tools for any coursework. Others believe their use should be restricted. To what extent do you agree or disagree with allowing unrestricted use?\n\n${task2Instruction}`,
      model: `Generative AI tools are becoming common in university study, and some people argue that students should be free to use them for every assignment. I disagree with unrestricted use. Universities should allow AI where it supports learning, while reserving some tasks for independent work.

There are good reasons to permit these tools in certain situations. Students can use them to explore alternative explanations or to practise explaining a difficult idea. For example, a student learning statistics might ask for several simple examples of sampling bias and then compare those examples with the definition in a textbook. This kind of activity gives the student more opportunities to identify a misunderstanding. It can also make support available outside teaching hours, which matters to students who have jobs or caring responsibilities.

However, the purpose of some coursework is to show what a student can do alone. If someone submits a generated analysis without checking it, the lecturer cannot tell whether the student understands the evidence. The same student may then struggle to explain a decision in a laboratory or at work. Clear rules can address this problem. A lecturer could permit brainstorming with AI but require students to explain their final choices in a short interview. A separate timed exercise could test core skills without assistance. These rules would also make it easier to distinguish acceptable help from work that a student has effectively handed over to a tool.

In conclusion, universities should treat AI as a tool that can support practice and feedback. Restrictions are justified when coursework is intended to assess independent understanding, provided that students are told in advance what kind of help is allowed.`,
      tips: 'Affichez votre position sur unrestricted use dès l’introduction. Expliquez les conditions qui distinguent l’usage pédagogique d’une évaluation individuelle. Faites avancer chaque exemple vers votre thèse.',
      samples: [
        { title: 'Extrait B1 · position claire', text: 'I think students should use AI in some classes. It can explain a difficult idea in several ways. Students should still be able to explain their own answers when a teacher asks them.', explanation: 'Le point de vue est cohérent. Développez le mécanisme et donnez un exemple concret de cours ou d’évaluation.' },
        { title: 'Extrait B2 · conséquence et exemple', text: 'If someone submits a generated analysis without checking it, the lecturer cannot tell whether the student understands the evidence. The same student may then struggle to explain a decision in a laboratory or at work.', explanation: 'La condition et sa conséquence donnent un argument précis, ancré dans la capacité à expliquer une décision.' },
      ],
    },
    {
      title: 'Task 1 · Line graph · Travel to campus',
      minutes: 20,
      words: 150,
      prompt: `The line graph shows the percentage of students who usually travelled to a campus by bicycle or bus in 2018, 2020, 2022 and 2024.\n\n${task1Instruction}`,
      visual: `<figure><figcaption>Usual travel mode (% of students)</figcaption><svg role="img" aria-label="Bicycle: 12%, 18%, 25%, 31%. Bus: 44%, 40%, 36%, 36%. Years: 2018, 2020, 2022, 2024." viewBox="0 0 400 210" style="display:block;width:100%;max-width:520px;color:#526078"><path d="M45 25V160H370 M45 30H370 M45 95H370" stroke="currentColor" stroke-opacity=".45" fill="none"/><g fill="currentColor" font-size="12" font-family="sans-serif"><text x="8" y="35">50%</text><text x="8" y="99">25%</text><text x="18" y="164">0%</text><text x="38" y="178">2018</text><text x="140" y="178">2020</text><text x="242" y="178">2022</text><text x="344" y="178">2024</text><text x="35" y="200" fill="#967018">Bicycle —</text><text x="165" y="200" fill="#376ab8">Bus - - -</text></g><polyline points="50,129 153,113 256,95 359,79" fill="none" stroke="#967018" stroke-width="3"/><polyline points="50,46 153,56 256,66 359,66" fill="none" stroke="#376ab8" stroke-width="3" stroke-dasharray="5 3"/></svg>${dataTable('Data in the graph (%)', ['Mode', '2018', '2020', '2022', '2024'], [['Bicycle', 12, 18, 25, 31], ['Bus', 44, 40, 36, 36]])}</figure>`,
      model: `The line graph compares the shares of students who usually travelled to campus by bicycle and by bus in four selected years from 2018 to 2024.

Overall, cycling became markedly more common, while bus use declined before levelling off. The bus remained the more popular of the two modes, although the difference between them had become quite small by the end of the period.

In 2018, 12% of students usually travelled by bicycle. The figure rose to 18% in 2020 and then increased by another seven percentage points to reach 25% in 2022. A further rise took it to 31% in the final year. Thus, the proportion of cyclists more than doubled over the six years shown.

By comparison, the share of students travelling by bus started at 44%. It dropped by four percentage points in each of the next two periods, reaching 36% in 2022, after which it stayed unchanged. The gap between the two modes narrowed from 32 points at the start to only five points in 2024.`,
      tips: 'Décrivez le rapprochement entre les deux séries. Utilisez un verbe de stabilisation pour 2022–2024. Les données portent sur le mode de trajet habituel.',
    },
    {
      title: 'Task 1 · Bar chart · Library workshops',
      minutes: 20,
      words: 150,
      prompt: `The bar chart shows the number of people attending five public library workshops in September 2024.\n\n${task1Instruction}`,
      visual: barChart('Attendance by workshop', 'people', [['Online safety', 84], ['Photo editing', 72], ['Spreadsheets', 56], ['Podcasting', 39], ['Coding', 33]]),
      model: `The bar chart compares the numbers of people who attended five workshops offered by a public library in September 2024.

Overall, online safety and photo editing attracted the largest audiences, whereas podcasting and coding had fewer than 40 participants each. Attendance at the spreadsheets session was in the middle of the range. The most popular workshop drew more than twice as many people as the least popular one.

Online safety ranked first, with 84 attendees. Photo editing followed at 72, which was 12 fewer than the leading subject. Both workshops attracted substantially more people than spreadsheets, which was attended by 56 participants. The gap between photo editing and spreadsheets was 16 people.

At the lower end of the chart, 39 people attended podcasting and 33 chose coding. The difference between these two workshops was only six people, the smallest gap between neighbouring categories in the ranking. Together they attracted 72 participants, exactly the same number as the photo editing session alone.`,
      tips: 'Regroupez les ateliers les plus et les moins fréquentés. Comparez des effectifs et employez le passé pour septembre 2024.',
    },
    {
      title: 'Task 1 · Pie chart · A study budget',
      minutes: 20,
      words: 150,
      prompt: `The pie chart shows how a student learning centre allocated its annual budget in 2025.\n\n${task1Instruction}`,
      visual: `<figure><figcaption>Allocation of the 2025 budget</figcaption><div role="img" aria-label="Staff 46%, equipment 24%, online resources 15%, events 10%, other 5%" style="width:150px;height:150px;border-radius:50%;margin:12px auto;background:conic-gradient(#334d92 0 46%,#7b9fba 46% 70%,#eda45d 70% 85%,#7557a4 85% 95%,#ded5c4 95%)"></div>${dataTable('Legend · sectors in clockwise order', ['Category', 'Share'], [['Staff', '46%'], ['Equipment', '24%'], ['Online resources', '15%'], ['Events', '10%'], ['Other', '5%']])}</figure>`,
      model: `The pie chart shows the distribution of a student learning centre’s annual budget across five categories in 2025.

Overall, staff accounted for by far the largest share, followed by equipment. These two areas together represented more than two thirds of the budget. The remaining funds were divided between online resources, events and other spending, with the last of these making up the smallest share.

Staff received 46% of the budget, a figure just below half of total expenditure. The proportion assigned to equipment was 24%, which was slightly more than half the share allocated to staff. Taken together, these two categories accounted for 70% of the available funds.

Of the three smaller categories, online resources received the most, at 15%. This allocation was five percentage points above the figure for events, which represented one tenth of the budget. The remaining 5% was classified as other spending. The combined share for events and other spending therefore matched the allocation for online resources.`,
      tips: 'Vérifiez que les parts font 100 %. Faites ressortir la concentration dans les deux premiers postes et comparez les petites parts.',
    },
    {
      title: 'Task 1 · Map · A learning centre redesign',
      minutes: 20,
      words: 150,
      prompt: `The plans show the ground floor of a learning centre before and after a renovation. The entrance is at the south in both plans.\n\n${task1Instruction}`,
      visual: `${dataTable('Before · north at the top', ['West', 'East'], [['Storage', 'Quiet study room'], ['Reception', 'Printed resources'], ['South entrance', 'Accessible toilet']])}${dataTable('After · north at the top', ['West', 'East'], [['Group project room', 'Quiet study room'], ['Reception', 'Computer suite'], ['South entrance', 'Accessible toilet']])}`,
      model: `The plans illustrate the layout of the ground floor of a learning centre before and after it was renovated. Both plans show the same orientation, with the entrance at the southern edge of the building.

Overall, the main changes were the addition of space for group projects and the creation of a computer suite. The locations of the entrance, reception, quiet study room and accessible toilet were retained, so the basic arrangement of the floor remained recognisable.

On the western side, visitors continued to enter in the south and pass reception as they went north. The room beyond reception previously served as a storage area. Following the renovation, this room was converted into a space where learners could work on group projects.

On the eastern side, the quiet study room remained at the northern end of the floor and the accessible toilet stayed in the south. The central room between them previously housed printed resources, but after the renovation it contained a computer suite.`,
      tips: 'Décrivez les changements et les éléments conservés. Situez chaque zone par rapport à l’entrée ou aux points cardinaux. La voix passive aide à décrire les transformations.',
    },
    {
      title: 'Task 1 · Process diagram · Publishing sensor data',
      minutes: 20,
      words: 150,
      prompt: `The process diagram shows how a research team prepares temperature readings for public release.\n\n${task1Instruction}`,
      visual: `<figure><figcaption>From temperature sensors to an open file</figcaption><ol style="display:grid;gap:0;max-width:440px;margin:12px auto;padding:0;list-style:none" aria-label="Six linked processing stages">${[
        'Sensors log readings every 15 minutes.',
        'Gateway sends daily batches to a server.',
        'Automated checks flag missing and unrealistic values.',
        'Researcher reviews flags and records decisions.',
        'Approved readings become hourly averages.',
        'Open file and methods note published together.',
      ].map((stage, index) => `<li style="text-align:center">${index ? '<div aria-hidden="true">↓</div>' : ''}<div style="border:1px solid currentColor;border-radius:6px;padding:7px">${stage}</div></li>`).join('')}</ol></figure>`,
      model: `The diagram outlines how temperature readings are collected, checked and made available to the public by a research team.

Overall, the process begins with frequent measurements from sensors and ends with the publication of an open file containing hourly averages. The main stage in between is a quality check, which combines automatic detection with human review. A note about the method is released with the data.

First, the sensors register a temperature reading every 15 minutes. The readings are gathered by a gateway, which sends them to a server in daily batches. On arrival, the data are checked automatically for gaps and for values that are unlikely to be realistic. Any problems identified at this stage are marked for further examination.

A researcher then reviews the flagged entries and records the decisions made about them. After this review, the approved measurements are combined into averages for each hour. The resulting figures are finally published in an open file, together with an explanation of the methods used.`,
      tips: 'Présentez le point de départ, le résultat final et le contrôle intermédiaire. Respectez l’ordre des étapes. Le présent simple, souvent au passif, convient à cette procédure récurrente.',
    },
    {
      title: 'Task 1 · Mixed charts · Help-desk demand and performance',
      minutes: 20,
      words: 150,
      prompt: `The bar chart shows how many requests a college help desk received in each quarter of 2024. The table gives the median time to reply and the percentage resolved within one day.\n\n${task1Instruction}`,
      visual: `${barChart('Requests received', 'requests', [['Q1', 60], ['Q2', 75], ['Q3', 50], ['Q4', 90]])}${dataTable('Service measures', ['Quarter', 'Median reply (hours)', 'Resolved within one day'], [['Q1', 5, '68%'], ['Q2', 6, '64%'], ['Q3', 4, '76%'], ['Q4', 5, '71%']])}`,
      model: `The bar chart shows quarterly demand at a college help desk in 2024, while the table presents two service indicators for the same periods: the median reply time and the share of cases resolved within a day.

Overall, requests fluctuated and reached a peak in the last quarter. Service performance was strongest in the third quarter, when demand was lowest. The busiest period nevertheless had better service figures than the second quarter.

The desk received 60 requests in the first quarter and 75 in the second. The figure then dropped to 50 in the third quarter, before rising to a yearly high of 90 in the final three months. The difference between the lowest and highest quarters was 40 requests.

Median reply times ranged from four hours in the third quarter to six hours in the second. The same periods also had the highest and lowest shares of requests resolved within one day, at 76% and 64% respectively. In the fourth quarter, the median reply time was five hours and 71% of cases were resolved within a day.`,
      tips: 'Nommez les deux visuels dans l’introduction. Comparez des effectifs, des durées et des pourcentages en conservant chaque unité. Évitez de déduire une causalité du rapprochement des chiffres.',
    },
    {
      title: 'Task 2 · Discussion essay · Specialist or general education?',
      minutes: 40,
      words: 250,
      prompt: `Some people think students should specialise in one subject early in their university studies. Others favour a broad education before specialisation. Discuss both views and give your own opinion.\n\n${task2Instruction}`,
      model: `University students can either concentrate on a chosen discipline from the beginning or explore several fields before deciding where to specialise. Both routes have advantages. In my view, a broad first year followed by substantial time in one subject gives most students the strongest foundation.

Early specialisation allows learners to build technical knowledge in a logical sequence. Someone studying computer science, for instance, may need to learn basic programming before taking courses on large software systems. An early start creates time for more advanced projects and may prepare students for placements that expect specific skills. This route particularly suits people who have already explored their subject through school, work or independent study and know what kind of work interests them.

A broad first year, however, gives students a chance to discover fields that they may never have encountered. An aspiring programmer might take a psychology class and realise that designing a clear interface involves understanding attention and memory. Exposure to other subjects also makes it easier to collaborate with people trained in different ways. The disadvantage is that a university with too many general requirements can leave little room for depth. A simple safeguard is to reserve most of the later years for the main discipline and use the first year for a small, purposeful selection of subjects.

On balance, universities should allow exploration before requiring a firm choice, especially for students entering directly from school. Programmes with strict professional requirements can still offer earlier specialisation, provided that students have a chance to understand what that choice involves.`,
      tips: 'Développez les deux positions avec un argument propre à chacune. Indiquez votre position personnelle dans l’introduction et revenez-y dans la conclusion.',
    },
    {
      title: 'Task 2 · Advantages and disadvantages · Remote collaboration',
      minutes: 40,
      words: 250,
      prompt: `More university group projects are being carried out entirely online. What are the advantages and disadvantages of this development?\n\n${task2Instruction}`,
      model: `University group projects increasingly take place online, with participants using shared documents and video calls. This arrangement makes certain kinds of collaboration easier and more accessible. It also introduces difficulties when the group needs to communicate quickly or make individual contributions visible.

One advantage is flexibility. Students who commute long distances or work outside their studies can contribute without travelling to campus for every meeting. Shared documents also let people work at different times while retaining a record of changes. For instance, one student might analyse survey responses in the morning and another can draft the findings that evening. Online collaboration can also make it possible for classes at different universities to work together. Such projects can expose students to methods and perspectives that would be difficult to encounter locally.

The main disadvantage is that written exchanges can hide uncertainty. A brief message accepting a proposal may give the impression that everyone understands the plan. In reality, some students may have interpreted it differently, leading to work that must be done again. Unequal access to quiet rooms, stable internet or suitable equipment can also affect who is able to join discussions. Furthermore, project leaders may find it harder to notice that someone is struggling if the group meets only briefly online. Clear roles and short regular conversations can help, but they require planning by both tutors and students.

In conclusion, fully online projects provide flexibility and make wider participation possible. Their disadvantages concern communication and access. Universities can reduce these problems by providing reliable facilities and requiring a simple shared plan that states who will do each task and when progress will be reviewed.`,
      tips: 'Structurez un paragraphe sur les avantages et un sur les inconvénients. Pour chaque point, expliquez une conséquence dans le contexte des projets universitaires.',
    },
    {
      title: 'Task 2 · Problems and solutions · Electronic waste',
      minutes: 40,
      words: 250,
      prompt: `Many people replace electronic devices even when some parts could still be used. What problems does this create, and what measures could reduce them?\n\n${task2Instruction}`,
      model: `Electronic devices are often replaced as soon as a single component wears out or a newer model becomes available. This practice wastes usable materials and places pressure on local waste services. Making repair and proper collection easier could address both problems.

Discarding a device usually means discarding many parts that still work. A laptop with a failing battery, for example, may contain a usable screen, keyboard and memory. Replacing the entire machine requires new materials and energy, even though changing one component might restore its usefulness. Disposal creates a separate difficulty. Local collection services need to sort batteries and other electronic parts correctly, yet people sometimes put old devices in ordinary bins because they do not know where to take them. This increases the burden on a system designed to deal with household waste.

Manufacturers could make common repairs more accessible by offering spare parts, publishing straightforward repair instructions and designing devices that can be opened without damage. These changes would help independent repair businesses offer predictable prices. Universities and workplaces could also set up a repair and collection service near places people already visit. A service like this could assess whether each item should be repaired, reused for parts or sent to a specialist facility. Providing a receipt that confirms safe handling of a device would make the route more attractive to people worried about their personal files.

In conclusion, unnecessary replacement wastes working components and complicates disposal. Better product design can increase the number of devices that remain useful, while convenient collection can ensure that those beyond repair enter an appropriate waste stream.`,
      tips: 'Reliez deux problèmes à deux mesures concrètes. Indiquez qui peut agir et comment la mesure réduit le problème décrit.',
    },
    {
      title: 'Task 2 · Two-part questions · Open city data',
      minutes: 40,
      words: 250,
      prompt: `Cities increasingly publish transport and service data online. Why is this happening? How can cities make these data useful to people without technical training?\n\n${task2Instruction}`,
      model: `Cities are publishing more information about transport and public services. This reflects both the falling cost of sharing digital records and a growing demand for transparent local government. To reach a wide audience, councils should explain what the data mean and give residents tools for answering everyday questions.

Publishing data is easier than it was when records were kept on paper or spread across several offices. Once a council already collects digital information to manage its services, making appropriate parts available to the public requires relatively little extra work. There is also a public reason to share it. Residents who want to know why a bus route changed can use past passenger counts or timetables to examine the decision. Local researchers and community groups may combine such information with their own observations, which can reveal needs that a city department did not initially identify.

For residents without technical training, a clear starting page is more useful than a large catalogue. A council could offer an interactive map where someone enters a neighbourhood name and sees changes in nearby bus services. Each graph should state its unit, date range and source in everyday language. A short example could show how to compare two periods and explain why figures must be read with care when a route has changed. Councils should also test these pages with people who have never used a spreadsheet, since their questions will reveal barriers experienced designers may overlook.

In conclusion, practical improvements in data collection and a demand for accountability have encouraged cities to release more records. Clear explanations and tools built around genuine local questions can make those records useful to more residents.`,
      tips: 'Répondez aux deux questions dès votre plan. Consacrez un paragraphe aux causes et un à l’utilité pour les lecteurs novices.',
    },
  ],
};

const speaking = {
  title: 'IELTS Speaking',
  minutes: 12,
  summary: 'Trois parties sur 11 à 14 minutes. La simulation utilise trois créneaux de quatre minutes. En Part 2, prenez une minute pour préparer des notes, parlez jusqu’à deux minutes, puis répondez aux questions de suivi.',
  source: source('speaking', 'format et critères Speaking'),
  strategies: [
    'Part 1. Donnez une réponse directe puis une raison ou un exemple personnel. Préférez des phrases naturelles à une réponse mémorisée.',
    'Part 2. Utilisez la minute de préparation pour écrire quatre mots-clés. Situez l’expérience, décrivez une difficulté et montrez ce que vous en avez tiré.',
    'Part 3. Passez de votre exemple à un enjeu général. Développez une raison, donnez un exemple et nuancez votre point de vue.',
    'À la réécoute, repérez les groupes de mots, le rythme et les pauses. Une transcription aide à repérer les répétitions et les hésitations audibles. Évaluez l’intelligibilité à l’écoute ou avec un enseignant.',
  ],
  criteria: [
    'Fluency and Coherence. Maintenir un débit compréhensible et construire des réponses qui avancent logiquement.',
    'Lexical Resource. Employer des mots précis, varier les formulations et paraphraser en cas de mot manquant.',
    'Grammatical Range and Accuracy. Employer plusieurs structures avec des temps, des accords et un ordre des mots maîtrisés.',
    'Pronunciation. Être intelligible, notamment grâce à l’accentuation, au rythme, à l’intonation et aux groupes de mots.',
  ],
  tasks: [
    {
      title: 'Part 1 · Personal interview · Studies and routines',
      mock: true,
      minutes: 4,
      words: 0,
      prompt: `Let's talk about your studies and everyday routines. Answer the questions one by one.

Do you work or are you a student?
What do you enjoy most about what you do?
Is there a skill you would like to improve this year?
Where do you usually go when you need to concentrate?
How often do you change your study routine?
What do you usually do when you finish a difficult task?`,
      model: `I'm a student, and I'm taking a course in data science this year. My favourite part is looking for patterns in a dataset and then trying to explain what they mean to someone else.

I'd like to get better at presenting in English. I can explain an idea quite well when I write it down, but I often speak too quickly when I'm nervous.

I usually study in a small library near my home. It opens early, and I find it easier to concentrate there than at my kitchen table. I change my routine when I discover a problem with it. For example, I recently started doing the hardest task before I check my messages.

After a difficult task, I take a short walk if I can. It gives me a chance to switch off before I start something new.`,
      tips: 'Vocabulaire à réemployer selon vos idées. A study routine, to get better at, to concentrate on, to switch off. Après chaque question, commencez par une réponse brève, puis ajoutez un détail personnel.',
    },
    {
      title: 'Part 2 · Cue card · A skill you learned outside a class',
      mock: true,
      minutes: 4,
      words: 0,
      preparationMinutes: 1,
      responseMinutes: 2,
      prompt: `Describe a useful skill that you learned outside a formal class.

You should say:
• what the skill was
• why you decided to learn it
• how you practised it
• and explain how the skill has helped you since then.

You have one minute to prepare and up to two minutes to speak.

Follow-up questions: Do you still practise this skill? Have you encouraged anyone else to try it?`,
      model: `A skill I learned outside class was making a chart that someone else could understand at a glance. I first tried to do this for a neighbourhood group. We had counted bicycles on two streets, and I volunteered to present the results at a meeting. I knew how to make a graph in a spreadsheet, but the first version looked far too complicated. It had five colours and labels with abbreviations that nobody else knew.

I found a few examples of clear charts online and wrote down what made them easy to read. Then I simplified mine. I kept two colours, enlarged the labels and changed the title so it told people what they were looking at. I asked a friend to read the chart without any explanation. She immediately pointed out that one label was unclear, so I changed it and asked a second person to try it. That small test probably taught me more than the tutorial I had watched the day before.

Since then, I've used the same method in other projects. I try to decide what someone should understand first, then I show an early version to another person. I still spend time checking the numbers, of course, but now I check whether somebody can make sense of them as well.`,
      tips: 'Plan possible en quatre notes. A neighbourhood project, five colours, a friend’s feedback, a habit today. Faites varier le passé pour le récit et le present perfect pour le résultat encore pertinent.',
    },
    {
      title: 'Part 3 · Discussion · Learning beyond the classroom',
      mock: true,
      minutes: 4,
      words: 0,
      prompt: `Let's consider learning outside formal education.

Why do people choose to learn some skills on their own?
In which situations is a qualified teacher especially valuable?
How has the internet changed the way people learn practical skills?
Should employers give workers time to learn skills unrelated to their current jobs?
Might access to informal learning become more equal in the future? Why or why not?`,
      model: `People sometimes choose to learn independently because they can start with an immediate problem. Someone who wants to repair a loose cupboard door can look for one demonstration and try it that afternoon. A qualification might matter later, but it is rarely the reason for taking that first step.

A teacher is particularly valuable when a learner cannot yet recognise their own mistakes. For example, a beginner may think that a graph is clear because its colours look attractive. Someone with experience can notice that the scale makes the differences seem larger than they really are. A good teacher will also explain why the error matters, so the learner can spot it next time.

The internet has made demonstrations easy to find and repeat. The quality varies, though. People benefit from comparing explanations and looking for sources that show the whole process. As for employers, I think some time for broader learning makes sense. A new skill may turn out to be relevant later, and it can give staff something useful to share with colleagues. Equal access will still depend on time, equipment and support. A free course is helpful only if someone has a realistic chance to use it.`,
      tips: 'Développez une cause, un exemple et une nuance avant de passer à la question suivante. Expressions utiles. To recognise one’s mistakes, to work at one’s own pace, to depend on, in the long run.',
    },
  ],
};

export const ielts = { listening, reading, writing, speaking };
