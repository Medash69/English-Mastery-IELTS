import * as state from './state.js';
import {priorities} from './coaching.js';
import {allStats, lessons, lessonStats, lessonById, modules, moduleStats, moduleById, knowledgeGaps, sourceLinks} from './curriculum.js';
import {reviewQueue} from './lexicon.js';
import {grade, mastery} from './learning.js';
import {clearRecordings, loadAudio, roughBand} from './exam.js';
import {escape, number, note, title, button, action, tile, pill, pct, meter, empty, stamp, day, options, download, fold, toast, link, uiLocale} from './ui.js';

const primaryCards = [
  ['Grammaire','Choisis le bon temps et construis des phrases précises.','#grammar','book','blue'],
  ['Conjugaison','Compare les 12 formes et entraîne-toi avec le conjugueur.','#conjugation','conjugate',''],
  ['IELTS Academic','Prépare les quatre épreuves et teste-toi en temps limité.','#ielts','target','turq']
];
const dateNow = () => new Date().toISOString();
const meta = text=>'<p class="meta">'+escape(text)+'</p>';
const completed = () => state.list('attempt').map(event=>event.data);
const activityKinds = ['attempt','diagnostic','ielts-diagnostic','mock','writing','speaking','review','visit','study'];
const historyKinds = [...activityKinds];
const testKinds = ['attempt','diagnostic','ielts-diagnostic','mock','writing','speaking'];
const recommendation = () => knowledgeGaps()[0]?.lesson ||
  lessons.find(item=>lessonStats(item).coverage>0 && lessonStats(item).coverage<100) ||
  lessons.find(item=>item.id==='present-simple') || lessons[0];

function dayStreak() {
  const active = new Set(state.all().filter(event=>['attempt','diagnostic','ielts-diagnostic','writing','speaking','mock','study','review'].includes(event.kind)).map(event=>day(event.at)));
  const date = new Date();
  if (!active.has(day(date))) date.setDate(date.getDate()-1);
  let streak = 0;
  while (active.has(day(date))) {streak++;date.setDate(date.getDate()-1);}
  return streak;
}
function metric(label,value,info) {
  return '<div class="metric"><span>'+escape(label)+'</span><strong>'+escape(value)+'</strong><i>'+escape(info)+'</i></div>';
}
function shortTitle(event) {
  const data = event.data;
  return lessonById.get(data.lesson)?.title || data.type ||
    (event.kind==='diagnostic'?'Diagnostic':event.kind==='writing'?'Production écrite':event.kind==='speaking'?'Production orale':'Activité');
}
function activityLink(event) {
  const data = event.data;
  if(event.kind==='ielts-diagnostic') return '#ielts-diagnostic/result/'+encodeURIComponent(event.id);
  if(event.kind==='mock' && data.paper) return '#paper/'+encodeURIComponent(data.paper)+'/'+encodeURIComponent(data.mode)+'/'+encodeURIComponent(event.id);
  if (data.lesson && lessonById.has(data.lesson)) return '#lesson/'+data.lesson;
  if (event.kind==='diagnostic') return '#diagnostic/result/'+encodeURIComponent(event.id);
  if (event.kind==='mock') return '#mock/'+data.mode+'/result/'+encodeURIComponent(event.id);
  return '#history';
}
function showSimpleEvent(event) {
  const result = grade(event.data);
  return '<a class="list-row" href="'+escape(activityLink(event))+'"><div><strong>'+escape(shortTitle(event))+'</strong><small>'+stamp(event.at)+'</small></div>'+
    (result!==null ? '<strong>'+note(result)+'</strong>' : '')+'</a>';
}
function featured(item) {
  const [label,text,href,symbol,color] = item;
  return '<a class="card feature" href="'+href+'">'+tile(symbol,color)+'<div><h3>'+escape(label)+'</h3><p>'+escape(text)+'</p></div></a>';
}
function calendarActivity() {
  const daily = new Map();
  for (const event of state.all()) {
    if (!['attempt','study','diagnostic','ielts-diagnostic','mock','writing','speaking','review'].includes(event.kind)) continue;
    const key = day(event.at);
    const item = daily.get(key) || {work:0,seconds:0};
    if (event.kind==='study') item.seconds += Number(event.data.seconds)||0;
    else item.work++;
    daily.set(key,item);
  }
  return '<section class="panel flow"><h2 class="section-title">Activité des 14 derniers jours</h2>'+
    '<div class="activity-calendar">'+Array.from({length:14},(_,index)=>{
      const when = new Date();
      when.setDate(when.getDate()-13+index);
      const key = day(when);
      const item = daily.get(key) || {work:0,seconds:0};
      const minutes = Math.floor(item.seconds/60);
      const intensity = Math.min(3,Math.ceil((item.work*3+minutes)/10));
      const label = new Intl.DateTimeFormat(uiLocale(),{day:'numeric',month:'short'}).format(when);
      const description = label+' · '+item.work+' activité(s), '+minutes+' min';
      return '<div class="calendar-cell" data-intensity="'+intensity+'" title="'+escape(description)+'" aria-label="'+escape(description)+'">'+
        '<span aria-hidden="true">'+when.getDate()+'</span></div>';
    }).join('')+'</div></section>';
}
function ieltsProgress() {
  const recent = state.list('mock');
  return '<section class="panel flow"><h2 class="section-title">Progression IELTS</h2>'+
    ['listening','reading','writing','speaking'].map(mode=>{
      const event = recent.findLast(item=>item.data.mode===mode);
      const data = event?.data;
      const band = mode==='listening'||mode==='reading' ? roughBand(data?.correct) : null;
      const status = !event ? 'À commencer' : data.total ? data.correct+' / '+data.total+(band===null?'':' · band indicatif '+number(band)) :
        'Production enregistrée';
      return '<a href="#mock/'+mode+'" class="list-row"><strong style="text-transform:capitalize">'+mode+'</strong><span class="meta">'+status+'</span></a>';
    }).join('')+'</section>';
}
export function dashPage() {
  const stats = allStats();
  const settings = state.settings();
  const attempts = completed();
  const correct = attempts.reduce((sum,item)=>sum+item.correct,0);
  const total = attempts.reduce((sum,item)=>sum+item.total,0);
  const minutes = Math.floor(state.list('study').reduce((sum,event)=>sum+(Number(event.data.seconds)||0),0)/60);
  const diagnostic = state.latest('diagnostic');
  const rec = recommendation();
  const queue = reviewQueue();
  const due = queue.filter(item=>item.due<=dateNow()).length;
  const recent = state.all().filter(event=>testKinds.includes(event.kind)).slice(-5).reverse();
  return '<div class="stack"><section class="hero"><span class="sr-only">Objectif IELTS '+number(Number(settings.target))+'</span><div class="hero-art" aria-hidden="true"><span class="spark">✦</span><span class="spark">✦</span><span class="spark">✧</span>'+
    '<div class="orb"><strong>'+Number(settings.target).toFixed(1)+'</strong><small>IELTS TARGET</small></div></div><div class="hero-copy"><div class="eyebrow">A1 → C1 · IELTS Academic</div>'+
    '<h1>Ton anglais,<br><em>jour après jour.</em></h1><p>Des cours expliqués en français, des exercices corrigés et un parcours pour atteindre ton objectif IELTS.</p>'+
    '<div class="row">'+button(diagnostic?'Voir mon diagnostic':'Faire le diagnostic',diagnostic?'#diagnostic/result':'#diagnostic','primary','target')+
    button('Explorer les cours','#grammar','secondary','book')+'</div></div></section>'+
    '<section class="metric-grid" aria-label="Progression actuelle">'+metric('Progression des cours',pct(stats.coverage),stats.count+' séries évaluées sur '+stats.total)+
    metric('Note de grammaire',note(stats.note),stats.note===null?'Aucune série évaluée':'Dernière note de chaque série')+
    metric('Exercices terminés',attempts.length,correct+' réponses correctes'+(total?' · '+pct(Math.round(correct/total*100))+' de réussite':''))+
    metric('Temps d’étude',minutes+' min',dayStreak()+' jour(s) de suite')+'</section>'+
    '<section><div class="section-head"><div><h2 class="section-title">Continuer à apprendre</h2><p>Choisis une activité selon ton objectif du jour.</p></div></div>'+
    '<div class="grid">'+primaryCards.map(featured).join('')+'</div></section>'+
    '<div class="split"><section class="panel flow"><h2 class="section-title">Reprendre le parcours</h2>'+
    '<div class="list-row"><div><strong>'+escape(rec.title)+'</strong><small>'+escape(moduleById.get(rec.module).name)+'</small></div>'+
    button('Ouvrir le cours','#lesson/'+rec.id,'accent-btn')+'</div>'+
    '<div class="list-row"><div><strong>Révisions du jour</strong><small>'+due+' carte(s) à revoir</small></div>'+button('Flashcards','#flash')+'</div>'+
    '<div class="list-row"><div><strong>Niveau estimé</strong><small>'+escape(diagnostic?.level || 'À estimer avec le diagnostic')+'</small></div>'+button('Mon parcours','#path')+'</div></section>'+
    '<section class="panel"><h2 class="section-title">Activité récente</h2>'+
    (recent.length ? recent.map(showSimpleEvent).join('') : '<div class="mt">'+empty('Tes premières tentatives s’afficheront ici.')+'</div>')+
    '<div class="mt">'+button('Voir l’historique','#history')+'</div></section></div>'+
    '<div class="split">'+calendarActivity()+ieltsProgress()+'</div></div>';
}

function lessonRow(lesson) {
  const stats = lessonStats(lesson);
  return '<a class="list-row" href="#lesson/'+lesson.id+'"><div><strong>'+escape(lesson.title)+'</strong><small>'+escape(lesson.objective)+'</small></div>'+
      pill(note(stats.note))+'</a>';
}
export function pathPage() {
  const diagnostic = state.latest('diagnostic');
  return title('Progression','Mon parcours','Travaille les bases qui te manquent, puis les structures B2–C1 et les compétences IELTS.')+
    '<div class="split"><section class="panel flow"><h2>Priorité d’étude</h2><p>'+escape(diagnostic?.level || 'Commence par le diagnostic ou une notion que tu souhaites consolider.')+'</p>'+
    lessonRow(recommendation())+'<div class="row">'+button('Diagnostiquer mon niveau','#diagnostic','primary')+button('Voir mon planning','#plan')+'</div></section>'+
    '<aside class="panel"><h3>Chemin d’apprentissage</h3><ol><li>Réviser les bases, les questions et les temps.</li><li>Développer les structures B2–C1 et le vocabulaire.</li>'+
    '<li>S’entraîner sur les quatre épreuves IELTS.</li><li>Revenir sur les erreurs et refaire les séries.</li></ol></aside></div>'+
    priorities(state.latest('ielts-diagnostic')?.groups || [])+'<section class="panel gap-top flow"><h2>Couverture par chapitre</h2>'+modules.map(module=>{
      const stats = moduleStats(module.id);
      const [status,color] = mastery(stats.note,stats.coverage);
      return '<div class="list-row"><div style="flex:1"><a href="#module/'+module.id+'"><strong>'+escape(module.name)+'</strong></a>'+
      '<small>'+stats.count+' / '+stats.total+' séries évaluées</small>'+meter(stats.coverage)+'</div><div class="row">'+pill(status,color)+'<strong>'+note(stats.note)+'</strong></div></div>';
    }).join('')+'</section>';
}
export function gapsPage() {
  const gaps = knowledgeGaps();
  return title('Revoir ce qui bloque','Mes points faibles','Les priorités tiennent compte du diagnostic et des dernières réponses par règle.')+
    '<section class="panel flow"><h2>Règles à retravailler</h2>'+
    (gaps.length ? gaps.map(item=>{
      return '<div class="list-row"><div><strong>'+escape(item.lesson.title)+'</strong><small>'+
      (item.diagnostic ? item.mistakes+' erreur(s) dans le diagnostic' :
        item.remaining+' erreur(s) dans les dernières séries · '+item.mistakes+' au total · '+note(item.stats.note))+'</small></div>'+
      '<div class="row">'+button('Réviser maintenant','#lesson/'+item.lesson.id,'accent-btn')+button('Se réévaluer','#exercise/'+item.lesson.id+'/0')+'</div></div>';
    }).join('') : empty('Aucune difficulté signalée. Termine un diagnostic ou une série pour obtenir des priorités.'))+
    '<div class="row">'+button('Faire le diagnostic','#diagnostic','primary')+button('Ouvrir les exercices','#exercises')+'</div></section>'+priorities(state.latest('ielts-diagnostic')?.groups || []);
}

const filterLabels = [
  ['','Tout type'],['attempt','Exercices'],['diagnostic','Diagnostic'],['ielts-diagnostic','Diagnostic IELTS Academic'],['mock','Examen blanc'],
  ['writing','Writing'],['speaking','Speaking'],['review','Révisions'],['visit','Cours consultés'],['study','Temps d’étude']
];
const csvCell = value => {
  const cell = String(value ?? '');
  const safe = /^[=+\-@\t\r]/.test(cell) ? "'"+cell : cell;
  return '"'+safe.replaceAll('"','""')+'"';
};
function eventName(event) {
  const data = event.data;
  if (event.kind==='visit') return lessonById.get(data.id)?.title || data.id || 'Cours consulté';
  if (event.kind==='study') return 'Temps d’étude';
  if (event.kind==='review') return 'Flashcard · '+String(data.key||'').split(':').slice(1).join(':');
  if (event.kind==='mock') return 'Examen blanc · '+shortTitle(event);
  return shortTitle(event);
}
function historicalMatch(event,filters) {
  if (filters.kind && event.kind!==filters.kind) return false;
  if (filters.module && (event.data.module || lessonById.get(event.data.id)?.module)!==filters.module) return false;
  if (filters.date && day(event.at)!==filters.date) return false;
  if (filters.result) {
    const score = grade(event.data);
    if (filters.result==='low' && (score===null || score>=6)) return false;
    if (filters.result==='okay' && (score===null || score<6)) return false;
    if (filters.result==='no' && score!==null) return false;
  }
  return true;
}
export function historyPage(testsOnly=false) {
  const quiz = state.list('attempt');
  const graded = state.all().filter(event=>historyKinds.includes(event.kind) && grade(event.data)!==null).slice(-20);
  const mastered = kind=>new Set(reviewQueue().filter(item=>item.key.startsWith(kind+':')&&item.stage>=4).map(item=>item.key)).size;
  const lastDiagnostics = state.latest('diagnostic');
  return title('Données d’étude',testsOnly?'Historique des tests':'Historique',testsOnly?
    'Retrouve chaque test de niveau, exercice corrigé, examen blanc et production de ton profil.':'Retrouve tes tentatives, tes productions et la progression réelle de tes notes.')+
    '<div class="row mb">'+button(testsOnly?'Voir toute l’activité':'Historique des tests',testsOnly?'#history':'#tests','secondary','exam')+'</div>'+
    '<div class="metric-grid">'+metric('Exercices soumis',quiz.length,'Toutes les tentatives')+metric('Verbes révisés',mastered('verb'),'Intervalle de révision ≥ 14 jours')+
    metric('Mots révisés',mastered('word'),'Intervalle de révision ≥ 14 jours')+metric('Diagnostic',note(grade(lastDiagnostics)),'Dernier résultat')+'</div>'+
    '<div class="split gap-top"><section class="panel flow"><h2>Évolution des notes</h2>'+
    (graded.length ? '<div class="trend" aria-label="Histogramme des '+graded.length+' dernières notes">'+graded.map(event=>
      '<a href="'+escape(activityLink(event))+'" style="height:'+Math.max(3,grade(event.data)*10)+'%" title="'+escape(eventName(event)+' · '+note(grade(event.data)))+
      '" aria-label="'+escape(eventName(event)+' · '+note(grade(event.data)))+'"></a>').join('')+'</div><p class="meta">Dernières notes, de la plus ancienne à la plus récente. Hauteur maximale 10/10.</p>' :
      empty('Les notes apparaîtront ici après les premières tentatives.'))+'</section>'+
    '<section class="panel flow"><h2>Exporter mes résultats</h2><p>Les exports contiennent tes réponses et tes productions textuelles. Les enregistrements se téléchargent depuis leur entrée.</p>'+
    '<div class="row">'+action('Export JSON','data-export="json"','primary')+action('Export CSV','data-export="csv"')+'</div></section></div>'+
    '<section class="panel flow gap-top"><h2>Activité détaillée</h2><form class="filters" id="history-filter">'+
      '<label class="field">Date<input name="date" type="date"></label>'+
      '<label class="field">Chapitre<select name="module">'+options([['','Tous les chapitres'],...modules.map(module=>[module.id,module.name])],'')+'</select></label>'+
      '<label class="field">Type<select name="kind">'+options(testsOnly ? filterLabels.filter(([key])=>!key||testKinds.includes(key)) : filterLabels,'')+'</select></label>'+
      '<label class="field">Résultat<select name="result">'+options([['','Tous'],['low','Moins de 6 / 10'],['okay','6 / 10 ou plus'],['no','Sans note']],'')+'</select></label>'+
    '</form><div id="history-log"></div></section>';
}
export function mountHistory(root,testsOnly=false) {
  const filter = root.querySelector('#history-filter');
  const out = root.querySelector('#history-log');
  let page = 0;
  let visible = [];
  function draw() {
    visible = state.all().filter(event=>(testsOnly?testKinds:historyKinds).includes(event.kind))
      .filter(event=>historicalMatch(event,Object.fromEntries(new FormData(filter)))).reverse();
    const shown = visible.slice(page*20,(page+1)*20);
    const pages = Math.ceil(visible.length/20);
    out.innerHTML = '<p class="meta">'+visible.length+' activité(s)</p>'+
      (shown.length ? shown.map(event=>{
        const data = event.data;
        const score = grade(data);
        const details = event.kind==='diagnostic' && Array.isArray(data.groups) ? '<div class="flow"><p>'+escape(data.level)+'</p>'+
          data.groups.map(group=>'<p>'+escape(group.name)+' · '+note(grade(group))+'</p>').join('')+
          '<div class="row">'+button('Voir ce diagnostic','#diagnostic/result/'+encodeURIComponent(event.id))+
          button('Voir les corrections','#diagnostic/review/'+encodeURIComponent(event.id))+'</div></div>' :
          Array.isArray(data.responses) && data.responses.length ? '<p class="meta">'+data.correct+' réponse(s) correcte(s) sur '+data.total+'</p><ol>'+
          data.responses.slice(0,100).map(item=>'<li>'+(item.prompt ? '<p lang="en">'+escape(item.prompt)+'</p>' : '')+
            '<span data-i18n-ignore>'+escape(item.value || '—')+'</span> '+(item.ok?'✓':'✗')+
            (item.expected ? '<p><strong>Corrigé</strong> <span lang="en">'+escape(item.expected)+'</span> <span>'+escape(item.reason)+'</span></p>' : '')+'</li>').join('')+'</ol>' :
          data.value ? '<pre class="passage" lang="en" data-i18n-ignore>'+escape(data.value)+'</pre>' :
          data.recordingKey ? '<div data-audio-file="'+escape(data.recordingKey)+'"></div>' :
          data.values ? '<ol>'+data.values.map(item=>'<li lang="en" data-i18n-ignore>'+escape(item)+'</li>').join('')+'</ol>' :
          meta(data.seconds ? data.seconds+' secondes' : data.due ? 'À réviser le '+stamp(data.due) : 'Événement enregistré');
        const label = eventName(event);
        return '<details><summary>'+escape(label)+' <span class="meta">· '+stamp(event.at)+(score!==null?' · '+note(score):'')+'</span></summary><div class="flow">'+
          details+(data.lesson && lessonById.has(data.lesson) ? button('Revoir le cours','#lesson/'+data.lesson) : '')+
          (event.kind==='ielts-diagnostic' ? button('Diagnostic IELTS Academic',activityLink(event)) : '')+
          (event.kind==='mock' ? button('Voir cet examen blanc',activityLink(event)) : '')+'</div></details>';
      }).join('') : empty('Aucune activité pour ces filtres.'))+
      (pages>1?'<div class="row spaced mt">'+action('Précédent','data-history-page="-1"'+(page===0?' disabled':''))+
        '<span class="meta">Page '+(page+1)+' / '+pages+'</span>'+action('Suivant','data-history-page="1"'+(page+1===pages?' disabled':''))+'</div>':'');
    out.querySelectorAll('[data-audio-file]').forEach(node=>loadAudio(node,node.dataset.audioFile));
  }
  filter.addEventListener('change',()=>{page=0;draw();});
  out.addEventListener('click',event=>{
    const control = event.target.closest('[data-history-page]');
    if (!control) return;
    page+=Number(control.dataset.historyPage);draw();
  });
  root.querySelector('[data-export=csv]').addEventListener('click',()=>{
    const rows = [['Date','Type','Chapitre','Activité','Correctes','Total','Note / 10'],...visible.map(event=>
      [event.data.originalDate||event.at,event.kind,moduleById.get(event.data.module)?.name,eventName(event),event.data.correct,event.data.total,grade(event.data)])];
    download('english-mastery-resultats.csv','\uFEFF'+rows.map(row=>row.map(csvCell).join(';')).join('\r\n'),'text/csv;charset=utf-8');
  });
  draw();
}

function program(prefs) {
  const start = new Date();
  start.setHours(12,0,0,0);
  const days = Math.max(1,Math.min(7,Number(prefs.days)||5));
  const examDate = prefs.exam ? new Date(prefs.exam+'T12:00:00') : null;
  const distance = examDate && examDate>=start ? Math.floor((examDate-start)/86400000)+1 : Infinity;
  const duration = Math.min(365,Math.max(1,Math.min(distance,Number(prefs.duration)||60)));
  const priorities = [...new Map([...knowledgeGaps().map(item=>item.lesson),...lessons.filter(item=>lessonStats(item).coverage<100),...lessons]
    .map(item=>[item.id,item])).values()];
  if (moduleById.has(prefs.focus)) priorities.sort((a,b)=>Number(b.module===prefs.focus)-Number(a.module===prefs.focus));
  const moments = [];
  for (let offset=0;offset<duration;offset++) {
    if (Math.ceil(offset*days/7)===Math.ceil((offset+1)*days/7)) continue;
    const date = new Date(start);
    date.setDate(date.getDate()+offset);
    const index = moments.length;
    const lesson = priorities[index % priorities.length];
    const skill = ['listening','reading','writing','speaking'][index%4];
    moments.push({date,lesson,skill});
  }
  return moments;
}
function timeSegments(total) {
  const weights = [.27,.18,.27,.28];
  const values = weights.map(weight=>Math.floor(weight*total));
  for (let index=0;values.reduce((sum,time)=>sum+time,0)<total;index++) values[index%4]++;
  return values;
}
const planningFields = prefs => '<div class="filters">'+
  '<label class="field">Date cible<input type="date" name="exam" value="'+escape(prefs.exam)+'"></label>'+
  '<label class="field">Objectif IELTS<input type="number" name="target" min="1" max="9" step="0.5" required value="'+escape(prefs.target)+'"></label>'+
  '<label class="field">Minutes par séance<input type="number" name="minutes" min="10" max="180" required value="'+escape(prefs.minutes)+'"></label>'+
  '<label class="field">Jours d’étude par semaine<input type="number" name="days" min="1" max="7" required value="'+escape(prefs.days)+'"></label>'+
  '<label class="field">Durée en jours (30, 60, 90 ou libre)<input type="number" list="durations" name="duration" min="1" max="365" required value="'+escape(prefs.duration)+'"><datalist id="durations"><option value="30"><option value="60"><option value="90"></datalist></label>'+
  '<label class="field">Priorité<select name="focus">'+options([['','Selon les résultats'],...modules.map(module=>[module.id,module.name])],prefs.focus)+'</select></label></div>';
export function planPage() {
  const prefs = state.settings();
  const totalMinutes = Math.max(10,Math.min(180,Number(prefs.minutes)||45));
  const [grammar,vocab,practice,exam] = timeSegments(totalMinutes);
  const here = program(prefs);
  const due = reviewQueue().filter(item=>item.due<=dateNow()).length;
  return title('Organiser tes séances','Planning personnalisé','Choisis ton rythme et ouvre directement les activités préparées pour chaque jour.')+
    '<section class="panel flow"><h2>Mon objectif</h2><form id="plan-form">'+planningFields(prefs)+
    '<button class="button primary">Mettre à jour le programme</button></form></section>'+
    '<section class="panel flow gap-top"><div class="row spaced"><h2>'+here.length+' séance(s) planifiée(s)</h2>'+pill(totalMinutes+' min · IELTS '+Number(prefs.target).toFixed(1),'purple')+'</div>'+
    (due ? '<div class="callout tip"><p>'+due+' carte(s) à réviser dès aujourd’hui.</p>'+button('Ouvrir mes révisions','#flash')+'</div>' : '')+
    '<div class="scroll-table"><table><thead><tr>'+['Séance','Cours','Vocabulaire','Exercices','IELTS'].map(label=>'<th scope="col">'+label+'</th>').join('')+'</tr></thead><tbody>'+
      here.map(({date,lesson,skill})=>'<tr><td>'+new Intl.DateTimeFormat(uiLocale(),{weekday:'short',month:'short',day:'numeric'}).format(date)+'</td>'+
      '<td><a href="#lesson/'+lesson.id+'">'+escape(lesson.title)+'</a><br>'+grammar+' min</td>'+
      '<td><a href="#'+(due?'flash':'vocabulary')+'">'+(due?'Révision':'Vocabulaire')+'</a><br>'+vocab+' min</td>'+
      '<td><a href="#exercise/'+lesson.id+'/0">Série ciblée</a><br>'+practice+' min</td>'+
      '<td><a style="text-transform:capitalize" href="#ielts/'+skill+'">'+skill+'</a><br>'+exam+' min</td></tr>').join('')+'</tbody></table></div></section>';
}
export function mountPlan(root,render) {
  root.querySelector('#plan-form').addEventListener('submit',event=>{
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    state.record('setting',{...data,target:Number(data.target),minutes:Number(data.minutes),days:Number(data.days),duration:Number(data.duration)});
    toast('Programme d’étude mis à jour.');
    render();
  });
}
export function settingsPage() {
  const data = state.settings();
  return title('Préférences et sauvegardes','Paramètres','Personnalise la lecture et gère les données conservées sur cet appareil.')+
    '<div class="split"><section class="panel flow"><h2>Affichage</h2><form id="settings-form" class="flow">'+
    '<div class="filters"><label class="field">Thème<select name="theme">'+options([['light','Clair'],['dark','Sombre']],data.theme)+'</select></label>'+
    '<label class="field">Taille du texte<select name="scale">'+options([[90,'90 %'],[100,'100 %'],[110,'110 %'],[120,'120 %']],data.scale)+'</select></label></div>'+
    '<button type="submit" class="button primary">Enregistrer</button></form>'+button('Paramètres du planning','#plan')+'</section>'+
    '<section class="panel flow"><h2>Progression et sauvegardes</h2><p id="storage-status">Vérification de la sauvegarde…</p>'+
    '<div class="row">'+action('Télécharger le JSON','data-export="json"','primary')+
    action('Télécharger le TXT','data-export="txt"')+'</div>'+
    '<form id="import-form" class="flow"><label class="field">Importer une sauvegarde JSON<input id="json-upload" type="file" accept=".json,application/json" required></label>'+
    '<button class="button secondary">Fusionner la sauvegarde</button></form>'+
    '<button type="button" class="button danger" id="reset-progress">Réinitialiser ma progression</button></section></div>';
}
export function showStorage() {
  const status = document.querySelector('#storage-status');
  if (status) status.textContent = state.isOnline() ? 'Sauvegarde active dans le navigateur et dans SQLite.' :
    state.storageOK() ? 'Sauvegarde active dans ce navigateur. La synchronisation reprendra à la connexion au serveur local.' :
      'Le stockage du navigateur est momentanément indisponible. Télécharge une sauvegarde JSON.';
}
export function applyLook() {
  const prefs = state.settings();
  document.documentElement.dataset.theme = prefs.theme==='dark'?'dark':'light';
  document.documentElement.style.fontSize = (Number(prefs.scale)||100)+'%';
}
export function mountSettings(root,render) {
  showStorage();
  root.querySelector('#settings-form').addEventListener('submit',event=>{
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    state.record('setting',{theme:data.theme,scale:Number(data.scale)});
    applyLook();
    toast('Affichage enregistré.');
  });
  root.querySelector('#import-form').addEventListener('submit',async event=>{
    event.preventDefault();
    try {
      const file = root.querySelector('#json-upload').files[0];
      if (file.size > 16*1024*1024) throw Error('Le fichier dépasse 16 Mo.');
      state.importProgress(JSON.parse(await file.text()));
      applyLook();
      toast('Les données ont été fusionnées.');
      render();
    } catch (error) { toast(error instanceof SyntaxError ? 'Le fichier JSON est illisible.' : error.message); }
  });
  root.querySelector('#reset-progress').addEventListener('click',async ()=>{
    if (!window.confirm('Supprimer l’historique, les réglages et les enregistrements English Mastery de cet appareil ?')) return;
    let message = 'La progression a été réinitialisée.';
    const owner = state.activeScope();
    const keys = state.list('speaking').map(event=>event.data.recordingKey).filter(Boolean);
    try { await clearRecordings(keys); } catch {message = 'Progression réinitialisée. La suppression des enregistrements audio a échoué.';}
    if (owner!==state.activeScope()) return;
    state.record('reset',{});
    applyLook();
    toast(message);
    render();
  });
}
export function exportJSON() {
  download('english-mastery-progression.json',JSON.stringify({version:1,exportedAt:dateNow(),events:state.all()},null,2),'application/json');
}
export function exportText() {
  const rows=state.all().filter(event=>testKinds.includes(event.kind) || event.kind==='visit');
  const lines=rows.map(event=>[stamp(event.at),eventName(event),note(grade(event.data))].join(' · '));
  download('english-mastery-progression.txt',['English Mastery',dateNow(),'',...lines].join('\r\n'),'text/plain;charset=utf-8');
}
export function sourcesPage() {
  return title('Traçabilité','Sources et références','Les cours s’appuient sur les documents fournis, des références vérifiées et des exemples rédigés pour ce parcours.')+
    '<div class="split"><section class="panel flow"><h2>Documents fournis</h2>'+sourceLinks(['toolkit','tenses-pdf','conditional-pdf','capture','inversion-image','homework','unit-1','unit-2','unit-3','unit-4','unit-5','unit-6','unit-7'])+
    '<p>Le rapport de couverture du projet détaille les apports de chaque manuel et cahier d’activités.</p></section>'+
    '<section class="panel flow"><h2>Pour approfondir</h2>'+sourceLinks(['bc-grammar','bc-cond','bc-mixed','bc-pronunciation','bc-inversion','cambridge-grammar','cambridge-inversion','cambridge-sooner','cambridge-verbs','bbc-present-perfect','bbc-mixed','british','b2','ielts','scoring','idp','murphy'])+'</section></div>';
}
