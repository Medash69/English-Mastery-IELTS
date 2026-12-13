import {bi} from './content/maps.js';
import {escape,button,note} from './ui.js';
import {grade} from './learning.js';

const next = {
 listening:['hotel-notes-paraphrasing','#ielts/listening/0','Avant l’écoute, prédis le type de réponse. Réécoute le passage manqué et note le mot qui confirme la réponse finale.','Predict the answer type, replay the missed passage and write down the word that confirms the final answer.'],
 reading:['c1-critical-reading','#ielts/reading/0','Retrouve la phrase qui justifie chaque réponse. Pour Not Given, identifie précisément le détail absent.','Find the sentence supporting each answer. For Not Given, identify exactly which detail is missing.'],
 writing:['map-descriptions','#ielts/writing/0','Réécris ta vue d’ensemble puis vérifie chaque comparaison sur le support. Passe ensuite à une production chronométrée.','Rewrite the overview and verify each comparison against the source. Then try a timed writing task.'],
 speaking:['c1-speaking-register','#ielts/speaking/0','Enregistre une deuxième réponse. Développe une idée avec une raison et un exemple précis, puis vérifie les mots accentués.','Record a second response. Develop one idea with a reason and a specific example, then check word stress.'],
 grammar:['sentence-order','#exercise/sentence-order/1','Repère le sujet, le groupe verbal et le complément dans trois phrases, puis corrige ta série.','Identify the subject, verb group and complement in three sentences, then mark your practice set.'],
 verbs:['past-simple','#exercise/past-simple/1','Souligne le repère temporel avant de choisir le temps. Transforme la même phrase au passé et au présent.','Underline the time reference before choosing a tense. Rewrite the same sentence in the past and present.'],
 vocabulary:['c1-lexical-precision','#vocabulary','Réutilise les mots manqués dans une phrase et révise-les avec les flashcards.','Use the missed words in sentences and review them with flashcards.']
};
const formats={
  completion:['Textes à trous','Gap completion','Anticipe le type de mot attendu, puis vérifie le pluriel et la limite de mots.','Predict the missing word type, then check plural endings and the word limit.'],
  choice:['Choix multiples','Multiple choice','Repère ce qui distingue les options. Identifie le détail qui permet d’éliminer chaque distracteur.','Identify what distinguishes the options and the detail that rules out each distractor.'],
  matching:['Appariement','Matching','Associe chaque option à une idée distincte, puis retrouve sa reformulation dans le document.','Attach a distinct idea to each option and find its paraphrase in the source.'],
  claims:['Vrai, faux ou absent','Identifying claims','Distingue une contradiction explicite d’un détail que le texte ne précise jamais.','Distinguish an explicit contradiction from a detail the text never states.'],
  map:['Repérage sur un plan','Map labelling','Repère le départ et l’orientation. Suis le trajet au doigt et vérifie gauche et droite à chaque changement de direction.','Identify the starting point and orientation. Trace the route and check left and right at each turn.']
};
export const groupName=g=>formats[g.format]?bi(...formats[g.format].slice(0,2)):g.name;
const criterionPractice={
  'Coherence and cohesion':['c1-concession-cohesion','Donne une fonction à chaque paragraphe. Remplace un connecteur vague par le lien logique exact.','Give each paragraph a purpose. Replace a vague connector with the precise logical relationship.'],
  'Lexical resource':['c1-lexical-precision','Relève trois mots répétés et cherche une reformulation naturelle dans leur contexte.','Pick three repeated words and find natural paraphrases in context.'],
  'Grammatical range and accuracy':['relative-clauses','Réécris deux phrases simples en une relative, puis vérifie que chaque verbe s’accorde avec son sujet.','Join two simple sentences with a relative clause. Check each verb against its subject.'],
  'Pronunciation':['pronunciation-basics','Réécoute vingt secondes et repère un mot difficile à comprendre. Vérifie son accent tonique et réenregistre la phrase.','Replay twenty seconds and identify an unclear word. Check its stress and record the sentence again.'],
  'Fluency and coherence':['c1-speaking-register','Développe une réponse dans cet ordre : idée, raison, exemple. Chronomètre une seconde prise de parole.','Develop one answer with a point, reason and example. Time a second recording.']
};
export function priorities(groups) {
  const ranked=groups.filter(g=>g.total>0 && next[g.skill]).slice().sort((a,b)=>a.correct/a.total-b.correct/b.total);
  if(!ranked.length) return '';
  const weak=ranked.filter(g=>g.correct<g.total);
  if(!weak.length) return '<section class="panel flow mt"><h2>'+bi('Passer à une épreuve complète','Move on to a full paper')+'</h2><p>'+
    bi('Tu as atteint tous les objectifs mesurés ici. Vérifie maintenant que tu gardes cette précision en temps limité sur un autre sujet.','You met every target measured here. Check whether you can maintain this accuracy on another timed paper.')+'</p>'+
    button('Examens blancs','#mock','primary')+'</section>';
  return '<section class="panel flow mt"><h2>'+bi('Ton parcours après ce test','Your next steps')+'</h2>'+
    weak.slice(0,3).map(g=>{
      const [lesson,test,fr,en]=next[g.skill], criterion=criterionPractice[g.name];
      const id=g.format==='map'?'directions-and-texts':criterion?.[0] || g.lesson || lesson;
      const advice=criterion?bi(...criterion.slice(1)):formats[g.format]?bi(...formats[g.format].slice(2)):bi(fr,en);
      return '<article><h3>'+escape(groupName(g))+' · '+note(grade(g))+'</h3><p>'+advice+'</p><div class="row">'+
        button(bi('Relire le cours','Study the lesson'),'#lesson/'+id)+button(bi('Faire l’exercice conseillé','Try the suggested exercise'),g.lesson || g.format==='map'?'#exercise/'+id+'/1':test,'primary')+'</div></article>';
    }).join('')+'</section>';
}
export function rubric(mode){
  return (mode==='writing'?[
    ['Task achievement / response','Je réponds à toutes les consignes avec des détails pertinents.','I address every part of the task with relevant details.'],
    ['Coherence and cohesion','Chaque paragraphe a une idée centrale et les références sont claires.','Each paragraph has a clear focus and references are easy to follow.'],
    ['Lexical resource','Mes mots décrivent précisément les faits, avec des associations naturelles.','I use precise words and natural collocations.'],
    ['Grammatical range and accuracy','Je varie les structures en contrôlant les accords et les temps.','I vary sentence structures and control agreement and tense.']
  ]:[
    ['Fluency and coherence','Je développe une idée sans longues pauses et le fil reste clair.','I develop an idea without long pauses and the listener can follow.'],
    ['Lexical resource','Je peux reformuler un mot et illustrer mes idées avec précision.','I can paraphrase unfamiliar words and illustrate ideas precisely.'],
    ['Grammatical range and accuracy','Je combine des propositions et situe clairement les événements.','I combine clauses and place events clearly in time.'],
    ['Pronunciation','En réécoutant, je comprends les mots et les syllabes accentuées.','On playback, words and stressed syllables are intelligible.']
  ]).map(([name,fr,en])=>({name,description:bi(fr,en)}));
}
export function ratingFields(mode,prefix,values={}){
  return '<fieldset class="panel flow"><legend>'+bi('Autoévaluation de ta production','Self-assessment of your response')+'</legend><p>'+bi('Pour chaque critère, repère un exemple dans ta réponse. Le score obtenu est une note de travail sur 10.','Find evidence in your response for each criterion. The resulting practice score is out of 10.')+'</p>'+
    rubric(mode).map(({name,description},i)=>{
      const field=prefix+i;
      return '<label class="field">'+escape(name)+' · '+escape(description)+'<select name="'+field+'" required><option value="">—</option>'+
        [bi('Pas encore démontré','Not yet demonstrated'),bi('Parfois','Sometimes'),bi('De façon régulière','Consistently')].map((label,v)=>'<option value="'+v+'"'+(String(values[field])===String(v)?' selected':'')+'>'+label+'</option>').join('')+'</select></label>';
    }).join('')+'</fieldset>';
}
export function ratedGroups(mode,prefix,values){
  return rubric(mode).map(({name},i)=>({name,skill:mode,correct:Number(values[prefix+i] || 0),total:2}));
}
export const groupScores = groups=>groups.map(g=>'<div class="list-row"><strong>'+escape(groupName(g))+'</strong><span>'+note(grade(g))+'</span></div>').join('');
