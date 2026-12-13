import {foundations} from './content/foundations.js';
import {advanced} from './content/advanced.js';
import {communication} from './content/communication.js';
import {c1, additionalSources} from './content/c1.js';
import {modules, sources as baseSources} from './content/catalog.js';
import {withFullSeries} from './content/extra-exercises.js';
import {mapLesson,mapVisual,bi} from './content/maps.js';
import {navigateUnits} from './content/navigate.js';
import {localizedLesson, registerEnglishLessons, tr} from './i18n.js';
import {summarize} from './learning.js';
import * as state from './state.js';
import {escape, note, pct, pill, meter, tile, title, button, action, empty, fold, link, formula} from './ui.js';

export {modules};
export const sources = {...baseSources,...additionalSources,'dreem-maps':['Bourse Dreem · Map Descriptions','local','/api/materials/bd-map-task'],'ielts-map-guide':['IELTS Academic Writing','web','https://ielts.org/take-a-test/preparation-resources/writing-test-resources']};
registerEnglishLessons([...c1,mapLesson]);
const entryLevels = {
  'sentence-order':'A1','pronoun-forms':'A1','be-have-do':'A1','there-demonstratives':'A1','noun-plurals':'A1',
  'present-simple':'A1','imperatives':'A2','yes-no-questions':'A2','wh-questions':'A2','place-and-movement':'A2',
  'present-continuous':'A2','past-simple':'A2','time-prepositions':'A2'
};
const courseReferences = {
  'present-simple':['capture'],
  'present-perfect-simple':['unit-6','bbc-present-perfect'],
  'irregular-verbs':['cambridge-verbs'],
  'mixed-conditionals':['bbc-mixed'],
  'ing-infinitive':['unit-4'],
  'articles-a-an-the-zero':['unit-5','homework'],
  'comparatives-superlatives-degree':['unit-6'],
  'adjective-order-ed-ing':['unit-5','unit-7','homework'],
  'place-and-movement':['unit-2','unit-3'],
  'relative-clauses':['unit-2'],
  'negative-adverbial-inversion':['bc-inversion'],
  'hardly-scarcely-no-sooner':['bc-inversion','cambridge-sooner'],
  'connectors-reasons-evidence':['unit-5','homework']
};
export const lessons = [...foundations,...advanced,...communication,...c1,mapLesson].map(lesson=>({
  ...lesson,level:entryLevels[lesson.id] || lesson.level,source:[...new Set([...lesson.source,...(courseReferences[lesson.id] || [])])]
})).map(withFullSeries);
export const lessonById = new Map(lessons.map(lesson => [lesson.id,lesson]));
export const moduleById = new Map(modules.map(module => [module.id,module]));
export const moduleLessons = id => lessons.filter(lesson => lesson.module === id);
export const setKeys = lesson => lesson.exercises.map((_,index)=>lesson.id + ':' + index);
export const lessonStats = lesson => summarize(state.all(),setKeys(lesson));
export const moduleStats = id => summarize(state.all(),moduleLessons(id).flatMap(setKeys));
export const allStats = () => summarize(state.all(),lessons.flatMap(setKeys));
export const studyTypes = ['Identifier','Appliquer','En contexte'];
export const studyDescriptions = ['Choisis la forme qui convient.','Complète ou conjugue la forme demandée.','Réutilise la règle dans une phrase ou corrige une erreur.'];

export function knowledgeGaps() {
  const groups = new Map();
  const recent = new Map();
  for (const event of state.list('attempt')) {
    const data = event.data;
    if (!lessonById.has(data.lesson)) continue;
    const score = groups.get(data.lesson) || {lesson:lessonById.get(data.lesson),mistakes:0,questions:0};
    score.mistakes += data.total - data.correct;
    score.questions += data.total;
    groups.set(data.lesson,score);
    recent.set(data.key,data);
  }
  const diagnostic = state.latest('diagnostic');
  const diagnosticMistakes = diagnostic?.mistakes || {};
  for (const [id, count] of Object.entries(diagnosticMistakes)) {
    if (!Number.isInteger(count) || count <= 0 || !lessonById.has(id) || groups.has(id)) continue;
    groups.set(id,{lesson:lessonById.get(id),mistakes:count,questions:count,diagnostic:true});
  }
  return [...groups.values()].map(item => {
    const relevant = [...recent.values()].filter(data => data.lesson === item.lesson.id);
    const remaining = item.diagnostic ? item.mistakes : relevant.reduce((sum, data) => sum + data.total - data.correct,0);
    const attempts = relevant.reduce((sum,data)=>sum+data.total,0);
    return {...item,remaining,ratio:remaining / (attempts || item.questions),stats:lessonStats(item.lesson)};
  }).filter(item => item.remaining).sort((a,b)=>b.ratio - a.ratio || b.remaining - a.remaining);
}

export function sourceLinks(ids) {
  const known = [...new Set(ids)].map(id=>sources[id]).filter(Boolean);
  return known.length ? '<ul>' + known.map(([label,type,url]) =>
    '<li>'+(url ? link(label,url) : escape(label)) + ' ' + pill(type === 'web' ? 'Internet' : type === 'local' ? 'Document fourni' : 'Bibliographie')+'</li>'
  ).join('')+'</ul>' : '';
}

function contentSearch(query, lesson) {
  return fold([lesson.title,lesson.objective,lesson.explanation,lesson.module,
    tr(lesson.title),tr(lesson.objective),tr(lesson.explanation)].join(' ')).includes(query);
}
export function catalogPage(exerciseMode = false) {
  const content = title('A1 → C1',exerciseMode ? 'Exercices' : 'Grammaire',
    exerciseMode ? 'Retrouve les séries d’identification, d’application et de mise en contexte par règle.' :
      'Chaque chapitre cible un objectif et regroupe des règles expliquées, des exemples et trois exercices corrigés.');
  return content + (exerciseMode?'':'<div class="row mb">'+button('Navigate B1 · Units 8–12','#navigate')+'</div>')+
    '<label class="field" for="catalog-query">Filtrer les chapitres et les règles</label><input id="catalog-query" type="search" placeholder="Ex. present perfect, articles, temps…"><div class="grid module-grid gap-top" id="module-grid">' +
    catalogCards('',exerciseMode) + '</div>';
}
export function navigatePage() {
  return title('Navigate B1',bi('Grammaire des unités 8 à 12','Grammar for units 8 to 12'))+
    navigateUnits.map(([unit,pdfs,rules])=>'<section class="panel flow mt"><h2>'+bi('Unité','Unit')+' '+unit+'</h2>'+
      rules.map(([id,heading,fr,en,example])=>'<article class="flow"><h3>'+escape(bi(heading,lessonById.get(id)?.english?.title || tr(lessonById.get(id)?.title || heading)))+
      '</h3><p>'+escape(bi(fr,en))+'</p><p lang="en">'+escape(example)+'</p><div class="row">'+
      button(bi('Cours détaillé','Full lesson'),'#lesson/'+id)+button(bi('Exercices corrigés','Practice and corrections'),'#exercise/'+id+'/0')+'</div></article>').join('')+
      '<details><summary>PDF</summary><ul>'+pdfs.map((name,i)=>'<li>'+link(name,'/api/materials/navigate-'+unit+'-'+(i+1))+'</li>').join('')+'</ul></details></section>').join('');
}
export function catalogCards(input, exerciseMode = false) {
  const query = fold(input.trim());
  return modules.map(module => {
    const items = moduleLessons(module.id);
    const relevant = query ? items.filter(lesson=>contentSearch(query,lesson)) : items;
    if (!relevant.length && !fold(module.name+' '+module.goal).includes(query)) return '';
    const progress = moduleStats(module.id);
    return '<a class="card module-card" href="#' + (exerciseMode ? 'drills' : 'module') + '/' + module.id + '">' +
      '<div class="feature">'+tile(module.icon,module.color)+'<div><h3>'+escape(module.name)+'</h3><p>'+escape(module.goal)+'</p></div></div>'+
      '<div class="row spaced">'+pill(module.level,'purple')+'<strong>'+note(progress.note)+'</strong></div>'+
      meter(progress.coverage)+'<div class="row spaced meta"><span>'+items.length+' règles</span><span>'+pct(progress.coverage)+' évalués</span></div></a>';
  }).join('') || empty('Aucun chapitre ne correspond à cette recherche.');
}

export function modulePage(id, exerciseMode, mastery) {
  const module = moduleById.get(id);
  if (!module) return null;
  const group = moduleLessons(id);
  const progress = moduleStats(id);
  const [status,color] = mastery(progress.note,progress.coverage);
  const weak = knowledgeGaps().find(item => item.lesson.module === id)?.lesson;
  const todo = group.find(item => lessonStats(item).coverage < 100);
  return title('Objectif du chapitre',module.name,module.goal) + '<div class="split"><section class="panel">'+
    '<h2 class="section-title">'+(exerciseMode ? 'Choisir une série' : 'Règles et sous-chapitres')+'</h2>' +
    group.map(lesson => {
      const stats = lessonStats(lesson);
      return '<div class="list-row"><div><a href="#lesson/'+lesson.id+'"><strong>'+escape(lesson.title)+'</strong></a><small>'+escape(lesson.objective)+'</small>' +
      (exerciseMode ? '<div class="row mt">'+studyTypes.map((label,index)=>button(label+' · '+lesson.exercises[index].length+' questions','#exercise/'+lesson.id+'/'+index,'accent-btn')).join('')+'</div>' : '')+
      '</div><span class="pill">'+note(stats.note)+' · '+pct(stats.coverage)+'</span></div>';
    }).join('')+'</section>'+
    '<aside class="stack module-side"><section class="panel flow"><h3>Note du chapitre</h3><strong>'+note(progress.note)+'</strong> '+pill(status,color)+
    meter(progress.coverage)+'<p>'+progress.count+' séries évaluées sur '+progress.total+'</p>'+
    '<div class="row">'+pill(module.level,'purple')+'<span class="meta">'+group.length*12+' min de cours environ</span></div>'+
    '<p class="meta"><strong>Prérequis</strong> '+(id==='basics' ? 'Aucun. Commence par l’ordre des mots.' : 'Savoir repérer le sujet et le verbe. Les explications reprennent les formes de base.')+'</p></section>'+
    '<section class="callout tip"><h3>À travailler ensuite</h3><p>'+escape(weak?.title || todo?.title || 'Refais une série pour entretenir tes acquis.')+'</p>'+
    ((weak || todo) ? '<div class="mt">'+button('Ouvrir le cours','#lesson/'+(weak || todo).id)+'</div>' : '')+'</section></aside></div>';
}

const comparisons = {
  'present-simple':[['Cadre','Forme','Exemple'],[
    ['Habitude ou état','Present simple','I cycle to campus every weekday.'],
    ['Action temporaire','Present continuous','I’m taking the bus this week.']
  ]],
  'present-perfect-simple':[['Repère','Forme','Exemple'],[
    ['Date passée terminée','Past simple','I finished the report on Monday.'],
    ['Lien avec le présent','Present perfect','I’ve finished the report. You can read it now.'],
    ['Activité et durée','Present perfect continuous','I’ve been working on the report for two hours.']
  ]],
  'past-continuous':[['Rôle','Forme','Exemple'],[
    ['Arrière-plan','Past continuous','We were discussing the results'],
    ['Événement qui survient','Past simple','when the alarm rang.'],
    ['Fait antérieur','Past perfect','We had already saved our notes.']
  ]],
  'future-plans-schedules':[['Situation','Forme','Exemple'],[
    ['Intention','Be going to','I’m going to apply for a scholarship.'],
    ['Rendez-vous confirmé','Present continuous','I’m meeting my tutor at ten on Thursday.'],
    ['Horaire publié','Present simple','The flight leaves at 06:20.']
  ]],
  'mixed-conditionals':[['Condition','Résultat','Exemple'],[
    ['Passé imaginaire','Présent imaginaire','If I had charged my phone, I could call you now.'],
    ['Caractéristique actuelle','Passé imaginaire','If I were braver, I would have joined the expedition.'],
    ['Passé imaginaire','Passé imaginaire','If I had charged my phone, I could have called you last night.']
  ]],
  'hardly-scarcely-no-sooner':[['Début','Liaison','Exemple'],[
    ['Hardly had + sujet + V3','when','Hardly had the lesson started when the lights went out.'],
    ['Scarcely had + sujet + V3','when','Scarcely had I opened the window when the wind slammed the door.'],
    ['No sooner had + sujet + V3','than','No sooner had we arrived than the meeting began.']
  ]]
};
function comparisonBlock(id) {
  if (id==='map-descriptions') return mapVisual()+'<details class="panel"><summary>'+bi('Lire un exemple de réponse complète','Read a complete sample report')+'</summary>'+
    '<p lang="en">The two maps illustrate how the layout of Brookfield changed between 2000 and 2020. Overall, several plots used for farming or industry were converted into housing and public facilities, while the centre of the village and much of its southern edge retained their original features.</p>'+
    '<p lang="en">In the northern part of Brookfield, the orchard in the northwest corner gave way to a park. At the opposite end of the same row, a library replaced the mill. The cottages between these two sites, however, remained in the same position throughout the period.</p>'+
    '<p lang="en">The central station was also retained, although the plots immediately to either side of it changed use. Housing was built on the former meadow to the west, and a clinic occupied the site of the depot to the east. Further south, the pond and the bridge still appeared on the later map. The main change in this part of Brookfield was in the southeast corner, where a school replaced the farm.</p></details>';
  if (id==='pronunciation-basics') {
    const names = 'eɪ|biː|siː|diː|iː|ef|dʒiː|eɪtʃ|aɪ|dʒeɪ|keɪ|el|em|en|əʊ|piː|kjuː|ɑː|es|tiː|juː|viː|ˈdʌbəljuː|eks|waɪ|zed'.split('|');
    return '<section class="panel flow"><h2>Épeler les 26 lettres</h2><p>Écoute le nom de chaque lettre et entraîne-toi à épeler un prénom. En anglais américain, Z se prononce souvent /ziː/.</p>'+
      '<div class="alphabet">'+names.map((name,index)=>{
        const letter = String.fromCharCode(65+index);
        return '<button type="button" class="button secondary" data-speak="The letter '+letter+'" aria-label="Écouter la lettre '+letter+'"><strong>'+letter+
          '</strong> <small lang="en">/'+name+'/</small></button>';
      }).join('')+'</div></section>';
  }
  if (id==='time-prepositions') return '<section class="panel flow"><h2>Du point à la période</h2><div class="grid prep-diagram">'+
    '<div class="at"><strong>at 9:00</strong><small>Point précis</small></div><div class="on"><strong>on Monday</strong><small>Jour ou date</small></div>'+
    '<div class="in"><strong>in December</strong><small>Période plus large</small></div></div></section>';
  if (id==='place-and-movement') return '<section class="panel flow"><h2>Position et déplacement</h2>'+
    '<div class="grid prep-diagram"><div class="in"><strong>in the room</strong><small>À l’intérieur</small></div>'+
    '<div class="on"><strong>on the table</strong><small>Sur la surface</small></div><div class="at"><strong>at the entrance</strong><small>Au point de rendez-vous</small></div></div>'+
    '<div class="grid prep-diagram"><div class="motion"><strong>into the room</strong><small>De l’extérieur vers l’intérieur</small></div>'+
    '<div class="motion"><strong>across the road</strong><small>D’un bord à l’autre</small></div><div class="motion"><strong>along the river</strong><small>En suivant le bord</small></div></div></section>';
  const data = comparisons[id];
  if (!data) return '';
  const [head, rows] = data;
  return '<section class="panel flow"><h2>Comparer en contexte</h2><div class="scroll-table"><table><thead><tr>'+
    head.map(value=>'<th scope="col">'+escape(value)+'</th>').join('')+'</tr></thead><tbody>'+
    rows.map(([a,b,c])=>'<tr><td>'+escape(a)+'</td><td>'+escape(b)+'</td><td lang="en">'+escape(c)+'</td></tr>').join('')+
    '</tbody></table></div></section>';
}

export function lessonPage(sourceLesson, mastery) {
  const lesson = localizedLesson(sourceLesson);
  const stats = lessonStats(lesson);
  const [status,color] = mastery(stats.note,stats.coverage);
  const meta = moduleById.get(lesson.module);
  const [wrong,right,reason] = lesson.error;
  const cardKey = 'grammar:' + lesson.id;
  const review = state.latest('review',cardKey);
  return title(meta.name,lesson.title,lesson.objective)+
    '<div class="split lesson"><article class="stack"><section class="panel flow"><h2>Comprendre la règle</h2><p>'+
    escape(lesson.explanation)+'</p>'+ (lesson.formulas.length ? '<div class="callout"><h3>Construction et place des mots</h3>'+
      lesson.formulas.map(item=>'<div class="formula">'+formula(item)+'</div>').join('')+
      '<div class="meta"><span class="segment s">Sujet</span><span class="segment a">Auxiliaire</span><span class="segment v">Verbe</span><span class="segment c">Complément</span><span class="segment n">Négation</span><span class="segment t">Repère</span></div></div>' : '') + '</section>'+
    '<section class="panel"><h2>Exemples commentés</h2><div class="examples">'+lesson.examples.map(([en,fr,why])=>
      '<div class="example"><div class="row spaced"><strong lang="en">'+escape(en)+'</strong>'+action('Écouter','data-speak="'+escape(en)+'"','accent-btn','sound')+
      '</div>'+(fr?'<p class="text">'+escape(fr)+'</p>':'')+'<p>'+escape(why)+'</p></div>').join('')+'</div></section>'+
    '<section class="callout important"><h3>Les règles importantes à retenir</h3><ul>'+lesson.important.map(item=>'<li>'+escape(item)+'</li>').join('')+'</ul></section>'+
    comparisonBlock(lesson.id)+
    '<section class="callout remark"><h3>Remarques et exceptions</h3><p>'+escape(lesson.exception)+'</p></section>'+
    '<section class="panel flow"><h2>Éviter une erreur fréquente</h2><p lang="en" class="wrong">'+escape(wrong)+'</p><p lang="en" class="correct">'+escape(right)+'</p><p>'+escape(reason)+'</p>'+
    '<details><summary>Je ne comprends pas</summary><p>'+escape(lesson.hint)+'</p><p lang="en">'+escape(lesson.examples.at(-1)[0])+'</p></details></section>'+
    '<section class="panel"><h2>Références du cours</h2><p>Les explications en français et les exercices sont conçus pour ce parcours.</p>'+sourceLinks(lesson.source)+'</section></article>'+
    '<aside class="stack module-side"><section class="panel flow"><div class="row spaced">'+pill(lesson.level,'purple')+pill('≈ 12 min')+'</div><h3>Maîtrise de la règle</h3>'+
    '<strong>'+note(stats.note)+'</strong> '+pill(status,color)+meter(stats.coverage)+'<span class="meta">'+stats.count+' sur 3 séries évaluées</span></section>'+
    '<section class="panel"><h3>Exercices</h3>'+
    studyTypes.map((label,index)=>'<a class="list-row" href="#exercise/'+lesson.id+'/'+index+'"><div><strong>'+escape(label)+'</strong><small>'+lesson.exercises[index].length+' questions</small></div><span>'+note(stats.sets[setKeys(lesson)[index]].latest)+'</span></a>').join('')+
    '<div class="mt">'+action(review ? 'Carte ajoutée aux révisions' : 'Ajouter aux flashcards','data-track="'+cardKey+'"','accent-btn','cards')+'</div></section></aside></div>';
}

export function searchHits(input) {
  const q = fold(input.trim());
  const items = q ? lessons.filter(lesson=>contentSearch(q,lesson)).slice(0,12) : [];
  const pages = [['#conjugation','Conjugaison','Les douze formes et le conjugueur'],['#vocabulary','Vocabulaire','Chercher un mot ou une expression'],
    ['#diagnostic','Diagnostic','Faire le point sur ton niveau'],['#ielts','IELTS Academic','Listening, Reading, Writing et Speaking'],['#verbs','Verbes irréguliers','Base, prétérit et participe passé']];
  return [...items.map(item=>['#lesson/'+item.id,item.title,moduleById.get(item.module).name]),...pages.filter(([,name,desc])=>fold(name+' '+desc).includes(q))]
    .map(([href,name,desc])=>'<a class="list-row" href="'+href+'"><div><strong>'+escape(name)+'</strong><small>'+escape(desc)+'</small></div></a>').join('') || empty('Aucun résultat.');
}
