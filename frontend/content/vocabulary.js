const partOfSpeech = {
  n: 'nom',
  v: 'verbe',
  a: 'adjectif',
  d: 'adverbe',
  e: 'expression',
  p: 'phrasal verb',
};

// Each line contains a headword, a French translation, a word-class code and an English gloss.
const groups = [
  ['Unité 1 · Temps, routine, météo et loisirs', 'B1', `
weekday|jour de semaine|n|a day from Monday to Friday
early in the morning|tôt le matin|e|during the first hours of the morning
midday|midi|n|the middle of the day
midnight|minuit|n|twelve o'clock at night
dawn|aube|n|the time when daylight first appears
dusk|crépuscule|n|the time when daylight fades
fortnight|quinzaine|n|a period of two weeks
day off|jour de congé|n|a day when you are not working
spare time|temps libre|n|time available for things you enjoy
in advance|à l'avance|e|before the time when an event happens
on time|à l'heure|e|at the expected time
in time|à temps|e|early enough for something to happen
at the last minute|au dernier moment|e|just before it is too late
from time to time|de temps à autre|e|occasionally
sooner or later|tôt ou tard|e|eventually
in the meantime|entre-temps|e|until another event happens
take turns|faire à tour de rôle|e|do something one person after another
keep track of|suivre l'évolution de|e|continue to know what is happening
set an alarm|mettre un réveil|e|choose the time when an alarm should ring
oversleep|dormir trop longtemps|v|sleep past the time you intended to wake up
have a lie-in|faire la grasse matinée|e|stay in bed later than usual
get dressed|s'habiller|e|put your clothes on
brush your teeth|se brosser les dents|e|clean your teeth with a toothbrush
do the laundry|faire la lessive|e|wash clothes and other fabric items
wash the dishes|faire la vaisselle|e|clean used plates and other dishes
run errands|faire des courses ou des démarches|e|make short trips to complete everyday tasks
lay the table|mettre la table|e|put cutlery and plates on a table before a meal
take a break|faire une pause|e|stop an activity temporarily
stay up late|se coucher tard|e|remain awake until late at night
make plans|faire des projets|e|decide what you are going to do
catch up with friends|prendre des nouvelles de ses amis|e|talk to friends you have not seen for a while
go for a walk|aller se promener|e|walk for pleasure or exercise
play board games|jouer à des jeux de société|e|play games involving pieces or cards on a table
take up a hobby|se mettre à un loisir|e|begin an activity you do for pleasure
join a club|s'inscrire dans un club|e|become a member of a club
work out|faire de l'exercice|p|do physical exercise
wind down|se détendre progressivement|p|relax after a period of activity
weather forecast|prévisions météo|n|a prediction of future weather
drizzle|bruine|n|very light rain in fine drops
downpour|averse torrentielle|n|a short period of very heavy rain
heatwave|canicule|n|a period of unusually hot weather
frost|gelée|n|a thin layer of ice found on cold surfaces
breeze|brise|n|a gentle wind
thunderstorm|orage|n|a storm with thunder and usually lightning
overcast|couvert|a|with clouds covering most or all of the sky
humid|humide|a|containing a lot of moisture in the air
slippery|glissant|a|difficult to stand or move on without sliding
bright spells|éclaircies|n|short periods of sunshine between cloudy periods
get soaked|être trempé|e|become completely wet
clear up|se dégager|p|become sunnier after clouds or rain
`],
  ['Unité 2 · Maison, rue et itinéraires', 'B1', `
front door|porte d'entrée|n|the main door of a home
hallway|couloir d'entrée|n|the passage inside the entrance to a building
landing|palier|n|the flat area at the top of a flight of stairs
attic|grenier|n|a space or room immediately under the roof
basement|sous-sol|n|a floor below ground level
backyard|cour arrière|n|an outdoor area behind a home
fence|clôture|n|a structure separating two outdoor areas
driveway|allée carrossable|n|a private road from a street to a building
doorbell|sonnette|n|a button that makes a sound when visitors arrive
windowsill|rebord de fenêtre|n|a shelf-shaped surface along the bottom of a window
curtain|rideau|n|a piece of fabric that covers a window
wardrobe|armoire à vêtements|n|a large cupboard for clothes
chest of drawers|commode|n|a piece of furniture with several drawers
bookshelf|étagère à livres|n|a shelf used for books
doormat|paillasson|n|a mat for wiping shoes near a door
electric socket|prise électrique|n|a fitting that supplies power to a plug
tap|robinet|n|a device that controls the flow of water
leak|fuite|n|a place where liquid escapes or an instance of this happening
household chore|tâche ménagère|n|a regular task that keeps a home clean or organised
pavement|trottoir|n|a paved area for people walking alongside a road
kerb|bordure du trottoir|n|the raised edge between a pavement and a road
pedestrian crossing|passage piéton|n|a marked place to walk across a road
traffic lights|feux de circulation|n|coloured lights that control road traffic
roundabout|rond-point|n|a circular junction that vehicles go around
crossroads|carrefour|n|a place where two roads cross
alley|ruelle|n|a narrow passage between buildings
dead end|impasse|n|a street with no exit at one end
bus shelter|abribus|n|a covered place to wait for a bus
streetlamp|lampadaire de rue|n|a lamp that lights a street
street market|marché de rue|n|a place where people sell goods at outdoor stalls
public square|place publique|n|an open, usually paved area shared by the public
turn left|tourner à gauche|e|change direction towards your left
go straight ahead|continuer tout droit|e|keep moving in the same direction
take the second right|prendre la deuxième rue à droite|e|turn at the second street on your right
go past|dépasser, passer devant|e|continue beyond a landmark
cross the road|traverser la rue|e|walk from one side of the road to the other
at the corner|au coin de la rue|e|at the point where two streets meet
opposite the entrance|en face de l'entrée|e|on the other side, facing the entrance
at the end of the street|au bout de la rue|e|where a street finishes
within walking distance|accessible à pied|e|close enough to reach on foot
on the ground floor|au rez-de-chaussée|e|on the level you enter from the street
on the left-hand side|sur le côté gauche|e|on the left relative to your direction
on the way|en chemin|e|during a journey
on foot|à pied|e|by walking
on the bus|dans le bus|e|traveling as a passenger in a bus
on purpose|exprès|e|intentionally
on display|exposé|e|placed where people can look at it
on duty|de service|e|currently carrying out official work
on holiday|en vacances|e|taking time away from work or school
on second thought|à la réflexion|e|after reconsidering something
`],
  ['Unité 3 · Mouvement et émotions', 'B1', `
climb|grimper|v|move upwards using your hands, feet or both
descend|descendre|v|move downwards
rise|s'élever, augmenter|v|move upwards or become higher
fall|tomber, baisser|v|move downwards or become lower
step over|enjamber|p|cross an obstacle by lifting each foot over it
hop|sautiller sur un pied|v|make a short jump, often on one foot
leap|bondir|v|make a long or high jump
crawl|ramper|v|move along close to the ground
stumble|trébucher|v|almost fall because your foot catches on something
slip|glisser|v|slide accidentally and lose your balance
kneel|s'agenouiller|v|move so that one or both knees touch the ground
lean forward|se pencher en avant|e|move the upper part of your body forward
stretch|s'étirer|v|extend your body or part of it
swing|se balancer|v|move backwards and forwards from a fixed point
slide|glisser le long d'une surface|v|move smoothly across a surface
drift|dériver|v|move slowly without a clear direction or control
wander|errer, se promener sans but|v|move around without a fixed route
stroll|flâner|v|walk slowly in a relaxed way
rush|se précipiter|v|move or do something very quickly
chase|poursuivre|v|run after someone or something
overtake|dépasser|v|move past a person or vehicle traveling ahead of you
back away|reculer avec prudence|p|move backwards away from something
twist|tordre|v|turn part of something around
drag|traîner|v|pull something that touches the ground
lift|soulever|v|move something to a higher position
drop|laisser tomber|v|let something fall
turn upside down|retourner sens dessus dessous|e|move something so its usual top is at the bottom
pick up speed|prendre de la vitesse|e|start moving faster
lose your balance|perdre l'équilibre|e|become unable to stay steady
walk uphill|marcher en montée|e|walk up a slope
go downhill|descendre une pente|e|move down a slope
with relief|avec soulagement|e|in a way that shows worry has ended
relieved|soulagé|a|pleased because something difficult has ended
embarrassed|gêné|a|feeling uncomfortable because of something you did
disappointed|déçu|a|unhappy because something was worse than you hoped
thrilled|ravi, enchanté|a|extremely pleased or excited
annoyed|agacé|a|slightly angry because of an inconvenience
uneasy|mal à l'aise|a|slightly worried or uncomfortable
overwhelmed|dépassé par les événements|a|feeling unable to deal with everything at once
frustrated|frustré|a|upset because you cannot do what you want to do
homesick|qui a le mal du pays|a|sad because you are away from home
grateful|reconnaissant|a|feeling thankful for something
fed up|qui en a assez|a|tired of a situation that continues
at ease|à l'aise|e|relaxed and comfortable
burst into tears|fondre en larmes|e|suddenly begin to cry
cheer up|retrouver le moral, remonter le moral|p|become happier or make someone happier
lose your temper|s'emporter|e|suddenly become angry
calm down|se calmer|p|become less upset or excited
make a fuss|faire toute une histoire|e|show more worry or excitement than necessary
change your mind|changer d'avis|e|decide or think differently from before
`],
  ['Unité 4 · Étapes de vie, changements et Internet', 'B1', `
adolescence|adolescence|n|the period of life between childhood and adulthood
adulthood|âge adulte|n|the part of life after childhood
early childhood|petite enfance|n|the first years of a child's life
middle age|âge mûr|n|the stage of adult life between youth and old age
retirement|retraite|n|the period after someone stops working permanently
milestone|étape importante|n|an important event in someone's progress
turning point|tournant|n|a moment when an important change starts
challenge|défi|n|a difficult task that tests your ability
setback|revers, contretemps|n|a problem that delays progress
opportunity|occasion, opportunité|n|a situation that makes something possible
leave home|quitter le domicile familial|e|move out of the home where you grew up
settle down|se stabiliser, s'installer|p|start to live a quieter or more settled life
raise a family|élever une famille|e|care for children as they grow up
change careers|changer de métier|e|start to work in a different profession
move abroad|partir vivre à l'étranger|e|go to live in another country
start from scratch|repartir de zéro|e|begin without using work already done
overcome an obstacle|surmonter un obstacle|e|succeed despite a problem in your way
adapt to change|s'adapter au changement|e|adjust how you act when things become different
make progress|faire des progrès|e|move closer to a goal
take a risk|prendre un risque|e|do something that may have an unfavourable result
get engaged|se fiancer|e|agree to get married
get married|se marier|e|become legally married
get divorced|divorcer|e|legally end a marriage
get better|aller mieux, s'améliorer|e|recover or improve
get stuck|se retrouver coincé|e|be unable to move or continue
get lost|se perdre|e|be unable to find the way
get ready|se préparer|e|prepare yourself
get a job|trouver un emploi|e|find and obtain paid work
get the hang of|prendre le coup de main|e|learn how to do something through practice
get in touch|prendre contact|e|contact someone
get over|se remettre de|p|recover from an illness or a difficult experience
get used to|s'habituer à|e|become familiar with something new
get rid of|se débarrasser de|e|remove something unwanted
get together|se retrouver|p|meet as a group
get by|se débrouiller|p|manage with limited money or knowledge
sign up|s'inscrire|p|register for a service or activity
log in|se connecter à un compte|p|enter a system using your account details
log out|se déconnecter d'un compte|p|leave your account or end a session
username|nom d'utilisateur|n|a name used to identify a person in an online account
password reset|réinitialisation du mot de passe|n|the process of choosing a new password
attachment|pièce jointe|n|a file sent along with a message
upload|téléverser, mettre en ligne|v|send a file from a device to another system
download|télécharger|v|copy a file from another system to your device
bookmark|favori, marque-page|n|a saved link to a page you want to find again
privacy settings|paramètres de confidentialité|n|options that control who can see your information
pop-up window|fenêtre surgissante|n|a small window that opens over another window
internet connection|connexion Internet|n|a link that allows a device to reach the internet
online account|compte en ligne|n|a personal account on a website or service
web browser|navigateur web|n|software for opening and using websites
forward a message|transférer un message|e|send a received message on to another person
`],
  ['Unité 5 · Objets, achats, argent et minimalisme', 'B1', `
belongings|affaires personnelles|n|the things a person owns
keepsake|objet souvenir|n|an object kept because it reminds you of a person or event
clutter|encombrement, objets en désordre|n|too many objects in an untidy space
declutter|désencombrer|v|remove unnecessary things from a space
household item|article ménager|n|an object used in a home
gadget|gadget, petit appareil|n|a small device designed to do a particular task
charger|chargeur|n|a device that replenishes a battery
spare part|pièce de rechange|n|a piece used to replace a broken part of a machine
storage box|boîte de rangement|n|a box for keeping things organised
reusable bag|sac réutilisable|n|a bag designed to be used many times
fragile|fragile|a|easy to break or damage
durable|durable, résistant|a|likely to remain in good condition for a long time
second-hand|d'occasion|a|previously owned or used by somebody else
unwanted|dont on ne veut plus|a|no longer desired or needed
minimalism|minimalisme|n|a way of life that reduces unnecessary possessions
donate|faire don de|v|give something to help a person or organisation
lend|prêter|v|allow someone to use something temporarily
borrow|emprunter|v|take and use something temporarily with permission
afford|avoir les moyens de|v|have enough money to pay for something
receipt|ticket de caisse, reçu|n|a document showing that a payment was made
refund|remboursement|n|money returned after a payment or purchase
discount|réduction|n|a reduction in the usual price
bargain|bonne affaire|n|something bought for less than its usual value
price tag|étiquette de prix|n|a label that shows how much something costs
cash register|caisse enregistreuse|n|a machine that records sales and stores cash
checkout|caisse, page de paiement|n|the place or online step where you pay
change|monnaie rendue|n|money returned when you pay more than the price
cashless payment|paiement sans espèces|n|a payment made without notes or coins
contactless card|carte sans contact|n|a card used by holding it close to a payment terminal
loyalty card|carte de fidélité|n|a card used to earn rewards when shopping
shop assistant|vendeur, vendeuse|n|a person who helps customers in a shop
fitting room|cabine d'essayage|n|a place to try on clothes before buying them
return policy|politique de retour|n|the rules for taking a purchase back to a seller
in stock|en stock|e|available for customers to buy now
out of stock|en rupture de stock|e|temporarily unavailable for customers to buy
queue up|faire la queue|p|wait in a line
try on|essayer un vêtement|p|put on clothes to see whether they fit
shop around|comparer les magasins ou les offres|p|compare sellers before buying
pay by card|payer par carte|e|use a payment card to buy something
spend money on|dépenser de l'argent pour|e|use money to buy a particular thing
save up for|économiser pour|p|keep money over time to pay for something later
cost of living|coût de la vie|n|the amount needed to pay for everyday needs
value for money|bon rapport qualité-prix|n|quality or usefulness compared with the price
careless|négligent|a|not paying enough attention to avoid mistakes
foldable|pliable|a|designed to be bent into a smaller shape
portable|facile à transporter|a|easy to carry from one place to another
waterproof|étanche|a|able to keep water from passing through
budget-friendly|abordable|a|suitable for people who want to spend less
shopper|client, personne qui fait des achats|n|a person who shops
consumption|consommation|n|the act of using goods, energy or resources
`],
  ['Unité 6 · Personnes, famille, caractère et réseaux', 'B1', `
sibling|frère ou sœur|n|a brother or sister
relative|membre de la famille|n|someone in your family
stepfather|beau-père, conjoint d'un parent|n|a parent’s husband who is not your biological father
half-sister|demi-sœur|n|a sister with whom you share one parent
only child|enfant unique|n|a person who has no brothers or sisters
close friend|ami proche|n|a friend you know well and trust
acquaintance|connaissance|n|someone you know without being a close friend
coworker|collègue de travail|n|someone who works with you
flatmate|colocataire|n|a person you share a flat with
next-door neighbour|voisin de palier ou de la maison voisine|n|someone who lives immediately next to you
generation gap|fossé entre générations|n|a difference in attitudes between older and younger people
take after|tenir de, ressembler à|p|resemble an older member of your family
get on with|bien s'entendre avec|p|have a good relationship with someone
have something in common|avoir quelque chose en commun|e|share an interest or feature
keep in touch|rester en contact|e|continue communicating over time
lose touch|perdre le contact|e|stop communicating with someone over time
have an argument|se disputer|e|disagree with somebody in an angry discussion
shy|timide|a|uncomfortable around unfamiliar people
outgoing|sociable, extraverti|a|comfortable and friendly with other people
easy-going|décontracté, facile à vivre|a|relaxed and not easily upset
thoughtful|attentionné|a|showing that you consider other people's feelings
generous|généreux|a|willing to give or share
stubborn|têtu|a|unwilling to change an opinion or decision
reliable|fiable|a|able to be trusted to do what is expected
unreliable|peu fiable|a|not consistently dependable
impatient|impatient|a|easily annoyed when you have to wait
insensitive|insensible, peu délicat|a|not showing awareness of other people's feelings
dishonest|malhonnête|a|not truthful or fair
disorganised|désorganisé|a|unable to keep things in order
irresponsible|irresponsable|a|not showing enough care for your duties or actions
immature|immature|a|behaving less sensibly than expected for your age
more patient than|plus patient que|e|having more ability to wait calmly than someone else
far more sociable|bien plus sociable|e|much more comfortable talking to other people
slightly less formal|un peu moins formel|e|a little more relaxed in language or behaviour
just as friendly as|tout aussi sympathique que|e|equally pleasant to other people
nowhere near as shy as|loin d'être aussi timide que|e|considerably less shy than somebody else
the more the better|plus il y en a, mieux c'est|e|a greater amount would improve the situation
news feed|fil d'actualité|n|a list of recent stories or posts that updates automatically
breaking news|actualité de dernière minute|n|important information that has just become available
headline|titre d'article|n|the main title of a news story
local news|actualités locales|n|information about recent events in your area
viral post|publication virale|n|a social media post that spreads very quickly
follower|abonné sur un réseau social|n|someone who subscribes to a person's online posts
comment section|espace commentaires|n|the part of a page where readers can respond
share a post|partager une publication|e|make an existing post visible to other people
mute an account|masquer les publications d'un compte|e|stop seeing updates from an account without blocking it
fact-check|vérifier les faits|v|check whether a claim is true
first impression|première impression|n|the idea you form when you first meet someone
role model|modèle à suivre|n|someone whose behaviour inspires others
sense of humour|sens de l'humour|n|the ability to see or express what is funny
`],
  ['Unité 7 · Transport, voyages, hôtels et reformulation', 'B1', `
fare|prix du trajet|n|the amount charged for a journey
return ticket|billet aller-retour|n|a ticket for a journey to a place and back
single ticket|billet aller simple|n|a ticket for a journey in one direction
season ticket|abonnement de transport|n|a pass that covers repeated travel for a fixed period
travel pass|titre de transport à usages multiples|n|a ticket or card allowing travel on one or more services
platform|quai|n|the raised area where passengers get on and off trains
departure board|tableau des départs|n|a display showing departure times and destinations
carriage|wagon de voyageurs|n|a vehicle in a train for passengers
coach|autocar|n|a comfortable bus used for longer journeys
underground station|station de métro|n|a place where passengers board underground trains
commute|trajet domicile-travail|n|a regular journey between home and work
rush hour|heure de pointe|n|a time when many people travel and traffic is heavy
traffic jam|embouteillage|n|a long line of vehicles moving slowly or not at all
roadworks|travaux routiers|n|repair or construction work on a road
detour|déviation, détour|n|a different route used to avoid part of the usual one
delay|retard|n|a situation where something happens later than expected
cancelled|annulé|a|stopped before it happens
direct service|liaison directe|n|a journey for which you do not need to change vehicles
connection|correspondance|n|a later service you catch to continue a journey
miss a connection|rater une correspondance|e|fail to catch the next transport service
book a seat|réserver une place|e|arrange to have a seat in advance
aisle seat|place côté couloir|n|a seat next to a passage between rows
boarding pass|carte d'embarquement|n|a document that allows someone to board a plane
departure gate|porte d'embarquement|n|the airport location where passengers board a flight
carry-on bag|bagage cabine|n|a bag you take with you into the aircraft cabin
baggage claim|zone de livraison des bagages|n|the airport area where you collect checked bags
lost property|objets trouvés|n|items lost by their owners and kept for collection
travel insurance|assurance voyage|n|financial protection against problems during a trip
itinerary|itinéraire, programme du voyage|n|a plan showing places and times for a trip
day trip|excursion d'une journée|n|a trip that ends on the same day
sightseeing|visite touristique|n|the activity of visiting places of interest
guided tour|visite guidée|n|a trip led by someone who explains what you see
holiday resort|station de vacances|n|a destination offering accommodation and leisure facilities
accommodation|hébergement|n|a place to stay or live
guesthouse|maison d'hôtes, petite pension|n|a small business offering rooms to visitors
twin room|chambre à deux lits simples|n|a hotel room with two separate beds
double room|chambre double|n|a room designed for two people, usually with one large bed
fully booked|complet|a|with no rooms or places still available
check in|s'enregistrer|p|tell staff you have arrived for a journey or stay
check out|quitter un hôtel après avoir réglé|p|tell hotel staff you are leaving and settle any charges
room rate|tarif de la chambre|n|the price of a hotel room for a period
late arrival|arrivée tardive|n|arrival after the usual or expected time
self-catering|avec cuisine à disposition|a|allowing visitors to prepare their own meals
with breakfast included|petit déjeuner compris|e|with breakfast covered by the stated price
within easy reach|facilement accessible|e|close enough to get to without difficulty
make your own way|se rendre sur place par ses propres moyens|e|arrange your journey independently
a short walk from|à quelques minutes à pied de|e|near enough to reach quickly by walking
change trains|changer de train|e|leave one train and board another
under repair|en réparation|e|being fixed so that it works again
fully accessible|entièrement accessible|a|designed to be entered and used by people with differing access needs
`],
  ['IELTS · Éducation', 'B2', `
compulsory education|scolarité obligatoire|n|education required by law for children of certain ages
early years education|éducation de la petite enfance|n|organised learning before or at the start of primary school
school attendance|fréquentation scolaire, assiduité|n|how regularly pupils go to school
drop out of school|abandonner ses études|e|leave school before completing the expected course of study
curriculum|programme d'enseignement|n|the planned content and activities of an educational programme
syllabus|programme détaillé d'un cours|n|an outline of what a specific course covers
learning objective|objectif d'apprentissage|n|what a learner is expected to be able to do
learning outcome|acquis d'apprentissage|n|what learners should know or do after instruction
educational attainment|niveau d'études atteint|n|the highest educational level or qualification someone has achieved
literacy|maîtrise de la lecture et de l'écriture|n|the ability to read and write
numeracy|maîtrise du calcul|n|the ability to understand and work with numbers
vocational training|formation professionnelle|n|training intended to prepare people for a particular occupation
apprenticeship|apprentissage en alternance|n|a period of learning a trade while doing paid work
lifelong learning|apprentissage tout au long de la vie|n|the ongoing development of knowledge and skills throughout life
continuing education|formation continue|n|education that adults pursue after initial schooling
distance learning|enseignement à distance|n|learning while physically separated from instructors or a school
blended learning|apprentissage hybride|n|learning that combines online and in-person activities
peer feedback|retours des pairs|n|comments or suggestions from other learners
formative assessment|évaluation formative|n|assessment used during learning to guide improvement
summative assessment|évaluation sommative|n|assessment that judges achievement at the end of a period
standardised test|test standardisé|n|a test that is given and scored consistently across candidates
marking criteria|critères de notation|n|the features used to decide what score a response deserves
attainment gap|écart de réussite scolaire|n|a difference in educational attainment between groups
school funding|financement des établissements scolaires|n|money made available to schools
tuition fee|frais de scolarité|n|money paid for instruction at an institution
need-based aid|aide accordée selon les ressources|n|financial support based on a student's financial situation
class size|effectif d'une classe|n|the number of learners in one class
teacher shortage|pénurie d'enseignants|n|a lack of teachers to fill available positions
classroom management|gestion de classe|n|the way a teacher organises behaviour and activities
mixed-ability class|classe de niveaux hétérogènes|n|a class with students of different levels of ability
special educational needs|besoins éducatifs particuliers|n|learning needs that require extra or adapted support
make up for lost time|rattraper le temps perdu|e|do extra work to recover from a delay
identify a knowledge gap|repérer une lacune|e|find something important a learner does not yet know
develop critical thinking|développer l'esprit critique|e|improve the ability to evaluate information and arguments
assess progress|évaluer les progrès|e|check how far someone has improved
hands-on learning|apprentissage par la pratique|n|learning through direct participation in an activity
`],
  ['IELTS · Technologie et numérique', 'B2', `
software update|mise à jour logicielle|n|a newer version that adds changes or fixes problems
operating system|système d'exploitation|n|the main software that controls a computer or device
user interface|interface utilisateur|n|the part of a system a user interacts with
accessibility feature|fonctionnalité d'accessibilité|n|a feature that helps people with different access needs
cloud storage|stockage dans le cloud|n|saving files on remote servers accessed over a network
backup copy|copie de sauvegarde|n|a second copy kept in case the original is lost
file format|format de fichier|n|the structure used to store information in a file
open-source software|logiciel libre à code source ouvert|n|software whose source code can be studied and modified under its licence
source code|code source|n|the instructions written by developers to create software
technical support|assistance technique|n|help with a device, system or program
digital footprint|empreinte numérique|n|the records left by a person’s activity on digital services
data privacy|protection des données personnelles|n|control and protection of information about people
data breach|violation de données|n|an incident which exposes data without authorisation
encryption|chiffrement|n|transforming readable information so it can be read only with the right key
two-factor authentication|authentification à deux facteurs|n|identity verification using two different types of evidence
data retention|conservation des données|n|the practice of keeping data for a period of time
bandwidth|bande passante|n|the amount of data a network can carry per unit of time
wireless network|réseau sans fil|n|a network that connects devices without cables
device compatibility|compatibilité avec les appareils|n|the ability to work with particular devices
browser extension|extension de navigateur|n|a small program that adds functions to a web browser
automated workflow|processus de travail automatisé|n|an arrangement where software carries out repeated steps
version control|gestion de versions|n|a system that tracks changes to a set of files
search engine|moteur de recherche|n|a service for finding information on the web
digital divide|fracture numérique|n|an inequality in access to or use of digital technology
screen time|temps d'écran|n|time spent using a device with a screen
data transfer|transfert de données|n|the movement of information between devices or systems
remote access|accès à distance|n|the ability to use a system from a different location
network outage|panne de réseau|n|a period during which a network is unavailable
reboot|redémarrer|v|restart a device or system
sync files|synchroniser les fichiers|e|keep versions of files consistent across locations
restore from a backup|restaurer depuis une sauvegarde|e|recover lost or damaged data from a saved copy
troubleshoot|diagnostiquer et résoudre un problème|v|identify and try to solve the cause of a technical problem
roll out an update|déployer une mise à jour|e|release an update to users, often in stages
enable notifications|activer les notifications|e|allow a service to send alerts
accept cookies|accepter les cookies|e|consent to a website storing or reading certain browser information
user consent|consentement de l'utilisateur|n|a user's permission for a specified action
`],
  ['IELTS · Data Science et intelligence artificielle', 'B2', `
dataset|jeu de données|n|an organised collection of data
data point|point de donnée, observation|n|a single measurement or observation
record|enregistrement|n|a set of related fields for one observation
missing value|valeur manquante|n|a value absent from a dataset
outlier|valeur aberrante, valeur atypique|n|an observation far from most of the others
data cleaning|nettoyage des données|n|checking and correcting errors or inconsistencies in data
exploratory data analysis|analyse exploratoire des données|n|examining data to find patterns and questions worth investigating
feature engineering|construction de variables|n|creating input variables that help a model learn useful patterns
training set|jeu d'entraînement|n|data used to fit a model
validation set|jeu de validation|n|data used to select model settings or compare candidates
test set|jeu de test|n|held-back data used to assess final model performance
target variable|variable cible|n|the value a statistical or machine learning model aims to predict
labelled data|données étiquetées|n|examples with known targets or categories
data leakage|fuite d'information entre données|n|unintended use of information that would be unavailable at prediction time
baseline model|modèle de référence|n|a simple or existing model used for comparison
classification|classification|n|the task of assigning examples to categories
regression model|modèle de régression|n|a model that estimates a target or its relationship to inputs
clustering|regroupement en groupes|n|grouping similar observations without predefined labels
supervised learning|apprentissage supervisé|n|model training using examples with known outputs
unsupervised learning|apprentissage non supervisé|n|looking for patterns in data without known target labels
machine learning|apprentissage automatique|n|methods that fit models to learn patterns from data
neural network|réseau de neurones|n|a model made of connected layers of computational units
generative AI|IA générative|n|AI that produces content such as text, images or audio
large language model|grand modèle de langage|n|a large model trained on text or code to act on language
prompt|instruction donnée à un modèle|n|the input that tells a generative model what to produce
model output|sortie du modèle|n|the result returned by a model for a given input
inference|inférence, utilisation d'un modèle entraîné|n|using a trained model to produce an output
overfitting|surapprentissage|n|fitting training examples so closely that new examples are handled poorly
underfitting|sous-apprentissage|n|failing to learn enough of the useful patterns in data
generalisation|généralisation|n|the ability to perform well on new examples
model drift|dérive du modèle|n|a change in model behaviour or performance over time
measurement error|erreur de mesure|n|a difference between a measured value and the quantity it represents
bias|biais|n|a systematic tendency that can distort a result or decision
sampling bias|biais d'échantillonnage|n|systematic distortion caused by how observations were selected
fairness|équité|n|the goal of avoiding unjust differences in treatment or outcomes
evaluation metric|métrique d'évaluation|n|a numerical measure used to judge model performance
confusion matrix|matrice de confusion|n|a table comparing predicted and actual classes
false positive|faux positif|n|a positive result when the condition is actually absent
interpretability|interprétabilité|n|how easily a person can understand a model or its behaviour
uncertainty interval|intervalle d'incertitude|n|a range reflecting uncertainty about an estimate
data visualisation|visualisation de données|n|presenting data in charts, maps or other visual forms
aggregate results|agréger les résultats|e|combine individual results into a summary
split the data|diviser le jeu de données|e|separate data into distinct groups for model development
validate a model|valider un modèle|e|check model performance against a chosen standard or dataset
`],
  ['IELTS · Environnement', 'B2', `
carbon footprint|empreinte carbone|n|greenhouse gas emissions associated with an activity or product
greenhouse gas|gaz à effet de serre|n|a gas that absorbs and re-emits infrared radiation in the atmosphere
emission|émission, rejet|n|release of a substance or energy into the environment
fossil fuel|combustible fossile|n|fuel such as coal, oil or natural gas
renewable energy|énergie renouvelable|n|energy from a source that is naturally replenished
energy efficiency|efficacité énergétique|n|using less energy to deliver the same service
energy demand|demande d'énergie|n|the amount of energy users need at a given time
power grid|réseau électrique|n|the connected system that distributes electricity
habitat loss|perte d'habitat|n|a reduction in the area where species can live
biodiversity|biodiversité|n|the variety of living things in an area or on Earth
endangered species|espèce menacée|n|a species at serious risk of disappearing
wildlife corridor|corridor écologique|n|a connection between habitats that animals or plants can move through
conservation|préservation de la nature|n|the protection of living species and natural resources
soil erosion|érosion des sols|n|the removal of surface soil by water, wind or activity
water scarcity|pénurie d'eau|n|a situation where available water cannot meet demand
flood risk|risque d'inondation|n|the chance of flooding and the damage it may cause
sea-level rise|élévation du niveau de la mer|n|a long-term increase in the height of the sea
coastal erosion|érosion du littoral|n|the wearing away of land along a coast
air quality|qualité de l'air|n|how clean or polluted the air is
particulate matter|particules en suspension|n|very small solid or liquid particles in the air
noise pollution|pollution sonore|n|unwanted sound at levels that affect people or animals
landfill site|site d'enfouissement|n|a place where waste is buried
waste sorting|tri des déchets|n|separating waste into categories for different treatment
recycling rate|taux de recyclage|n|the share of a waste stream that gets recycled
food waste|gaspillage alimentaire|n|food thrown away or left unused
single-use packaging|emballage à usage unique|n|packaging designed to be used only once
circular economy|économie circulaire|n|an approach that keeps products and materials in use for longer
life cycle|cycle de vie|n|the stages of a product from creation to end of use
climate mitigation|atténuation du changement climatique|n|action to limit climate change, often by cutting emissions
climate adaptation|adaptation au changement climatique|n|adjustments that reduce harm from actual or expected climate effects
reduce emissions|réduire les émissions|e|lower the amount of gases or pollutants released
restore a habitat|restaurer un habitat|e|repair the conditions species need to live in an area
conserve water|économiser l'eau|e|limit unnecessary water use
phase out coal|supprimer progressivement le charbon|e|gradually stop using coal
environmental impact|impact environnemental|n|an effect on the natural environment
protected area|aire protégée|n|a place managed to conserve nature
`],
  ['IELTS · Santé et bien-être', 'B2', `
well-being|bien-être|n|the state of feeling healthy and comfortable
public health|santé publique|n|work to protect and improve health across a population
healthcare access|accès aux soins|n|people's practical ability to obtain medical care
primary care|soins de premier recours|n|the initial level of everyday healthcare
preventive care|soins préventifs|n|care aimed at preventing illness or detecting it early
check-up|bilan de santé, visite de contrôle|n|a routine visit to check health
screening|dépistage|n|checking people for a condition before symptoms may be present
symptom|symptôme|n|a sign or feeling that a person experiences because of illness
diagnosis|diagnostic|n|the identification of a disease or condition
prescription|ordonnance|n|a clinician's written instruction for medicine or treatment
treatment plan|plan de traitement|n|a set of steps agreed for managing a health condition
side effect|effet secondaire|n|an unintended effect of a medicine or treatment
chronic condition|affection chronique|n|a health problem that lasts a long time
life expectancy|espérance de vie|n|the average number of years people are expected to live
health outcome|résultat de santé|n|the health condition or change observed after care or exposure
balanced diet|alimentation équilibrée|n|a diet that provides an appropriate range of nutrients
nutritional value|valeur nutritive|n|the useful nutrients and energy a food provides
nutrient intake|apport en nutriments|n|the amount of nutrients someone obtains through food
portion size|taille d'une portion|n|the quantity of food served or eaten at one time
sedentary lifestyle|mode de vie sédentaire|n|a way of living with little physical movement
physical activity|activité physique|n|body movement that uses energy
sleep deprivation|privation de sommeil|n|a state of getting too little sleep
sleep pattern|rythme de sommeil|n|the usual timing and duration of someone's sleep
mental health|santé mentale|n|emotional, psychological and social well-being
burnout|épuisement professionnel|n|exhaustion associated with prolonged work-related stress
coping strategy|stratégie d'adaptation|n|a way of dealing with a difficult situation or feeling
recover from an illness|se remettre d'une maladie|e|return towards good health after being ill
seek medical advice|demander un avis médical|e|ask a qualified medical professional for guidance
book an appointment|prendre rendez-vous|e|arrange for a meeting or consultation at a set time
raise awareness|sensibiliser|e|help more people know about a topic or problem
waiting list|liste d'attente|n|a list of people waiting to receive a particular service
caregiver|aidant, soignant|n|a person who provides regular care to someone who needs it
health inequality|inégalité de santé|n|a measurable difference in health between groups
quality of life|qualité de vie|n|how good everyday life is for a person or group
risk factor|facteur de risque|n|a characteristic associated with a higher chance of an outcome
eating habits|habitudes alimentaires|n|a person's usual choices and patterns of consumption
`],
  ['IELTS · Société et vie collective', 'B2', `
community centre|centre communautaire, maison de quartier|n|a local building used for group services and activities
social cohesion|cohésion sociale|n|the strength of trust and relationships in a society
community engagement|participation de la communauté|n|the involvement of local people in shared decisions or activities
civic participation|participation citoyenne|n|taking part in public or community life
volunteer work|bénévolat|n|unpaid work done by choice to help others
charitable organisation|association caritative|n|an organisation that works for a public or social cause
non-profit organisation|organisation à but non lucratif|n|an organisation that uses surplus income to pursue its purpose
social isolation|isolement social|n|having little contact or involvement with other people
social mobility|mobilité sociale|n|movement between social or economic positions
equal opportunity|égalité des chances|n|the principle of giving people a fair chance to succeed
discrimination|discrimination|n|unfair treatment based on a personal or group characteristic
inclusion|inclusion|n|making people able to participate and feel that they belong
representation|représentation|n|the presence or voice of a group in public life or institutions
minority group|groupe minoritaire|n|a group smaller than or less powerful than the dominant group
cultural diversity|diversité culturelle|n|the presence of several cultural traditions in a setting
household income|revenu du ménage|n|money received by the people in one household
single-parent household|famille monoparentale|n|a household where one parent raises the children
ageing population|population vieillissante|n|a population in which the share of older people is increasing
birth rate|taux de natalité|n|how many births occur in a population per time period
childcare provision|offre de garde d'enfants|n|services available for looking after children
paid parental leave|congé parental rémunéré|n|time away from work with pay after becoming a parent
working-age population|population en âge de travailler|n|people in the age range typically considered able to work
inequality of access|inégalité d'accès|n|differences in the ability to reach or use a service
social safety net|filet de sécurité sociale|n|public measures that help people meet basic needs in difficult times
food bank|banque alimentaire|n|an organisation that collects and provides food to people in need
mutual support|entraide|n|help shared among people or groups
community-led initiative|initiative menée par la communauté|n|a project planned and directed by local people
address a social need|répondre à un besoin social|e|take action on a problem affecting people in a community
tackle inequality|lutter contre les inégalités|e|take steps to reduce unfair differences
give back to the community|rendre service à sa communauté|e|contribute to the people or place that supported you
social norm|norme sociale|n|a shared expectation about acceptable behaviour
peer pressure|pression des pairs|n|influence from people of the same age or group
public attitudes|attitudes de la population|n|opinions or beliefs held by members of the public
intergenerational contact|contacts intergénérationnels|n|interaction between people from different age groups
community ties|liens au sein de la communauté|n|relationships that connect people in a local or social group
support network|réseau de soutien|n|people or organisations that can help someone when needed
`],
  ['IELTS · Emploi et carrière', 'B2', `
deadline|date limite, échéance|n|the latest time at which something must be done
vacancy|poste vacant|n|a paid position that is available
job application|candidature à un emploi|n|a formal request to be considered for a job
cover letter|lettre de motivation|n|a letter explaining why you are applying for a position
work experience|expérience professionnelle|n|knowledge gained by working in a role or field
work placement|stage en entreprise|n|a period of practical work as part of training or education
probation period|période d'essai|n|an initial time when suitability for a job is assessed
trial shift|service d'essai, poste d'essai|n|a short period doing a job to show how you work
workload|charge de travail|n|the amount of work a person or group has to do
task handover|passation d'une tâche|n|transfer of responsibility and information to another person
shift work|travail posté, travail en équipes|n|a system where groups work at different scheduled times
flexible hours|horaires flexibles|n|a work schedule that allows some choice about working times
remote work|télétravail|n|work done away from the employer's usual workplace
hybrid working|travail hybride|n|a pattern that combines remote and workplace-based work
work-life balance|équilibre entre vie professionnelle et vie personnelle|n|a sustainable relationship between work and life outside work
paid leave|congé rémunéré|n|time away from work for which a worker is paid
annual leave|congés annuels|n|the amount of leave available each year
sick leave|congé maladie|n|time away from work because of illness
job security|sécurité de l'emploi|n|confidence that paid work will continue
fixed-term contract|contrat à durée déterminée|n|an employment agreement with a specified end date
permanent position|poste permanent|n|a job with no planned ending date
notice period|préavis|n|the period between giving notice and leaving a job
minimum wage|salaire minimum|n|the lowest hourly wage permitted under applicable rules
performance review|entretien d'évaluation|n|a formal discussion of how well someone is doing at work
professional development|développement professionnel|n|activities that improve knowledge or skills for work
transferable skill|compétence transférable|n|an ability useful across different jobs or fields
career progression|évolution de carrière|n|moving towards more responsibility or different professional goals
staff turnover|rotation du personnel|n|the rate at which employees leave an organisation
employee retention|fidélisation du personnel|n|an employer's ability to keep its workers
trade union|syndicat|n|an organisation that represents workers' interests
meet a deadline|respecter un délai|e|complete something by the required time
take on responsibility|assumer de nouvelles responsabilités|e|agree to be accountable for more work or decisions
ask for feedback|demander des retours|e|request guidance on what went well and what to improve
apply for a role|postuler à un poste|e|submit your details to be considered for a job
negotiate a salary|négocier un salaire|e|discuss pay with the aim of reaching an agreement
make someone redundant|licencier pour suppression de poste|e|end a person's employment because the position is no longer needed
`],
  ['IELTS · Économie et finance', 'B2', `
economic growth|croissance économique|n|an increase in the goods and services an economy produces
gross domestic product|produit intérieur brut|n|the value of final goods and services produced in an economy over a period
inflation|inflation|n|a sustained increase in the general level of prices
purchasing power|pouvoir d'achat|n|the goods and services that an amount of money can buy
disposable income|revenu disponible|n|income available after direct taxes and transfers
price level|niveau général des prix|n|the overall level of prices in an economy
consumer spending|dépenses de consommation|n|money spent by households on goods and services
interest rate|taux d'intérêt|n|the percentage paid to borrow money or earned on savings
exchange rate|taux de change|n|the price of one currency in units of another
public spending|dépenses publiques|n|money spent by government or public bodies
tax revenue|recettes fiscales|n|money a government receives through taxes
budget deficit|déficit budgétaire|n|a situation in which spending exceeds revenue
public debt|dette publique|n|money owed by a government or public sector
market share|part de marché|n|the fraction of total sales controlled by a particular company
supply chain|chaîne d'approvisionnement|n|the network that brings products or materials to customers
supply shortage|pénurie d'approvisionnement|n|a situation where too little of something is available
market demand|demande du marché|n|the amount buyers are willing to buy at a given price
price ceiling|plafond de prix|n|a maximum price that may be charged
subsidy|subvention|n|financial support intended to reduce a cost or promote an activity
investment|investissement|n|resources committed now with an expectation of a benefit later
capital expenditure|dépenses d'investissement|n|spending on assets expected to be used over a long period
operating costs|charges d'exploitation|n|the expenses of running an organisation or system
profit margin|marge bénéficiaire|n|the percentage of revenue that remains as profit
break even|atteindre le seuil de rentabilité|e|earn enough revenue to cover costs
recession|récession|n|a period of broad decline in economic activity
economic recovery|reprise économique|n|a period when activity improves after a downturn
job creation|création d'emplois|n|the generation of additional paid positions
unemployment rate|taux de chômage|n|the share of the labour force that is unemployed
labour market|marché du travail|n|the system in which employers and workers meet
productivity|productivité|n|output relative to the resources used to produce it
wage gap|écart de rémunération|n|a difference in the pay received by groups of workers
income distribution|répartition des revenus|n|how income is shared across a population
trade balance|balance commerciale|n|the difference between the value of exports and imports
spread the cost|étaler le coût|e|pay for something in several instalments or over time
allocate resources|allouer des ressources|e|decide how available resources should be used
stimulate demand|stimuler la demande|e|encourage people or organisations to buy more
`],
  ['IELTS · Sciences et recherche', 'B2', `
evidence|éléments probants, preuves|n|information that helps show whether a claim is true
observation|observation|n|what someone notices or measures
hypothesis|hypothèse|n|a proposed explanation that can be checked against evidence
research question|question de recherche|n|the question a study is designed to answer
experiment|expérience scientifique|n|a controlled test used to investigate a question
control group|groupe témoin|n|a comparison group that does not receive the intervention under study
experimental condition|condition expérimentale|n|a set of circumstances created for one part of an experiment
independent variable|variable indépendante|n|a factor deliberately changed or used to explain an outcome
dependent variable|variable dépendante|n|the outcome measured in an experiment or analysis
sample size|taille de l'échantillon|n|the number of observations or people in a sample
representative sample|échantillon représentatif|n|a sample that reflects important characteristics of the population
random assignment|répartition aléatoire|n|allocating participants to groups by chance
measurement scale|échelle de mesure|n|a system of units or levels used to record results
calibration|étalonnage|n|checking or adjusting a device against a known standard
repeated measurement|mesure répétée|n|a measurement taken more than once under specified conditions
scientific method|démarche scientifique|n|systematic testing and investigation using observation and evidence
research finding|résultat de recherche|n|a result or conclusion obtained from a study
empirical study|étude empirique|n|an investigation based on collected observations or measurements
literature review|revue de la littérature|n|an analysis of published work on a topic
peer review|évaluation par les pairs|n|assessment of research by other specialists
research ethics|éthique de la recherche|n|principles governing responsible conduct in research
informed consent|consentement éclairé|n|an informed and voluntary agreement to take part
reproducibility|reproductibilité|n|the ability to obtain consistent results using the same data and methods
confounding factor|facteur de confusion|n|a factor that can distort an apparent relationship between variables
correlation|corrélation|n|a relationship showing how two quantities tend to vary together
causation|lien de causalité|n|a relationship in which one factor brings about another
confidence interval|intervalle de confiance|n|a range produced by a method with a stated long-run coverage rate
margin of error|marge d'erreur|n|an allowance for sampling uncertainty around an estimate
statistical significance|significativité statistique|n|a result meeting a stated statistical test threshold
systematic review|revue systématique|n|a review using an explicit method for locating and comparing studies
collect samples|prélever des échantillons|e|gather specimens or observations for analysis
conduct a trial|mener un essai|e|carry out a planned study to test an intervention
replicate a finding|reproduire un résultat|e|find a consistent result using an independent study
report a limitation|signaler une limite|e|explain a constraint that affects how a result can be interpreted
rule out an explanation|écarter une explication|e|establish that a proposed explanation does not fit the evidence
support a hypothesis|étayer une hypothèse|e|provide evidence that fits a proposed explanation
`],
  ['IELTS · Culture et patrimoine', 'B2', `
cultural heritage|patrimoine culturel|n|cultural traditions, places or objects passed on through generations
historical site|site historique|n|a place important because of events or structures from the past
heritage conservation|conservation du patrimoine|n|work to protect places, objects or traditions of cultural importance
oral tradition|tradition orale|n|stories or knowledge passed on by speaking rather than writing
folk music|musique traditionnelle|n|music connected with the traditions of a place or community
local custom|coutume locale|n|a traditional way of doing something in an area
coming-of-age ceremony|rite de passage à l'âge adulte|n|an event marking the transition to adulthood
annual festival|festival annuel|n|a public celebration or programme that happens every year
lantern procession|défilé aux lanternes|n|a group of people walking together while carrying lights
craftsmanship|savoir-faire artisanal|n|skill and care in making something
craft stall|stand d'artisanat|n|a small stand where handmade items are displayed or sold
performing arts|arts du spectacle|n|creative forms performed for an audience, such as theatre and dance
visual arts|arts visuels|n|creative works primarily experienced through sight
art exhibition|exposition d'art|n|a public display of artwork
permanent collection|collection permanente|n|objects or artworks held by an institution over the long term
museum curator|conservateur de musée|n|a person responsible for a museum collection or exhibition
public art|art dans l'espace public|n|art intended for an open, shared place
live performance|spectacle en direct|n|a performance happening in front of an audience in real time
box office|billetterie|n|the place or service that sells tickets for a performance
venue|lieu d'un événement|n|a place where an event takes place
audience participation|participation du public|n|involvement of spectators in an event or activity
creative industries|industries créatives|n|economic activities based on producing cultural or creative work
artistic freedom|liberté artistique|n|the ability to create and share art without undue restriction
public funding for the arts|financement public des arts|n|government money used to support cultural work
cultural identity|identité culturelle|n|a sense of belonging based on shared cultural practices or history
cultural exchange|échange culturel|n|interaction that allows people to share cultural knowledge and practices
mother tongue|langue maternelle|n|the language a person first learns or uses from childhood
language preservation|préservation des langues|n|efforts to keep languages in active use
minority language|langue minoritaire|n|a language spoken by a smaller group within a wider population
pass on a tradition|transmettre une tradition|e|teach or share a practice with the next generation
preserve a craft|préserver un savoir-faire|e|keep the skills involved in a craft alive
stage a performance|monter un spectacle|e|prepare and present a show to an audience
attend an opening|assister à un vernissage ou à une inauguration|e|go to the first public event for an exhibition or place
adapt a novel|adapter un roman|e|turn a novel into a work in a different form
temporary exhibition|exposition temporaire|n|a public display available only for a limited period
shared heritage|patrimoine commun|n|cultural inheritance recognised by several groups
`],
  ['IELTS · Mondialisation', 'B2', `
globalisation|mondialisation|n|the growing connection of economies, societies and cultures worldwide
cross-border trade|commerce transfrontalier|n|buying and selling between countries
international trade|commerce international|n|the exchange of goods or services across national borders
free trade agreement|accord de libre-échange|n|an agreement to reduce barriers to trade between parties
trade barrier|entrave au commerce|n|a rule or cost that restricts exchange across borders
tariff|droit de douane|n|a tax on goods as they pass across a border
import quota|quota d'importation|n|a limit on how much of a product may be imported
export market|marché d'exportation|n|a market abroad where producers sell their goods or services
multinational company|entreprise multinationale|n|a company with business operations in several countries
global supply network|réseau mondial d'approvisionnement|n|a cross-border network of suppliers and producers
outsourcing|externalisation|n|paying another organisation to do work previously done in-house or needed by the firm
offshoring|délocalisation à l'étranger|n|moving a business activity to another country
foreign direct investment|investissement direct étranger|n|an investment that gives a lasting interest in a business abroad
overseas branch|succursale à l'étranger|n|a branch of an organisation operating in another country
labour standards|normes du travail|n|rules or principles about working conditions and rights
fair trade|commerce équitable|n|trading practices aimed at fairer conditions for producers and workers
economic integration|intégration économique|n|the process that makes economies increasingly linked
international cooperation|coopération internationale|n|countries or organisations working together across borders
foreign aid|aide internationale|n|support provided by one country or institution to another country
development assistance|aide au développement|n|support aimed at improving long-term social or economic conditions
international migration|migration internationale|n|movement of people from one country to another to live
remittance|transfert d'argent à l'étranger|n|money sent to a person in another place, often a relative abroad
brain drain|fuite des cerveaux|n|the departure of skilled people from a place that trained or employed them
work permit|permis de travail|n|official permission to work in a particular place
dual citizenship|double nationalité|n|holding citizenship of two countries at the same time
global mobility|mobilité internationale|n|movement of people between countries for work, study or life
cultural assimilation|assimilation culturelle|n|the process of adopting the dominant culture of a wider society
cross-cultural communication|communication interculturelle|n|sharing information across different cultural backgrounds
international student exchange|échange étudiant international|n|an arrangement for students to learn at institutions abroad
language barrier|barrière linguistique|n|a communication difficulty caused by different languages
supply disruption|perturbation de l'approvisionnement|n|a problem that interrupts the flow of goods or materials
global inequality|inégalités à l'échelle mondiale|n|uneven access to resources or opportunities across the world
benefit from open markets|profiter de marchés ouverts|e|gain opportunities through access to less restricted markets
rely on imports|dépendre des importations|e|depend on goods or services bought from abroad
enter a new market|entrer sur un nouveau marché|e|begin selling to a new customer group or in a new area
adapt to local tastes|s'adapter aux goûts locaux|e|change an offering to meet the preferences of people in a place
`],
  ['IELTS · Médias et information', 'B2', `
news outlet|média d'information|n|an organisation that publishes or broadcasts news
news coverage|couverture médiatique|n|the reporting given to an event or topic
press release|communiqué de presse|n|an official written statement sent to the media
news bulletin|bulletin d'information|n|a short broadcast or publication reporting recent news
feature article|article de fond|n|a detailed article exploring a subject or person
opinion piece|tribune, article d'opinion|n|an article mainly expressing a viewpoint
editorial|éditorial|n|an article giving the position of a publication or its editor
investigative journalism|journalisme d'investigation|n|reporting based on detailed investigation of concealed or complex information
public broadcaster|radiodiffuseur public|n|a broadcaster with a mandate to serve the public
media ownership|propriété des médias|n|who controls or owns media organisations
freedom of the press|liberté de la presse|n|the ability of journalists to publish without improper interference
press regulation|régulation de la presse|n|rules and standards applied to news publications
source verification|vérification des sources|n|checking that information comes from a trustworthy origin
primary source|source primaire|n|original evidence or a first-hand account
anonymous source|source anonyme|n|a source whose identity is not disclosed to the audience
eyewitness account|témoignage direct|n|a description by someone who personally saw an event
misinformation|information erronée|n|incorrect information regardless of the intention behind sharing it
disinformation|désinformation|n|false information deliberately spread to mislead
clickbait|titre racoleur, piège à clics|n|content designed chiefly to attract clicks
headline framing|cadrage du sujet dans le titre|n|the way a headline's wording shapes how a story is understood
media literacy|éducation aux médias|n|ability to understand and evaluate media messages
editorial stance|ligne éditoriale, position éditoriale|n|the viewpoint a publication takes on an issue
public interest|intérêt général|n|benefit or significance to the wider public
audience reach|portée auprès du public|n|the number or share of people exposed to a message or channel
ad revenue|recettes publicitaires|n|income received from displaying advertising
subscription model|modèle par abonnement|n|a business arrangement where customers pay regularly for access
paywall|accès payant, mur de paiement|n|a system requiring payment to access online content
content moderation|modération des contenus|n|reviewing and managing what users publish on a service
correction notice|avis de rectification|n|a published statement explaining a correction
right of reply|droit de réponse|n|an opportunity to respond publicly to a published statement about you
verify a claim|vérifier une affirmation|e|check whether a statement is supported by evidence
quote someone directly|citer quelqu'un mot pour mot|e|repeat someone's exact words and attribute them
take a quote out of context|sortir une citation de son contexte|e|present part of someone's words without relevant surrounding information
identify sponsored content|repérer un contenu sponsorisé|e|recognise that someone paid for published material
report from the scene|faire un reportage sur place|e|report from the location of an event
publish a correction|publier un rectificatif|e|issue an amended account and acknowledge the error
`],
  ['IELTS · Institutions et politiques publiques', 'B2', `
public policy|politique publique|n|a plan or course of action adopted by public authorities
local authority|collectivité locale|n|a public body responsible for services in a local area
municipal council|conseil municipal|n|an elected body that makes decisions for a town or city
public service|service public|n|a service provided for the benefit of the general population
government agency|organisme public|n|a public organisation carrying out specific official functions
elected representative|représentant élu|n|a person chosen by voters to act on their behalf
constituency|circonscription électorale|n|an area or group represented by an elected person
voter turnout|taux de participation électorale|n|the proportion of eligible voters who vote in an election
ballot paper|bulletin de vote|n|a document used to record a voter's choice
electoral campaign|campagne électorale|n|organised activity seeking support before an election
legislation|législation|n|laws collectively or the process of making them
regulation|réglementation, règlement|n|an official rule or system of rules controlling an activity
consultation process|processus de consultation|n|a structured way of gathering views before deciding
public inquiry|enquête publique|n|an official investigation into an issue of public concern
grievance procedure|procédure de réclamation|n|a formal way to raise and address a complaint
policy proposal|proposition de politique publique|n|a suggested action or approach for an authority to consider
impact assessment|évaluation d'impact|n|a structured study of the likely effects of a proposed change
cost-benefit analysis|analyse coûts-avantages|n|a comparison of expected costs with expected benefits
public procurement|commande publique|n|buying goods or services on behalf of public bodies
budget allocation|affectation des crédits|n|the distribution of available funds among purposes
public accountability|obligation de rendre compte au public|n|being answerable to the public for decisions and actions
transparency|transparence|n|openness about how an organisation acts or reaches decisions
conflict of interest|conflit d'intérêts|n|a situation where personal interests could influence an official duty
administrative burden|charge administrative|n|time and effort needed to understand or comply with procedures
eligibility criteria|critères d'admissibilité|n|conditions a person must meet to qualify for something
licensing requirement|exigence de licence ou d'autorisation|n|a requirement to obtain official permission for an activity
enforcement|application effective des règles|n|action taken to make sure people follow a rule or law
independent oversight|contrôle indépendant|n|monitoring by a body separate from those making decisions
ombudsman|médiateur institutionnel|n|an official who examines complaints about organisations
consult residents|consulter les habitants|e|ask people living in an area to give their views
implement a policy|mettre en œuvre une politique|e|put an agreed public action into practice
enforce a rule|faire appliquer une règle|e|take action to ensure people comply with a rule
amend a bill|modifier un projet de loi|e|make changes to proposed legislation
hold an election|organiser une élection|e|arrange an official vote to select representatives
monitor outcomes|suivre les résultats|e|regularly measure what happened after an action
evaluate a programme|évaluer un programme|e|judge how well a planned set of activities worked
`],
  ['IELTS · Urbanisation et aménagement', 'B2', `
urbanisation|urbanisation|n|the growth of towns and cities and the share of people living in them
urban sprawl|étalement urbain|n|the outward expansion of low-density urban development
population density|densité de population|n|the number of people living per unit of area
built environment|environnement bâti|n|buildings, roads and spaces shaped by human construction
land use|usage des sols|n|the purpose for which land in an area is used
zoning|zonage|n|rules about allowed uses and buildings in different areas
mixed-use development|projet immobilier à usages mixtes|n|development combining uses such as housing, retail and workplaces
residential district|quartier résidentiel|n|an area where most buildings are homes
city centre|centre-ville|n|the central area of a city, often with shops and services
suburb|banlieue, quartier périphérique|n|a residential area outside the centre of a city
peri-urban area|zone périurbaine|n|an area where urban and rural uses meet
urban regeneration|renouvellement urbain|n|projects that improve or rebuild parts of a city
gentrification|gentrification, embourgeoisement|n|change in an area as wealthier people move in, often increasing costs
affordable housing|logement abordable|n|housing priced within reach of people on lower or moderate incomes
social housing|logement social|n|housing provided at controlled rents by public or non-profit bodies
housing stock|parc de logements|n|the available collection of homes in an area
rental market|marché locatif|n|the market for renting property
housing shortage|pénurie de logements|n|a lack of homes to meet demand
short-term let|location de courte durée|n|a property rented for a short period
green space|espace vert|n|land with vegetation in or near a built-up area
public realm|espace public|n|streets, squares and other places open to the public
street furniture|mobilier urbain|n|fixtures on streets such as benches, bins and signs
cycle lane|bande cyclable|n|a marked part of a road for people cycling
pedestrian zone|zone piétonne|n|an area reserved mainly for people on foot
public transport network|réseau de transports en commun|n|connected routes and services for shared travel
traffic congestion|congestion routière|n|slow movement caused by too many vehicles on a road
park-and-ride|parc relais|n|a system where travellers park and continue by public transport
transport interchange|pôle d'échanges|n|a place where travellers can transfer between routes or modes
commuter belt|couronne périurbaine de navetteurs|n|an area where many residents travel into a city for work
urban heat island|îlot de chaleur urbain|n|an urban area warmer than nearby less developed areas
stormwater drainage|évacuation des eaux pluviales|n|systems that collect and carry away rainwater runoff
planning permission|autorisation d'urbanisme|n|official permission to build or change the use of land
redevelop a site|réaménager un site|e|plan and carry out new development at an existing site
improve walkability|rendre un quartier plus praticable à pied|e|make it easier, safer or more pleasant to travel on foot
ease congestion|réduire les embouteillages|e|make traffic less crowded or slow
provide step-free access|fournir un accès sans marches|e|make it possible to enter or move without using stairs
`],
  ['IELTS · Vie universitaire', 'B2', `
enrolment|inscription administrative|n|the process of officially joining a course or institution
orientation week|semaine d'accueil|n|activities that introduce new students to a university
student union|association étudiante, syndicat étudiant|n|an organisation that represents and serves students
student society|club ou association étudiante|n|a group of students with a shared interest
campus tour|visite du campus|n|a guided introduction to university buildings and services
lecture hall|amphithéâtre|n|a large room designed for teaching an audience
seminar|séminaire, cours en petit groupe|n|a teaching session with discussion and a limited number of students
tutorial|travaux dirigés, séance de tutorat|n|a teaching session for an individual or small group
office hours|permanence d'un enseignant|n|scheduled times when a teacher is available to meet students
reading list|liste de lectures|n|recommended or required texts for a course
coursework|travaux réalisés pendant le cours|n|work completed as part of a course, often for assessment
assignment brief|consigne de travail universitaire|n|instructions and requirements for a task
marking rubric|grille d'évaluation|n|a table listing criteria and standards for awarding marks
submission portal|plateforme de dépôt|n|an online service for handing in work
extension request|demande de délai supplémentaire|n|a request to submit work after the original deadline
academic integrity|intégrité académique|n|honesty and responsibility in study and research
plagiarism|plagiat|n|presenting another person's words or ideas without proper attribution
referencing style|norme bibliographique|n|a standard format for citing sources
in-text citation|citation dans le corps du texte|n|a short reference included within a piece of writing
bibliography|bibliographie|n|a list of sources relevant to a piece of work
group project|projet de groupe|n|a task that members of a team complete together
lab report|compte rendu de travaux pratiques|n|a written description and analysis of laboratory work
oral presentation|exposé oral|n|a spoken account prepared for an audience
dissertation|mémoire universitaire|n|an extended piece of research writing submitted for a degree
supervisor|directeur de mémoire, encadrant|n|a person who guides and monitors a student's research
prerequisite|prérequis|n|something required before another course or activity can begin
elective module|module à option|n|a course unit a student can choose to take
credit transfer|transfert de crédits universitaires|n|recognition of credits earned in another programme or institution
degree classification|mention ou classement du diplôme|n|a category indicating the overall level of academic performance
student accommodation|logement étudiant|n|a place to live while attending an educational institution
shared kitchen|cuisine commune|n|a kitchen used by several households or residents
research library|bibliothèque de recherche|n|a library with collections designed for specialist study
reserve a study room|réserver une salle de travail|e|arrange to use a room for study at a particular time
hand in an assignment|rendre un devoir|e|submit a piece of work for review or marking
request an extension|demander un délai supplémentaire|e|ask for more time to complete a task
cite a source|citer une source|e|identify the origin of words, ideas or data used in your work
`],
  ['Atelier · Phrasal verbs', 'B1', `
look into|examiner, enquêter sur|p|investigate something to find out more
look up|chercher une information|p|find information in a reference source
look after|s'occuper de|p|take care of someone or something
look forward to|attendre avec impatience|p|feel pleased about something that will happen
come across|tomber sur, trouver par hasard|p|find or meet unexpectedly
come up with|trouver une idée ou une solution|p|produce an idea, answer or plan
come back|revenir|p|return to a place or activity
figure out|comprendre, trouver la solution|p|solve or understand something by thinking about it
find out|découvrir, se renseigner|p|learn a piece of information
work through|avancer méthodiquement dans|p|deal with a task one step at a time
sort out|mettre en ordre, régler|p|organise something or solve a problem
point out|faire remarquer|p|draw someone's attention to a fact or issue
bring up|aborder un sujet|p|start talking about a subject
carry out|mener à bien, réaliser|p|do a task that has been planned
set up|mettre en place|p|prepare or organise something so it can start
take over|prendre le relais|p|become responsible for something that someone else did
turn down|refuser|p|refuse an offer, invitation or request
put off|reporter|p|move a planned activity to a later time
call off|annuler|p|decide that a planned event will not happen
show up|se présenter, arriver|p|arrive at a place where you were expected
drop by|passer brièvement|p|make a short informal visit
run out of|ne plus avoir de|p|use all of something so that none remains
cut down on|réduire sa consommation de|p|use or do less of something
give up|abandonner, arrêter|p|stop trying or stop a habit
keep up with|suivre le rythme de|p|move or progress as fast as someone or something
go over|repasser en revue|p|review something to check or understand it
fill in|remplir un formulaire|p|write the required information in blank spaces
hand out|distribuer|p|give something to people in a group
turn up|augmenter le volume|p|increase the sound level or setting of a device
break down|tomber en panne|p|stop working because of a problem
hold on|patienter un instant|p|wait for a short time
end up|finir par, se retrouver à|p|reach a final situation, often unexpectedly
`],
  ['Atelier · Formation des mots et familles lexicales', 'B2', `
reconsider|reconsidérer|v|think about a decision or opinion again
rewrite|réécrire|v|write something again, usually in a new form
rebuild|reconstruire|v|build something again after damage or loss
misunderstand|mal comprendre|v|understand something in the wrong way
misinterpretation|mauvaise interprétation|n|an incorrect understanding of what something means
misleading|trompeur|a|likely to make someone form an incorrect impression
disagree|ne pas être d'accord|v|have a different opinion from someone else
disagreement|désaccord|n|a situation in which opinions differ
disapprove|désapprouver|v|think that something is wrong or inappropriate
unfair|injuste|a|not treating people in a just or equal way
unable|incapable de, dans l'impossibilité de|a|not able to do something
unemployment|chômage|n|the state of being without paid work while seeking it
inefficient|inefficace, peu efficient|a|using more time, energy or resources than needed
impossible|impossible|a|unable to happen or be done
illegal|illégal|a|not allowed by law
irrelevant|sans rapport, non pertinent|a|not connected to the subject under consideration
overestimate|surestimer|v|judge a quantity or effect to be greater than it really is
underestimate|sous-estimer|v|judge a quantity or effect to be smaller than it really is
availability|disponibilité|n|the state of being ready for use or easy to obtain
unavailable|indisponible|a|not ready or possible to use or contact
reliability|fiabilité|n|the ability to be trusted to work or behave consistently
reliably|de manière fiable|d|in a consistent and dependable way
predictable|prévisible|a|likely to happen as expected
prediction|prédiction, prévision|n|a statement or estimate about a future or unknown outcome
unpredictable|imprévisible|a|difficult to know or forecast in advance
useful|utile|a|helpful for achieving something
useless|inutile|a|providing no useful help for a purpose
usefulness|utilité|n|how much something helps achieve a purpose
accessible|accessible|a|possible to reach, enter, use or understand
accessibility|accessibilité|n|the extent to which people can reach or use something
stabilise|stabiliser|v|become or make something steady
stability|stabilité|n|the state of staying steady rather than changing suddenly
`],
  ['Atelier · Faux amis anglais–français', 'B2', `
actually|en fait, à vrai dire|d|used to state what is true, often as a correction
currently|actuellement|d|at the present time
eventually|finalement, à la longue|d|at the end of a period of time or series of events
possibly|peut-être, éventuellement|d|used when something might be true or happen
library|bibliothèque|n|a place where people can read or borrow books
bookshop|librairie|n|a shop that sells books
assist|aider|v|help someone to do something
attend|assister à, être présent à|v|go to an event, class or meeting
pretend|faire semblant|v|act as though something were true when it is not
claim|affirmer, prétendre|v|state that something is true, often without proof
resume|reprendre|v|start again after stopping
summarise|résumer|v|give the main points in a shorter form
lecture|cours magistral, conférence|n|a formal talk given to teach or inform
reading|lecture, fait de lire|n|the activity of reading written material
college|établissement d'enseignement supérieur ou de formation|n|an institution of higher or specialised education, depending on the country
secondary school|établissement secondaire, collège ou lycée selon le pays|n|a school for students after primary education
sensible|raisonnable, sensé|a|showing good judgement or practical thinking
sensitive|sensible, délicat|a|easily affected or requiring careful treatment
sympathetic|compréhensif, compatissant|a|showing understanding for someone else's difficulty
friendly|amical, sympathique|a|pleasant and welcoming to other people
comprehensive|complet, exhaustif|a|covering almost all relevant parts of a subject
understanding|compréhensif|a|willing to consider other people's feelings or difficulties
deception|tromperie|n|an action intended to make someone believe something false
disappointment|déception|n|sadness because an outcome is worse than expected
location|emplacement, lieu|n|the place where someone or something is situated
rental|location, bien loué|n|the act of renting or something made available to rent
commodity|matière première, produit de base|n|a standard good such as grain or oil traded in markets
convenience|commodité, aspect pratique|n|the quality of being suitable or easy to use
fabric|tissu|n|material made from woven or knitted fibres
factory|usine|n|a building where goods are produced, typically in large quantities
agenda|ordre du jour|n|a list of topics to address at a meeting
planner|agenda, carnet de planification|n|a book or tool for organising tasks and dates
`],
  ['Atelier · Collocations et reformulations académiques', 'B2', `
draw a conclusion|tirer une conclusion|e|decide what follows from the available evidence
reach an agreement|parvenir à un accord|e|come to a shared decision after discussion
make an assumption|poser une hypothèse|e|take something to be true for the purpose of reasoning
provide an overview|donner une vue d'ensemble|e|summarise the main features of a topic or set of data
take into account|prendre en compte|e|consider a factor when making a judgement
address a concern|répondre à une préoccupation|e|deal with a problem that somebody has raised
pose a challenge|constituer un défi|e|create a difficulty for people to deal with
give rise to|donner lieu à, entraîner|e|cause a new result or situation
result in|entraîner, aboutir à|e|lead to a particular outcome
result from|résulter de|e|be caused by a particular event or condition
account for|représenter une part de, expliquer|e|make up a share of something or explain why it occurs
contribute to|contribuer à|e|be one of the factors causing or supporting a result
be associated with|être associé à|e|have a connection with something else
be attributable to|être imputable à|e|be explainable as an effect of a cause
make up a proportion|constituer une proportion|e|form a part of a total
remain stable|rester stable|e|show little or no change over a period
reach a peak|atteindre un pic|e|rise to the highest point in a period
level off|se stabiliser après une évolution|p|stop increasing or decreasing and stay almost steady
fluctuate|fluctuer|v|change level repeatedly, often up and down
decline steadily|diminuer régulièrement|e|decrease at a fairly consistent rate
rise sharply|augmenter fortement|e|increase by a large amount in a short time
narrow the gap|réduire l'écart|e|make the difference between two things smaller
roughly double|environ doubler|e|increase to about twice the original amount
percentage point|point de pourcentage|n|a unit for the difference between two percentages
give an example|donner un exemple|e|show what you mean by describing a case
put another way|autrement dit|e|used to express the same idea in different words
in other words|en d'autres termes|e|used before a clearer explanation of the same idea
by contrast|en revanche, par contraste|e|used to show a difference between two things
to some extent|dans une certaine mesure|e|partly, or within a limited range
on balance|tout bien considéré|e|after considering the arguments on both sides
with respect to|en ce qui concerne|e|used to specify the issue or aspect being discussed
in light of|à la lumière de, compte tenu de|e|taking new or relevant information into consideration
be consistent with|être compatible avec, concorder avec|e|agree with evidence or another statement
raise a question|soulever une question|e|make an issue worth considering
support an argument|étayer un argument|e|use reasons or evidence to strengthen a position
assess the impact|évaluer l'impact|e|judge the scale or nature of an effect
`],
];

const examples = `
weekday|I usually cook at home on weekdays.|a typical weekday;every weekday
dawn|We left at dawn to avoid the heat.|at dawn;before dawn
fortnight|The library lets you keep each book for a fortnight.|for a fortnight;in a fortnight
day off|My next day off is on Friday.|take a day off;have a day off
spare time|She repairs old radios in her spare time.|in your spare time;have some spare time
in advance|Please book at least a week in advance.|book in advance;pay in advance
on time|The workshop started on time even though several people were late.|arrive on time;start on time
in time|We reached the station in time to catch the last train.|in time for dinner;in time to catch the train
run errands|I have to run a few errands before the shops close.|run a few errands;run errands for someone
wind down|I go for a walk to wind down after work.|wind down after work
weather forecast|The weather forecast says the rain will stop around noon.|check the weather forecast;the latest weather forecast
downpour|We waited under the bridge until the downpour passed.|a sudden downpour;a heavy downpour
heatwave|During the heatwave, the library opened earlier in the morning.|a summer heatwave;during a heatwave
hallway|You can leave your shoes in the hallway.|a narrow hallway;at the end of the hallway
pavement|The bins were blocking the pavement.|a crowded pavement;walk along the pavement
pedestrian crossing|There is a pedestrian crossing just beyond the library.|use a pedestrian crossing;stop at a pedestrian crossing
roundabout|Take the second exit at the roundabout.|approach a roundabout;take an exit at a roundabout
within walking distance|The guesthouse is within walking distance of the station.|within walking distance of the centre
on purpose|I left the door open on purpose so you could get in.|do something on purpose
overtake|The driver waited until it was safe to overtake the bus.|overtake a cyclist;overtake safely
stumble|He stumbled on a loose paving stone but did not fall.|stumble on a step;stumble over a stone
wander|We wandered through the market after lunch.|wander around town;wander through the streets
relieved|I was relieved to find my passport in my jacket.|feel relieved;relieved to hear
thrilled|She was thrilled with the response to her first exhibition.|thrilled with the result;thrilled to hear
overwhelmed|I felt overwhelmed by the number of tasks, so I started with one small job.|feel overwhelmed;overwhelmed by the workload
fed up|The neighbours are fed up with cars blocking the crossing.|fed up with the noise;get fed up
turning point|The placement was a turning point in her career.|a major turning point;a turning point in someone's life
setback|The delay was a setback, but the team finished the project the following week.|a temporary setback;suffer a setback
get the hang of|It took me two tries to get the hang of the new software.|get the hang of coding;start to get the hang of it
get used to|It took me a few weeks to get used to the new timetable.|get used to working remotely;get used to a routine
get over|He needed several days to get over the disappointment.|get over an illness;get over a setback
get by|I can get by in Spanish when I am travelling.|get by on a small budget;get by with basic English
attachment|I sent the timetable as an attachment.|open an attachment;add an attachment
clutter|The shelves were so full of clutter that I could not find my tools.|clear away clutter;get rid of clutter
lend|Could you lend me your charger until lunchtime?|lend somebody a book;lend something to a friend
borrow|Can I borrow a drill from the library?|borrow something from somebody;borrow a book
afford|We cannot afford to replace the laptop this month.|afford to buy;hardly afford
receipt|Keep the receipt in case the headset stops working.|keep a receipt;ask for a receipt
refund|The shop offered a full refund because the item arrived damaged.|get a refund;offer a full refund;request a refund
in stock|Do you have this jacket in stock in a smaller size?|have something in stock;be back in stock
shop around|I plan to shop around before I buy a new bicycle.|shop around for a better deal
value for money|The family travel pass was good value for money.|good value for money;offer value for money
acquaintance|I met an old acquaintance at the bus stop.|a casual acquaintance;a mutual acquaintance
coworker|A coworker offered to cover my shift on Friday.|a former coworker;help a coworker
take after|Lina takes after her grandmother in the way she laughs.|take after your father;take after a relative
shy|He was shy at first, but he soon joined the discussion.|a shy person;shy around strangers
outgoing|My brother is much more outgoing than I am.|an outgoing personality;friendly and outgoing
reliable|We need a reliable way to check the readings every morning.|a reliable source;a reliable method
misinformation|The station published an update to stop misinformation about the closure.|spread misinformation;counter misinformation
fare|The bus fare is lower if you pay with a travel card.|bus fare;return fare;pay the fare
connection|We had twelve minutes to make our connection in Lyon.|miss a connection;make a connection
itinerary|The new itinerary leaves time to visit the museum on Sunday.|a travel itinerary;change the itinerary
fully booked|The hotel was fully booked for the festival weekend.|a fully booked flight;be fully booked
check in|Remember to check in online before you leave for the airport.|check in online;check in at reception
accommodation|The application pack gives details of accommodation close to campus.|find accommodation;book accommodation
curriculum|The curriculum now includes one term of practical statistics.|revise the curriculum;school curriculum
syllabus|The module syllabus lists the topics we will cover each week.|follow the syllabus;the course syllabus
literacy|The evening programme helps adults improve their literacy.|adult literacy;literacy skills
peer feedback|I used peer feedback to make my chart easier to read.|receive peer feedback;act on peer feedback
coursework|Our coursework includes a short research report and a group presentation.|submit coursework;assess coursework
deadline|I set aside Thursday afternoon to make sure I met the deadline.|meet a deadline;extend the deadline;miss a deadline
student union|The student union organised a free tour for new students.|join the student union;student union advice
prerequisite|Basic programming is a prerequisite for this course.|an essential prerequisite;a prerequisite for admission
digital footprint|A public comment can become part of your digital footprint.|manage your digital footprint;leave a digital footprint
data breach|The organisation informed users that their addresses had been exposed in a data breach.|report a data breach;investigate a data breach
digital divide|Public access to computers can help narrow the digital divide.|bridge the digital divide;reduce the digital divide
dataset|The dataset contains one row per journey.|download a dataset;combine datasets
outlier|The longest delay was an outlier, but it came from a real incident.|detect an outlier;investigate an outlier
training set|We fitted the model to the training set before tuning it.|build a training set;use a separate training set
data leakage|We checked for data leakage before comparing the models.|prevent data leakage;detect data leakage
overfitting|The gap between training and validation accuracy suggested overfitting.|reduce overfitting;signs of overfitting
bias|The survey may contain bias because it was only available online.|introduce bias;detect bias;reduce bias
model drift|The team checked for model drift as new customer patterns emerged.|monitor model drift;detect model drift
carbon footprint|Taking the train can reduce the carbon footprint of this trip.|estimate a carbon footprint;reduce your carbon footprint
water scarcity|The project examines how water scarcity affects small farms.|severe water scarcity;address water scarcity
circular economy|Repair services are one part of a circular economy.|move towards a circular economy;circular economy practices
public health|The council used the data to plan a public health campaign.|public health research;protect public health
side effect|The leaflet explains where to report a possible side effect.|report a side effect;common side effects
life expectancy|The chart compares life expectancy in the two regions.|average life expectancy;increase in life expectancy
social cohesion|The centre supports social cohesion by bringing neighbours together.|promote social cohesion;strengthen social cohesion
social mobility|The study explored how training affects social mobility.|upward social mobility;improve social mobility
equal opportunity|The application process should give candidates an equal opportunity to show their skills.|promote equal opportunity;equal opportunity policy
job security|Workers said they valued job security as much as pay.|improve job security;a lack of job security
transferable skill|Clear writing is a transferable skill in many professions.|develop transferable skills;a transferable skill
profit margin|The retailer’s profit margin fell after shipping costs increased.|maintain a profit margin;raise the profit margin
inflation|High inflation made basic groceries more expensive.|rising inflation;an inflation rate
compulsory education|The report compares the length of compulsory education across several countries.|years of compulsory education;the start of compulsory education
evidence|The report presents evidence that travel times fell after the change.|provide evidence;gather evidence;reliable evidence
hypothesis|We tested the hypothesis with measurements from two independent sites.|test a hypothesis;formulate a hypothesis
correlation|The team found a correlation between delays and heavy rainfall.|strong correlation;identify a correlation
causation|Further research is needed to establish causation.|establish causation;correlation and causation
cultural heritage|The archive protects an important part of the town’s cultural heritage.|protect cultural heritage;local cultural heritage
craftsmanship|The exhibition highlights the craftsmanship involved in making the wooden boats.|fine craftsmanship;traditional craftsmanship
trade barrier|The agreement removed a trade barrier for some agricultural products.|remove a trade barrier;a trade barrier to exports
outsourcing|The manager considered outsourcing the specialist repair work.|outsourcing arrangements;outsourcing of support services
public interest|The editor explained why she believed the story was in the public interest.|in the public interest;serve the public interest
eyewitness account|The report quoted an eyewitness account from a shop owner.|give an eyewitness account;a first-hand eyewitness account
voter turnout|Voter turnout was higher in districts with more polling stations.|high voter turnout;increase voter turnout
public accountability|Publishing the minutes can improve public accountability.|ensure public accountability;strengthen public accountability
urban sprawl|The map shows how urban sprawl changed the land around the station.|control urban sprawl;patterns of urban sprawl
affordable housing|The proposal would add affordable housing near public transport.|provide affordable housing;a shortage of affordable housing
look into|The tutor promised to look into the login problem.|look into a complaint;look into a problem
look forward to|I look forward to meeting the team next week.|look forward to hearing from you;look forward to meeting someone
put off|They put the review off until Monday.|put off a decision;put off a meeting
run out of|We ran out of paper halfway through the workshop.|run out of time;run out of supplies
misleading|The chart was misleading because its axis started at 95 percent.|a misleading impression;misleading information
reliability|We tested the reliability of the readings with a second sensor.|assess reliability;improve reliability
stability|The table compares the stability of three models over time.|long-term stability;financial stability
actually|I thought the room was upstairs, but it was actually on the ground floor.|
currently|I am currently studying for an English exam.|
eventually|After two weeks of practice, I eventually understood how the tool worked.|
possibly|Could we possibly meet on Friday instead?|
sensible|It seems sensible to check the measurements again before publishing.|a sensible decision;a sensible approach
sensitive|This system contains sensitive personal information.|sensitive data;a sensitive subject
sympathetic|My tutor was sympathetic when I explained why I needed more time.|sympathetic to a concern;a sympathetic listener
deception|The investigation found evidence of deliberate deception.|deliberate deception;uncover deception
agenda|Budget planning is the first item on tomorrow’s agenda.|on the agenda;set the agenda
take into account|The report takes into account differences in sample size.|take costs into account;take feedback into account
give rise to|The change could give rise to unexpected delays.|give rise to concerns;give rise to difficulties
account for|Travel costs accounted for most of the increase in spending.|account for a share;account for differences
percentage point|The share rose from 30% to 35%, an increase of five percentage points.|a percentage-point increase;a gap of five percentage points
level off|Demand levelled off after three months of rapid growth.|level off at 50 percent;prices level off
draw a conclusion|It is too early to draw a conclusion from just five interviews.|draw a firm conclusion;draw a conclusion from the results
on balance|On balance, the advantages are stronger when students receive clear guidance.|
`;

const detailsByWord = Object.fromEntries(examples.trim().split('\n').map(line => {
  const [en, example, collocations] = line.split('|');
  return [en, { example, ...(collocations ? { collocations: collocations.split(';') } : {}) }];
}));

// British pronunciation checked against the corresponding Cambridge Dictionary headword.
const verifiedPronunciation = {
  afford: '/əˈfɔːd/',
  bias: '/ˈbaɪ.əs/',
  coworker: '/ˈkəʊˌwɜː.kə(r)/',
  dataset: '/ˈdeɪ.tə.set/',
  deadline: '/ˈded.laɪn/',
  evidence: '/ˈev.ɪ.dəns/',
  fare: '/feə(r)/',
  receipt: '/rɪˈsiːt/',
  refund: '/ˈriː.fʌnd/',
  reliable: '/rɪˈlaɪ.ə.bəl/',
  shy: '/ʃaɪ/',
};

const lexicon = {
  'in advance': { synonyms: ['beforehand', 'ahead of time'], antonyms: ['at the last minute'] },
  'on purpose': { synonyms: ['intentionally', 'deliberately'], antonyms: ['accidentally', 'by mistake'] },
  'spare time': { synonyms: ['free time', 'leisure time'] },
  'take turns': { synonyms: ['alternate', 'go one at a time'] },
  breeze: { synonyms: ['light wind'] },
  'budget-friendly': { synonyms: ['reasonably priced', 'affordable'] },
  afford: { synonyms: ['be able to pay for', 'have enough money for'] },
  receipt: { synonyms: ['proof of payment', 'sales slip'] },
  refund: { synonyms: ['repayment', 'money back'] },
  fare: { synonyms: ['ticket price'] },
  reliable: { synonyms: ['dependable', 'trustworthy'], antonyms: ['unreliable', 'undependable'] },
  shy: { synonyms: ['timid', 'reserved'], antonyms: ['outgoing'] },
  outgoing: { synonyms: ['sociable'], antonyms: ['shy', 'reserved'] },
  coworker: { synonyms: ['colleague', 'workmate'] },
  'look into': { synonyms: ['investigate', 'examine'] },
  'come across': { synonyms: ['find by chance', 'encounter unexpectedly'] },
  'put off': { synonyms: ['postpone', 'delay'], antonyms: ['bring forward'] },
  'call off': { synonyms: ['cancel'] },
  'figure out': { synonyms: ['work out', 'understand'] },
  rise: { synonyms: ['increase', 'climb'], antonyms: ['fall', 'decline'] },
  fall: { synonyms: ['drop', 'decrease'], antonyms: ['rise', 'increase'] },
  thrilled: { synonyms: ['delighted'], antonyms: ['disappointed'] },
  deadline: { synonyms: ['due date', 'cut-off time'] },
  bias: { synonyms: ['systematic distortion', 'systematic error'] },
  evidence: { synonyms: ['supporting information', 'documentation'] },
  outlier: { synonyms: ['atypical observation', 'extreme value'] },
  'data visualisation': { synonyms: ['visual representation of data'] },
  'target variable': { synonyms: ['outcome variable', 'response variable'] },
  'public accountability': { synonyms: ['answerability to the public'] },
  'cross-border trade': { synonyms: ['transnational trade'] },
  'reach a peak': { synonyms: ['peak', 'reach a high point'], antonyms: ['reach a low point'] },
  'remain stable': { synonyms: ['stay steady', 'remain unchanged'] },
  fluctuate: { synonyms: ['vary', 'oscillate'] },
  'give rise to': { synonyms: ['cause', 'lead to'] },
  'result in': { synonyms: ['lead to', 'bring about'] },
  'in other words': { synonyms: ['put another way', 'that is to say'] },
  'by contrast': { synonyms: ['in contrast', 'conversely'] },
  'on balance': { synonyms: ['all things considered', 'overall'] },
  'take into account': { synonyms: ['consider', 'bear in mind'] },
  'to some extent': { synonyms: ['partly', 'to a degree'] },
};

export const vocabulary = groups.flatMap(([category, level, lines]) =>
  lines.trim().split('\n').map(line => {
    const [en, fr, code, definition] = line.split('|');
    return {
      en, fr, category, level, pos: partOfSpeech[code], definition,
      ...detailsByWord[en],
      ...lexicon[en],
      ...(verifiedPronunciation[en] ? {
        ipa: verifiedPronunciation[en],
        ipaSource: `https://dictionary.cambridge.org/pronunciation/english/${en}`,
      } : {}),
    };
  }),
);

export const categories = [...new Set(vocabulary.map(entry => entry.category))];
