import {answer, grade} from './learning.js';
import * as state from './state.js';
import {lessonById, moduleLessons, studyTypes, studyDescriptions, lessonStats} from './curriculum.js';
import {escape, title, note, pill, meter, button, action, empty, toast} from './ui.js';
import {vocabulary} from './content/vocabulary.js';
import {getLanguage,localizedPrompt} from './i18n.js';
import {bi,mapVisual} from './content/maps.js';
import {priorities} from './coaching.js';

export const standardAnswer = item => String(item[1]).split('|')[0];
const localizedQuiz = item => getLanguage()==='en' ? item[6] : null;
const shownAnswer = (item,value) => localizedQuiz(item)?.choices?.[value] || value;
const shownReason = item => localizedQuiz(item)?.reason || item[2];
const shownPrompt = item => localizedQuiz(item)?.prompt || localizedPrompt(item[0],item[1]);
export function multiple(item) {
  return Array.isArray(item[3]) && item[3].length > 1 && item[3].includes(item[1]);
}
function permute(list, seed) {
  return list.map((item,index)=>({item, rank:(seed * (index + 5) + index * index * 29) % 19}))
    .sort((a,b)=>a.rank-b.rank).map(({item})=>item);
}
export function questionView(item, index, value = '', isChoice = multiple(item), individual = false, number = index + 1) {
  const key = 'q' + index;
  const input = isChoice ? '<div class="choices">'+permute(item[3],index+3).map(option =>
    '<label class="choice"><input type="radio" name="'+key+'" value="'+escape(option)+'"'+(value === option ? ' checked' : '')+'><span lang="en">'+escape(shownAnswer(item,option))+'</span></label>'
  ).join('')+'</div>' :
    '<input name="'+key+'" value="'+escape(value)+'" aria-label="Réponse à la question '+number+'" placeholder="Ta réponse" autocomplete="off" spellcheck="false">';
  return '<fieldset class="question panel" data-question="'+index+'"><legend>Question '+number+'</legend><p lang="en">'+escape(shownPrompt(item))+'</p>'+
    input+(individual ? '<button class="button secondary mt" type="button" data-check="'+index+'">Corriger</button>' : '')+
    '<div data-feedback="'+index+'" aria-live="polite" hidden></div></fieldset>';
}
export const evaluate = (item,value,choice=multiple(item)) => answer(value,item[1],item[3] || [],choice);

export function feedback(item, value, ok, context) {
  const base = '<p class="row"><strong>'+(ok ? 'Bonne réponse' : !value ? 'Sans réponse' : multiple(item) ? 'À revoir' : 'À comparer au corrigé')+'</strong>'+
    (context ? pill(ok?'+1 point':'0 point',ok?'green':'neutral') : '')+'</p>'+
    '<p>Ta réponse <strong lang="en" data-i18n-ignore>'+escape(shownAnswer(item,value) || '—')+'</strong> · Corrigé <strong lang="en">'+escape(shownAnswer(item,standardAnswer(item)))+'</strong></p>'+
    '<p>'+escape(shownReason(item))+'</p>';
  const comparisons = context && multiple(item) ? '<details><summary>Comparer les options</summary><div>'+item[3].map(option =>
    '<p><strong lang="en">'+escape(option)+'</strong> — '+(option===item[1] ? escape(shownReason(item)) :
      escape(item[5]?.[option] || 'Dans cette phrase, cette forme ne suit pas la construction attendue. Repère la structure de l’exemple et relis la règle.'))+'</p>'
  ).join('')+'</div></details>' : '';
  const help = context ? '<details><summary>Je ne comprends pas</summary><p>'+escape(context.hint)+'</p><p lang="en">'+
    escape(context.examples[(context.examples.length - 1)][0])+'</p><p>'+escape(context.examples.at(-1)[2])+
    '</p><p><a href="#lesson/'+context.id+'">Revoir '+escape(context.title)+'</a></p></details>' : '';
  return '<div class="feedback" data-ok="'+ok+'">'+base+(item[4] ? '<p><strong>Indice dans le document</strong> '+escape(item[4])+'</p>' : '')+comparisons+help+'</div>';
}

function correctionSummary(result, lesson, index) {
  const stats = lessonStats(lesson).sets[lesson.id+':'+index];
  return '<div class="result flow" tabindex="-1" id="exercise-result"><h2>Résultat de la série</h2><strong>'+
    note(grade(result))+'</strong> · '+result.correct+' bonnes réponses sur '+result.total+
    '<p class="meta">Première '+note(stats.first)+' · Dernière '+note(stats.latest)+' · Meilleure '+note(stats.best)+'</p>'+
    '<div class="row">'+action('Refaire la série','data-retry','secondary')+
    (index < 2 ? button('Série suivante','#exercise/'+lesson.id+'/'+(index+1),'primary') : button('Revenir au cours','#lesson/'+lesson.id,'primary'))+'</div></div>';
}
export function exercisePage(lesson, index) {
  const items = lesson.exercises[index];
  const key = 'exercise:' + lesson.id + ':' + index;
  const draft = state.latest('draft',key);
  const stats = lessonStats(lesson).sets[lesson.id+':'+index];
  return title(lesson.title,studyTypes[index],studyDescriptions[index])+
    '<section class="exercise"><div class="row spaced meta">'+button('Revenir au cours','#lesson/'+lesson.id)+
    '<span>Série '+(index+1)+' sur 3 · Dernière note '+note(stats.latest)+'</span></div>'+
    '<div id="series-progress" class="meta mt">0 / '+items.length+' réponses corrigées</div><p class="meta">Chaque bonne réponse vaut 1 point.</p><div id="series-result"></div>'+
    (lesson.id==='map-descriptions'?mapVisual():'')+
    '<form id="series-form" class="mt">'+items.map((item,q)=>questionView(item,q,draft?.values?.[q],index===0,true)).join('')+
    '<button class="button primary" type="submit" data-submit-series>Corriger les réponses restantes</button></form></section>';
}
export function mountExercise(root,lesson,index,rerender) {
  const form = root.querySelector('#series-form');
  const items = lesson.exercises[index];
  const key = 'exercise:' + lesson.id + ':' + index;
  const draft = state.latest('draft',key) || {};
  const reviewed = new Map();
  const started = Date.now();
  const value = number => new FormData(form).get('q'+number)?.trim() || '';
  function updateDraft() {
    state.record('draft',{key,values:items.map((_,q)=>value(q) || reviewed.get(q)?.value || ''),reviewed:[...reviewed.keys()]});
  }
  function reveal(q, response) {
    const item = items[q];
    const ok = evaluate(item,response,index===0);
    reviewed.set(q,{value:response,ok,index:q,point:Number(ok),prompt:item[0],expected:standardAnswer(item),reason:item[2]});
    const node = form.querySelector('[data-feedback="'+q+'"]');
    node.innerHTML = feedback(item,response,ok,lesson);
    node.hidden = false;
    node.closest('fieldset').querySelector('button').disabled = true;
    node.closest('fieldset').querySelectorAll('input').forEach(input => { input.disabled = true; });
    root.querySelector('#series-progress').textContent = reviewed.size+' / '+items.length+' réponses corrigées';
  }
  function finish() {
    const responses = [...reviewed.values()].sort((a,b)=>a.index-b.index);
    const data = {scope:'grammar',key:lesson.id+':'+index,lesson:lesson.id,module:lesson.module,
      type:studyTypes[index],correct:responses.filter(item=>item.ok).length,total:items.length,responses,
      seconds:Math.round((Date.now()-started)/1000)};
    state.record('attempt',data);
    state.record('draft',{key,values:[],reviewed:[]});
    form.querySelector('[data-submit-series]').hidden = true;
    const result = root.querySelector('#series-result');
    result.innerHTML = correctionSummary(data,lesson,index);
    result.querySelector('#exercise-result').focus();
    result.querySelector('[data-retry]').addEventListener('click',rerender);
  }
  for (const q of draft.reviewed || []) {
    if (Number.isInteger(q) && items[q] && (draft.values?.[q] || '') !== '') reveal(q,draft.values[q]);
  }
  form.addEventListener('change',updateDraft);
  form.addEventListener('click',event=>{
    const check = event.target.closest('[data-check]');
    if (!check || check.disabled) return;
    const q = Number(check.dataset.check);
    const response = value(q);
    if (!response) {
      form.querySelector('[name=q'+q+']').focus();
      return;
    }
    reveal(q,response);
    if (reviewed.size === items.length) finish();
    else updateDraft();
  });
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if (reviewed.size === items.length) return;
    for (let q=0;q<items.length;q++) {
      if (!reviewed.has(q) && !value(q)) {
        const input = form.querySelector('[name=q'+q+']');
        input.focus();
        input.closest('fieldset').scrollIntoView({block:'center',behavior:'smooth'});
        return;
      }
    }
    for (let q=0;q<items.length;q++) if (!reviewed.has(q)) reveal(q,value(q));
    finish();
  });
}

const spelling = [
  ['The train ___ was late. (timetable / time table / timeble)','timetable','Timetable s’écrit en un mot.',['timeble','timetable','time table']],
  ['The team found a quiet place to work. We had no ___ finding it.','difficulty','Difficulty contient deux f, un c et se termine par -ty.',['dificulty','difficulty','difficulity']],
  ['Please check your university ___.','address','Address s’écrit avec deux d.',['adress','addres','address']],
  ['I am writing to ___ your offer.','accept','Accept signifie accepter. Except signifie sauf.',['except','accept','acsept']],
  ['There is a ___ train at 8:20 each morning.','separate','Separate contient la suite sep-a-rate.',['seperate','separate','seperrate']],
  ['The report will be ready ___ morning.','tomorrow','Tomorrow prend un m et deux r.',['tommorow','tomorrow','tomorow']],
  ['I ___ the information yesterday.','received','Dans receive, le e précède le i après c.',['recieved','receved','received']],
  ['The group made a useful ___.','decision','Decision se termine par -sion.',['decission','decision','desicion']]
];
const readingText = 'When a university in Northbridge introduced a night shuttle, it expected students to use it mainly during exams. In the first month, however, the busiest trips were on ordinary Tuesdays. A survey found that many passengers worked at the hospital and finished after midnight. The service had two routes and was free with a student card. In April one route was extended to the public library, but the fare did not change. The trial also showed that lighting at two stops was poor. The university installed lamps, then asked users to rate how safe they felt. More people reported feeling safe, though the study did not measure actual crime. The shuttle will continue through June. In July the council will decide whether to pay for a second year.';
const reading = [
  ['When did the university originally expect most demand?','during exams','La première phrase indique l’attente initiale.',['during exams','on Tuesdays','in June'],'it expected students to use it mainly during exams'],
  ['Who used the service after finishing a shift?','hospital workers','Le sondage décrit des passagers travaillant à l’hôpital.',['librarians','hospital workers','bus drivers'],'many passengers worked at the hospital'],
  ['What did a student show to travel for free?','student card','Les détenteurs d’une carte étudiante voyagent gratuitement.',null,'was free with a student card'],
  ['Where did the extended route go?','the public library|public library','La prolongation d’avril allait à la bibliothèque.',null,'one route was extended to the public library'],
  ['Did the fare increase in April?','No','Le prix n’a pas changé.',['Yes','No','Not given'],'the fare did not change'],
  ['The lamps made passengers report feeling safer.','True','Le passage traite explicitement du sentiment de sécurité.',['True','False','Not given'],'More people reported feeling safe'],
  ['After the lamps were installed, actual crime fell.','Not given','Le texte signale que la criminalité réelle n’a pas été mesurée.',['True','False','Not given'],'the study did not measure actual crime'],
  ['Who will make the decision about the second year?','the council|council','Le conseil doit prendre la décision en juillet.',null,'the council will decide whether to pay']
];

function fromModules(ids,count) {
  const items = ids.flatMap(moduleLessons);
  return Array.from({length: count},(_,index)=>{
    const lesson = items[index % items.length];
    return {lesson:lesson.id,item:lesson.exercises[0][(Math.floor(index/items.length)+1)%5]};
  });
}
function vocabularyDiagnostic() {
  const tested = ['receipt','fare','reliable','afford','refund','deadline','bias','look into','in advance','coworker','evidence','shy'];
  const alternate = ['rendez-vous','information publique','tapis','prendre le bus','sable','leçon','verre','dortoir','également','tasse','gris','aucune'];
  const englishAlternate = ['an arranged meeting','information available to everyone','a woven floor covering','travel by bus','small grains of rock','a period of teaching','a drinking container','a shared sleeping room','also or in addition','a small cup','a colour between black and white','not any'];
  const pool = tested.map(term=>vocabulary.find(word=>word.en === term)).filter(Boolean);
  for (const word of vocabulary) if (pool.length < 12 && !pool.includes(word)) pool.push(word);
  return pool.map((word,index)=>{
    const other = (index+4)%alternate.length;
    return {item:['What does “'+word.en+'” mean in French?',word.fr,'Cette expression signifie « '+word.fr+' » dans son sens principal.',
      [word.fr,alternate[index],alternate[other]],null,null,{
        prompt:'Which definition matches “'+word.en+'”?',
        reason:'Meaning of '+word.en+': '+word.definition+'.',
        choices:{[word.fr]:word.definition,[alternate[index]]:englishAlternate[index],[alternate[other]]:englishAlternate[other]}
      }]};
  });
}
const advancedGrammarDiagnostic = [
  ['___ I known that the venue had changed, I would have left earlier.','Had','Had + sujet + participe remplace if + past perfect.',['Had','Were','Should']],
  ['Rarely ___ the archive receive a request this detailed.','does','Après rarely en tête, la principale s’inverse. Archive prend does.',['it does','does','is']],
  ['The panel recommended that the protocol ___ revised before publication.','be','Le subjonctif mandatif anglais utilise la base be après recommend that.',['be','was','having been']],
  ['Advanced concession: ___ I respect the original design, I would simplify the controls.','Much as','Much as signifie ici although et introduit bien une concession.',[' much of','As much','Much as']],
  ['___ the full transcript, the researcher noticed an error in the summary. (The reading was completed first.)','Having read','Having + participe souligne que la lecture était achevée avant l’observation.',['Having read','To have been read','Being read']],
  ['It’s high time we ___ a backup for the interviews.','made','La forme passée après high time marque une action attendue maintenant.',['make','made','had make']],
  ['No sooner had the alarm sounded ___ everyone left the building.','than','No sooner s’associe à than. Hardly s’associe en général à when.',['when','then','than']],
  ['The longer the delay, ___ the risk of missing the connection.','the greater','Le comparatif corrélatif reprend the devant le deuxième comparatif.',['more greater','the greater','the greatest']],
  ['The interviewer asked her whether she ___ the raw data before the call.','had processed','Dans ce récit, le past perfect marque un traitement antérieur à l’entretien.',['has processing','had processed','would had processed']],
  ['Choose the cautious conclusion from a small observational study.','The findings suggest a possible association.','Suggest et possible limitent la portée de la conclusion.',['The findings prove universal causation.','The findings suggest a possible association.','The association must hold everywhere.']]
];
const criticalText = 'Mira’s team added a “most useful” sort to a public advice forum. After a month, posts in the first three positions received twice as many clicks as before. The team initially called this a sign that visitors had found better advice. A follow-up trial changed the order randomly for half of new visitors. For that group, the posts placed at the top again drew more clicks, even when staff had rated the advice as weaker. The trial suggests that position helped determine what visitors opened. It leaves two questions unresolved: whether readers followed the advice and whether later decisions improved. The report recommends showing publication dates beside rankings while a longer trial measures decisions and outcomes.';
const criticalQuestions = [
  ['What motivated the first claim that advice had improved?','a rise in clicks on top posts','La première interprétation part d’une hausse de clics, sans mesure de qualité.',['staff reviewed every advice post','a rise in clicks on top posts','more users followed the advice']],
  ['What did the follow-up trial change for some visitors?','the order of posts','L’équipe a rendu aléatoire l’ordre affiché pour une partie des visiteurs.',['the publication dates','the staff ratings','the order of posts']],
  ['Staff gave the randomly promoted posts higher quality ratings.','False','Des articles ont reçu des clics en haut même avec un avis moins favorable du personnel.',['True','False','Not Given']],
  ['Visitors who clicked the higher posts followed the advice more often.','Not Given','L’article indique que le comportement après le clic reste inconnu.',['True','False','Not Given']],
  ['Which distinction is central to the passage?','clicking versus getting better advice','Le résultat décrit un effet d’exposition. La qualité et le bénéfice demandent des mesures distinctes.',['older versus younger users','clicking versus getting better advice','publishing versus deleting posts']],
  ['The phrase “helped determine” presents position as ___.','one contributing factor','Cette formulation prudente laisse la place à d’autres causes.',['a guaranteed outcome','an irrelevant feature','one contributing factor']],
  ['What did the report recommend displaying beside rankings?','publication dates','Les dates de publication complètent le classement selon la recommandation.',['publication dates','user passwords','staff salaries']],
  ['Did the longer trial already demonstrate improved decisions?','No','Le rapport présente cette étude comme un travail à venir.',['Yes','No','Not Given']],
  ['Which heading best fits the whole passage?','Why clicks alone can mislead','Le passage confronte un signal de visibilité à l’absence de données sur les effets.',['How to write advice faster','Why clicks alone can mislead','How staff rankings were calculated']],
  ['What is one outcome the longer trial should track?','decisions','Le rapport veut mesurer les décisions réelles ainsi que les résultats de ces décisions.',['positions on the screen','staff publication dates','decisions']]
];
const group = (label,items,text) => ({label,items,text});
function skillRadar(groups) {
  if (groups.length<3 || groups.some(item=>!item || !(item.total>0))) return '';
  const point = (index,ratio) => {
    const theta = index / groups.length * Math.PI * 2 - Math.PI/2;
    return [100+74*ratio*Math.cos(theta),100+74*ratio*Math.sin(theta)];
  };
  const points = ratios=>groups.map((_,index)=>point(index,ratios(index)).join(',')).join(' ');
  const rings = [.25,.5,.75,1].map(ratio=>'<polygon points="'+points(()=>ratio)+'" fill="none" stroke="var(--line)"/>').join('');
  const nodes = groups.map((_,index)=>{
    const [scaleX,scaleY] = point(index,1);
    const [tx,ty] = point(index,1.24);
    return '<line x1="100" y1="100" x2="'+scaleX+'" y2="'+scaleY+'" stroke="var(--line)"/>'+
      '<text x="'+tx+'" y="'+ty+'" text-anchor="middle" dominant-baseline="central">'+(index+1)+'</text>';
  }).join('');
  return '<svg class="radar" viewBox="0 0 200 200" role="img" aria-label="Radar des notes sur 10. Le détail par compétence figure à côté.">'+
    rings+nodes+'<polygon points="'+points(index=>groups[index].correct/groups[index].total)+'" fill="#a57cf54a" stroke="currentColor" stroke-width="2"/>'+
    groups.map((item,index)=>{const [x,y] = point(index,item.correct/item.total);return '<circle cx="'+x+'" cy="'+y+'" r="2.6"/>';}).join('')+'</svg>';
}
const placementGrammar=[
  ['I ___ a student.','am','be-have-do','Le sujet I prend am.','I takes am.','is','are'],
  ['There ___ two trains at the station.','are','there-demonstratives','Deux trains forment un sujet pluriel.','Two trains is plural.','is','be'],
  ['My sister works here. ___ takes the bus.','She','pronoun-forms','She reprend my sister comme sujet.','She refers back to my sister as subject.','Her','Hers'],
  ['___ you like coffee?','Do','yes-no-questions','Une question au présent simple prend do avec you.','Use do with you for a present simple question.','Are','Does'],
  ['I have lived here ___ 2021.','since','present-perfect-simple','Since introduit le point de départ.','Since introduces the starting point.','for','during'],
  ['We postponed ___ the survey until June.','publishing','ing-infinitive','Postpone est suivi de la forme en -ing.','Postpone takes an -ing complement.','publish','to publish'],
  ['If the site were closer, more people ___ on foot.','would come','second-conditional','Une condition imaginaire au présent prend would + base dans le résultat.','An imagined present condition takes would plus the base form in the result.','will coming','had came'],
  ['The bridge ___ in 1995.','was built','passive-voice','Le pont reçoit l’action à une date passée.','The bridge receives the action at a finished past time.','is building','has built'],
  ['Only after the trial ended ___ the cost.','did we understand','c1-emphatic-inversion','Only after en tête déclenche l’inversion dans la principale.','Fronted only after triggers inversion in the main clause.','we understood','we did understood'],
  ['The board requested that the report ___ revised.','be','c1-formal-directives','Après une demande formelle, le subjonctif emploie be.','A formal mandative subjunctive uses the base form be.','being','to be'],
  ['Which claim is justified by a small survey?','The responses suggest a local preference.','c1-hedging','Suggest limite la conclusion aux réponses observées.','Suggest limits the claim to the observed evidence.','Everyone prefers the new route.','This proves what all residents need.'],
  ['___ the season was unusually wet, the comparison needs qualification.','Given that','c1-concession-cohesion','Given that introduit un fait à prendre en compte.','Given that introduces a fact that qualifies the interpretation.','Despite of','In spite that']
];
export function diagnosticGroups(version=3) {
  const basics = [
    group('Grammaire',fromModules(['modals','advanced','quantity','conditionals','adjectives','patterns'],12)),
    group('Conjugaison',fromModules(['present','past','future','conjugation'],12)),
    group('Vocabulaire',vocabularyDiagnostic()),
    group('Construction des phrases',fromModules(['basics','questions','connectors'],12)),
    group('Prépositions',fromModules(['prepositions'],8)),
    group('Articles',fromModules(['articles'],8)),
    group('Orthographe',spelling.map(item=>({item}))),
    group('Compréhension écrite',reading.map(item=>({item})),readingText)
  ];
  if (version===1) return basics;
  if(version>=3)basics[0]=group('Grammaire',placementGrammar.map(([p,a,lesson,fr,en,b,c])=>({lesson,item:[p,a,fr,[a,b,c],null,null,{reason:en}]})));
  return [...basics,
    group('Grammaire et registre B2–C1',advancedGrammarDiagnostic.map((item,index)=>({
      item,lesson:['c1-conditional-inversion','c1-emphatic-inversion','c1-formal-directives','c1-concession-cohesion','c1-participle-clauses','c1-formal-directives','c1-emphatic-inversion','c1-lexical-precision','c1-reporting-time','c1-hedging'][index]
    }))),
    group('Lecture critique B2–C1',criticalQuestions.map(item=>({item,lesson:'c1-critical-reading'})),criticalText)
  ];
}
export function diagnosticPage(section,eventId) {
  const records = state.list('diagnostic');
  const event = eventId ? records.find(item=>item.id===eventId) : records.at(-1);
  const done = event?.data;
  const displayingResult = section==='result' || section==='review';
  const draft = state.latest('draft','diagnostic');
  const version=displayingResult && done ? done.version || 1 : draft?.values?.some(Boolean) ? draft.version || 2 : 3;
  const groups = diagnosticGroups(version);
  const total = groups.reduce((sum,group)=>sum+group.items.length,0);
  const suffix = eventId ? '/'+encodeURIComponent(eventId) : '';
  if (section === 'result' && done) {
    const weak = Object.entries(done.mistakes || {}).filter(([id])=>lessonById.has(id)).sort((a,b)=>b[1]-a[1]).slice(0,6);
    return title('Diagnostic','Tes résultats','Estimation pédagogique sur cet ensemble d’exercices. Le niveau peut varier entre compétences.')+
      '<section class="panel flow"><div class="row spaced"><h2>'+note(grade(done))+'</h2>'+pill(done.level,'purple')+'</div><p>'+done.correct+' bonnes réponses sur '+done.total+'</p>'+
      (Array.isArray(done.groups) ? '<div class="split"><div>'+done.groups.map((item,index)=>'<div class="chart-meter"><strong>'+(index+1)+'. '+escape(item.name)+
        '</strong>'+meter(Math.round(item.correct/item.total*100))+'<span>'+note(grade(item))+'</span></div>').join('')+'</div>'+skillRadar(done.groups)+'</div>' : '')+
      '</section><section class="panel flow mt"><h2>Priorités de révision</h2>'+
      (weak.length ? weak.map(([id,count])=>'<a class="list-row" href="#lesson/'+id+'"><strong>'+escape(lessonById.get(id).title)+'</strong><span>'+count+' erreurs</span></a>').join('') : empty('Aucune priorité grammaticale détectée dans ce test.'))+
      '<div class="row">'+button('Créer mon programme','#plan','primary')+button('Voir les corrections','#diagnostic/review'+suffix)+button('Historique des tests','#tests')+'</div></section>'+
      priorities((done.groups || []).map((g,index)=>({...g,skill:['grammar','verbs','vocabulary','grammar','grammar','grammar','vocabulary','reading','grammar','reading'][index],
        lesson:weak.find(([id])=>groups[index]?.items.some(it=>it.lesson===id))?.[0] ||
          [null,null,null,'sentence-order','place-and-movement','articles-a-an-the-zero',null,null,'c1-hedging','c1-critical-reading'][index]})));
  }
    if (section === 'review' && done && Array.isArray(done.responses)) {
    let offset = 0;
    return title('Diagnostic','Corrections expliquées')+groups.map(group=>{
      const body = group.items.map(({item,lesson})=>{
        const value = done.responses[offset++] || '';
        return '<div class="question panel"><p lang="en">'+escape(shownPrompt(item))+'</p>'+feedback(item,value,evaluate(item,value),lessonById.get(lesson))+'</div>';
      }).join('');
      return '<details><summary>'+escape(group.label)+'</summary>'+body+'</details>';
    }).join('')+'<div class="mt">'+button('Tes résultats','#diagnostic/result'+suffix)+'</div>';
  }
  if (section !== undefined && /^\d+$/.test(section) && Number(section)<groups.length) {
    const group = groups[Number(section)];
    const before = groups.slice(0,Number(section)).reduce((sum,group)=>sum+group.items.length,0);
    return title('Diagnostic · Section '+(Number(section)+1)+' / '+groups.length,group.label,'Choisis ou saisis tes réponses. Le corrigé s’affiche à la fin du test.')+
      '<p class="meta">'+total+' questions au total · '+groups.length+' sections</p>'+meter(Math.round(before/total*100))+(group.text ? '<article lang="en" class="panel mt passage">'+escape(group.text)+'</article>' : '')+
      '<form id="diagnostic-form" class="exercise mt">'+group.items.map(({item},i)=>questionView(item,i,draft?.values?.[before+i],multiple(item),false,before+i+1)).join('')+
      '<div class="row">'+(Number(section)>0 ? button('Section précédente','#diagnostic/'+(Number(section)-1)) : '')+
      '<button class="button primary" type="submit">'+(Number(section)+1<groups.length ? 'Continuer' : 'Soumettre le diagnostic')+'</button></div></form>';
  }
  return title('Point de départ','Test de niveau','Repère les premières notions à travailler et donne un ordre à ton apprentissage.')+
    '<div class="split"><section class="panel flow"><div class="row">'+pill(total+' questions','purple')+pill('≈ 55 min')+pill(groups.length+' sections')+'</div>'+
    '<h2>'+bi('Anglais général · niveaux A, B et C','General English · levels A, B and C')+'</h2><p>Grammaire, conjugaison, vocabulaire, construction des phrases, prépositions, articles, orthographe, compréhension écrite, registre et lecture critique.</p>'+
    '<div class="row">'+button(draft?.values?.some(Boolean) ? 'Reprendre le diagnostic' : 'Commencer le diagnostic','#diagnostic/'+(draft?.section || 0),'primary')+
    (done ? button('Dernier résultat','#diagnostic/result') : '')+'</div></section>'+
    '<section class="panel flow"><div>'+pill('IELTS Academic','purple')+'</div><h2>'+bi('Diagnostic de préparation IELTS','IELTS readiness diagnostic')+'</h2><p>'+bi('Écoute une piste, lis un passage du sujet, décris une carte et prends la parole. Obtiens ton bilan par compétence et tes prochaines révisions.','Listen to a recording, read a passage, describe a map and give a spoken response. Get a skill profile and a study plan.')+'</p><div>'+button('Diagnostic IELTS Academic','#ielts-diagnostic','primary')+'</div></section></div>';
}
export function mountDiagnostic(root,section) {
  const form = root.querySelector('#diagnostic-form');
  if (!form) return;
  const draft=state.latest('draft','diagnostic');
  const version=draft?.values?.some(Boolean)?draft.version || 2:3;
  const groups = diagnosticGroups(version);
  const current = Number(section);
  const group = groups[current];
  const start = groups.slice(0,current).reduce((sum,group)=>sum+group.items.length,0);
  const existing = state.latest('draft','diagnostic')?.values || [];
  function collect() {
    const data = new FormData(form);
    const next = [...existing];
    group.items.forEach((_,index)=>{ next[start + index] = String(data.get('q'+index) || '').trim(); });
    return next;
  }
  form.addEventListener('change',()=>state.record('draft',{key:'diagnostic',version,section: current,values:collect()}));
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const responses = collect();
    const missing = group.items.findIndex((_,i)=>!responses[start+i]);
    if (missing >= 0) {
      form.querySelector('[name=q'+missing+']').focus();
      return;
    }
    if (current+1 < groups.length) {
      state.record('draft',{key:'diagnostic',version,section:current+1,values:responses});
      location.hash = 'diagnostic/'+(current+1);
      return;
    }
    let expected = 0;
    const incomplete = groups.findIndex(group=>{
      const completed = group.items.every((_,index)=>Boolean(responses[expected + index]));
      expected += group.items.length;
      return !completed;
    });
    if (incomplete >= 0) {
      state.record('draft',{key:'diagnostic',version,section:incomplete,values:responses});
      toast('Complète les sections manquantes avant d’obtenir ton diagnostic.');
      location.hash = 'diagnostic/'+incomplete;
      return;
    }
    let offset = 0, correct = 0, total = 0;
    const mistakes = Object.create(null);
    const summary = groups.map(group=>{
      const results = group.items.map(({item,lesson})=>{
        const ok = evaluate(item,responses[offset++]);
        if (!ok && lesson) mistakes[lesson] = (mistakes[lesson] || 0) + 1;
        return ok;
      });
      const right = results.filter(Boolean).length;
      correct += right;
      total += results.length;
      return {name:group.label,total:results.length,correct:right};
    });
    const score = correct/total;
    const advancedScore = summary.slice(-2).reduce((sum,item)=>sum+item.correct,0);
    const basicPoints=groups[0].items.slice(0,4).filter(({item},i)=>evaluate(item,responses[i])).length;
    const level = version>=3 && score<.45 && basicPoints<3 ? 'A1 · fondations à consolider' : score < .45 ? 'Bases A2 à revoir' : score < .65 ? 'B1 en consolidation' : score < .80 ? 'B1 avancé' :
      score >= .90 && advancedScore>=16 ? 'Indices C1 à confirmer à l’oral et à l’écrit' : 'Acquis compatibles avec B2 sur ce test';
    state.record('diagnostic',{key:'diagnostic',version,correct,total,groups:summary,mistakes,responses,level});
    state.record('draft',{key:'diagnostic',section:0,values:[]});
    location.hash = 'diagnostic/result';
  });
}
