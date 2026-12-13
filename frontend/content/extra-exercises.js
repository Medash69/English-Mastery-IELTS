// The first five questions stay in their original order for saved attempts.
const place = [
  [
    ['Leave the parcel ___ reception. (a meeting point)','at','At indique le point d’accueil.',['at','into','along']],
    ['Return the bowls ___ the cupboard. (movement to the interior)','into','Into marque l’entrée dans un espace.',['on','into','over']],
    ['Maya set a coaster ___ the counter. (contact with the flat surface)','on','On situe l’objet en contact avec la surface du comptoir.',['under','on','through']],
    ['The path runs ___ the eastern wall without crossing it.','along','Along signifie suivre la longueur du mur.',['across','onto','along']],
    ['The drone passed ___ the school roof, never touching it. (higher and moving from one side to another)','over','Over indique ici un passage au-dessus.',['over','in','at']]
  ],
  [
    ['Complete with the usual preposition of movement: The technician pushed the cable ___ the narrow opening until it came out on the opposite side.','through','Through indique le passage par une ouverture et la sortie de l’autre côté.'],
    ['Use a single preposition for movement to the top surface: The puppy sprang ___ the sofa and stayed there.','onto','Onto met l’accent sur l’arrivée sur la surface du canapé.'],
    ['Use a single preposition for the point of meeting: Meet the group ___ the main gate, not in the hall.','at','At indique le lieu précis du rendez-vous.'],
    ['Complete with the curved feature as your route: Keep walking ___ the railway line until you reach a footbridge.','along','Along indique un déplacement parallèle à la voie.'],
    ['Show a direction without arrival: He stepped ___ the train, then stopped before reaching it.','towards','Towards donne la direction et laisse l’arrivée ouverte.',['toward']]
  ],
  [
    ['Rewrite only the preposition so this means from one side to the other: The hikers walked along the field to the far side.','The hikers walked across the field to the far side.','Across exprime la traversée d’une surface.'],
    ['Rewrite only the preposition to show a destination inside: I ran in the café to get out of the rain.','I ran into the café to get out of the rain.','Into indique que la personne entre dans le café.'],
    ['Rewrite only the preposition to show motion to the floor surface: The paper slipped on the floor.','The paper slipped onto the floor.','Onto exprime le déplacement qui aboutit sur le sol.'],
    ['Use towards to combine these ideas: The boat headed in the direction of the coast. It turned before reaching it.','The boat headed towards the coast but turned before reaching it.','Towards indique la direction. But introduit le changement de cap.',['The boat headed toward the coast but turned before reaching it.']],
    ['Build a sentence with exactly these chunks: under the bridge / floated / the empty bottle.','The empty bottle floated under the bridge.','L’ordre neutre est sujet + verbe + lieu. Under situe la bouteille sous le pont.']
  ]
];

function targetWord(sentence, reason, index) {
  const tokens = [...sentence.matchAll(/[A-Za-z]+(?:[’'-][A-Za-z]+)*/g)];
  const cited = new Set((reason.match(/[A-Za-z]+(?:[’'-][A-Za-z]+)*/g) || []).map(word=>word.toLowerCase().replaceAll('’',"'")));
  const ignored = /^(a|i|an|le|he|and|the|est|she)$/i;
  const useful = tokens.filter(token=>token[0].length>2 && cited.has(token[0].toLowerCase().replaceAll('’',"'")) && !ignored.test(token[0]));
  if (useful.length) return useful[index % useful.length];
  const choices = tokens.filter(token=>token[0].length>2);
  return choices[(index+1) % choices.length] || tokens[0];
}

function fromExamples(lesson) {
  const sentences = lesson.examples.map(([sentence])=>sentence);
  const recognize = lesson.examples.map(([sentence, , reason], index)=>{
    const choices = [...new Set([sentence,...[1,2,3,4].map(step=>sentences[(index+step)%sentences.length])])].slice(0,3);
    return ['Which sentence matches the rule clue? '+reason, sentence, reason, choices];
  });
  const apply = lesson.examples.map(([sentence, , reason],index)=>{
    const token = targetWord(sentence,reason,index);
    const masked = sentence.slice(0,token.index)+'___'+sentence.slice(token.index+token[0].length);
    return ['Restore the missing word. First letter: '+token[0][0]+'. '+masked, token[0], reason];
  });
  const context = lesson.examples.map(([sentence, , reason])=>{
    const chunks = sentence.trim().split(/\s+/).reverse();
    return ['Reconstruct the sentence. Use all the words: '+chunks.join(' / '), sentence, reason];
  });
  return [recognize,apply,context];
}

export function withFullSeries(lesson) {
  if (lesson.exercises.every(series=>series.length===10)) return lesson;
  const extra = lesson.id==='place-and-movement' ? place : fromExamples(lesson);
  return {...lesson, exercises:lesson.exercises.map((series,index)=>[...series,...extra[index]])};
}
