import {ielts} from './content/ielts.js';
import {extraPractice} from './content/ielts-extra.js';
import {overall, grade} from './learning.js';
import * as state from './state.js';
import {escape, title, empty, pill, button, action, tile, link, speak, note, number, words, toast, stamp} from './ui.js';
import {questionView, evaluate, feedback, multiple} from './practice.js';
import {paperList,productionRating,mountRating} from './papers.js';
import {priorities} from './coaching.js';

const symbols = {listening:'head',reading:'book',writing:'pen',speaking:'mic'};
const colors = {listening:'turq',reading:'blue',writing:'orange',speaking:''};
const modes = Object.keys(ielts);
const officialScale = 'https://ielts.idp.com/thailand/results/how-ielts-is-marked';
const scoring = 'https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail';
const objective = mode => ['listening','reading'].includes(mode);
const sectionsForPractice = mode => [...(ielts[mode].sections || []),...(extraPractice[mode] || [])];
const clockString = seconds => Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
const ordered = key => modes[(modes.indexOf(key)+1) % modes.length];
const formKey = mode => 'mock:'+mode;
const practiceKey = (mode,index) => 'ielts:'+mode+':'+index;
const listeningSeconds = 32 * 60;
let stopTimer;
let recordingStop;
let recognition;
let audioUrls = [];
let flushDraft;

export function cleanExam(discardDraft = false) {
  flushDraft?.(discardDraft);
  flushDraft = undefined;
  stopTimer?.();
  stopTimer = undefined;
  recordingStop?.();
  recordingStop = undefined;
  recognition?.abort();
  recognition = undefined;
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  for (const url of audioUrls) URL.revokeObjectURL(url);
  audioUrls = [];
}
export function roughBand(raw) {
  const scale = [[39,9],[37,8.5],[35,8],[32,7.5],[30,7],[26,6.5],[23,6],[18,5.5],[16,5],[13,4.5],[11,4]];
  return scale.find(([minimum])=>raw>=minimum)?.[1] ?? null;
}
const sectionTitle = (mode,index) => (objective(mode) ? sectionsForPractice(mode) : ielts[mode].tasks)[index]?.title || '';
const textSection = (text, css='passage') => '<pre class="'+css+'" lang="en">'+escape(text)+'</pre>';
const skillLink = source => '<p class="meta mt">'+link(source.label,source.url)+'</p>';
const guidance = (list) => '<ul>'+list.map(item=>'<li>'+escape(item)+'</li>').join('')+'</ul>';
const timer = (label='Temps restant') => '<div class="timer row spaced"><span>'+escape(label)+'</span><strong id="timer-value" role="timer">—</strong></div>';
const lessonHeader = (show,mode,index) => title(show,sectionTitle(mode,index));
const resultsFor = mode => state.list('mock').filter(event=>event.data.mode===mode && !event.data.paper);

export function ieltsHome() {
  return title('Préparation au test','IELTS Academic','Comprends le format et entraîne chaque compétence avec des sujets originaux.')+
    '<div class="grid">'+modes.map(mode=>{
      const item = ielts[mode];
      return '<a class="card feature" href="#ielts/'+mode+'">'+tile(symbols[mode],colors[mode])+'<div><h3>'+escape(item.title)+'</h3><p>'+escape(item.summary)+'</p></div></a>';
    }).join('')+'</div><div class="panel flow gap-top"><h2>Examens blancs et calcul de la note</h2><p>Enchaîne les quatre épreuves avec des chronomètres et retrouve tes résultats à la fin de chaque épreuve.</p>'+
    button('Ouvrir les examens blancs','#mock','primary','exam')+'</div>';
}
export function skillPage(mode) {
  const data = ielts[mode];
  const group = objective(mode) ? sectionsForPractice(mode) : data.tasks;
  return title('IELTS Academic',data.title,data.summary)+'<div class="split">'+
    '<section class="panel"><h2 class="section-title">S’entraîner</h2>'+(mode==='writing'?button('Map Descriptions · Writing Task 1','#lesson/map-descriptions'):'')+group.map((section,index)=>
      '<a class="list-row" href="#ielts/'+mode+'/'+index+'"><div><strong lang="en">'+escape(section.title)+'</strong><small>'+
      (data.sections ? section.questions.length+' questions' : section.minutes+' min'+(section.words ? ' · '+section.words+' mots minimum' : ''))+
      '</small></div><span aria-hidden="true">›</span></a>').join('')+
    (mode==='listening' && data.dictations?.length ? '<h3 class="gap-top">Dictées</h3>'+data.dictations.map((item,index)=>
      '<a class="list-row" href="#dictation/'+index+'"><strong>'+escape(item.title)+'</strong><span aria-hidden="true">›</span></a>').join('') : '')+'</section>'+
    '<aside class="stack"><section class="callout tip"><h3>Stratégies</h3>'+guidance(data.strategies)+skillLink(data.source)+
    (data.timingSource ? skillLink(data.timingSource) : '')+'</section>'+
    (data.criteria ? '<section class="panel"><h3>Critères officiels</h3>'+guidance(data.criteria)+'</section>' : '')+
    '<div>'+button('Épreuve chronométrée','#mock/'+mode,'primary','exam')+'</div></aside></div>';
}
function objectiveForm(mode,index,section,offset,values,exam=false,listened=false) {
  const isReading = mode === 'reading';
  return '<section class="panel flow"><h2 lang="en">'+escape(section.title)+'</h2>'+
    (isReading ? textSection(section.text) : '<div class="row"><button type="button" class="button secondary" data-listen="'+index+'"'+(listened?' disabled':'')+
      '>'+ (listened ? 'Audio déjà écouté' : 'Écouter la partie')+'</button><span class="meta">'+(exam ? 'Une écoute par partie.' : 'Écoute libre.')+'</span></div>')+
    (section.visual || '')+'</section>'+section.questions.map((item,i)=>questionView(item,offset+i,values?.[offset+i],multiple(item))).join('')+
    (!isReading && !exam ? '<details><summary>Transcription</summary>'+textSection(section.text)+'</details>' : '');
}
function gradeObjective(mode,sections,values) {
  const items = sections.flatMap(section=>section.questions);
  const responses = items.map((item,index)=>({index,value:values[index] || '',ok:evaluate(item,values[index])}));
  return {scope:'ielts',key:'',mode,type:ielts[mode].title,correct:responses.filter(item=>item.ok).length,total:responses.length,responses};
}
function objectiveResults(mode, sections, data, scored = false) {
  const raw = data.correct;
  const band = scored ? roughBand(raw) : null;
  let offset = 0;
  let start=0;
  const groups=sections.map(section=>{
    const replies=data.responses.slice(start,start+section.questions.length);
    start+=section.questions.length;
    return {name:section.title,skill:mode,correct:replies.filter(r=>r.ok).length,total:section.questions.length};
  });
  return '<section class="result flow" tabindex="-1" id="exam-results"><h2>Résultat</h2><strong>'+note(grade(data))+'</strong><p>'+raw+' / '+data.total+' bonnes réponses</p>'+
    (scored ? '<p>Band indicatif '+(band === null ? 'sous la plage du barème utilisé' : number(band))+
      '. Les seuils varient selon la version du test. '+link('Barème IDP IELTS',officialScale)+'</p>' : '')+'</section>'+
    priorities(groups)+sections.map(section=>'<details><summary>Corrigé · '+escape(section.title)+'</summary>'+
      (mode==='listening' ? textSection(section.text) : '')+
      section.questions.map(item=>{
        const response = data.responses[offset++] || {};
        return '<div class="question panel"><p lang="en">'+escape(item[0])+'</p>'+feedback(item,response.value || '',Boolean(response.ok))+'</div>';
      }).join('')+'</details>').join('');
}

function repertoire(value) {
  const tokens = value.toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g) || [];
  const count = new Map();
  for (const word of tokens) if (word.length > 4) count.set(word,(count.get(word)||0)+1);
  const repeated = [...count].sort((a,b)=>b[1]-a[1]).filter(([,n])=>n>=3).slice(0,5);
  const fixes = [];
  if (/(^|[.!?]\s+)[a-z]/m.test(value.trim())) fixes.push('Vérifie la majuscule au début des phrases.');
  if (/\bi\b/.test(value)) fixes.push('Écris le pronom « I » avec une majuscule.');
  if (/\b(?:informations|advices|equipments)\b/i.test(value)) fixes.push('Vérifie les indénombrables information, advice et equipment.');
  if (/\b(?:discuss about|depend of|according to me)\b/i.test(value)) fixes.push('Vérifie les expressions discuss + complément, depend on et in my opinion.');
  if (/\b(?:more better|more easier|did went|did saw)\b/i.test(value)) fixes.push('Vérifie les comparatifs irréguliers et la base verbale après did.');
  return {fixes,repeated};
}
function model(task) {
  return '<details class="mt"><summary>Voir une réponse modèle commentée</summary>'+textSection(task.model)+
    '<p>'+escape(task.tips)+'</p>'+(task.samples?.map(item=>'<details><summary>'+escape(item.title)+'</summary>'+textSection(item.text)+'<p>'+escape(item.explanation)+'</p></details>').join('') || '')+
    '</details>';
}
function taskEntry(mode,task,index,value,exam=false) {
  return '<section class="panel flow" data-task="'+index+'"><h2 lang="en">'+escape(task.title)+'</h2>'+
    textSection(task.prompt)+(task.visual || '')+
    (mode==='speaking' ? '<div class="row">'+action('Écouter les consignes', 'data-speak="'+escape(task.prompt)+'"','secondary','sound')+
      action('Enregistrer ma voix','data-rec="'+index+'"','accent-btn','mic')+
      action('Arrêter','data-rec-stop="'+index+'" hidden','secondary')+action('Transcrire ma voix','data-recognize="'+index+'"','secondary')+
      '</div><div data-recording="'+index+'"></div>' : '')+
    '<label class="field">'+(mode==='writing' ? 'Ta production' : 'Notes ou transcription de ta réponse')+
    '<textarea data-text="'+index+'" name="t'+index+'" spellcheck="'+(!exam)+'" lang="en">'+escape(value || '')+'</textarea></label>'+
    (mode==='writing' ? '<p class="meta"><span data-count="'+index+'">'+words(value || '')+'</span> mots · '+task.words+' minimum</p>' :
      (task.preparationMinutes ? '<p class="meta">'+task.preparationMinutes+' min de préparation et jusqu’à '+task.responseMinutes+' min de réponse.</p>' : ''))+
    (!exam ? model(task) : '')+'</section>';
}
function productionResults(mode,index,task,value) {
  const text = String(value||'');
  const {fixes,repeated} = repertoire(text);
  const criterion = ielts[mode].criteria;
  const hesitations = (text.toLowerCase().match(/\b(?:um|uh|erm|hmm)\b/g)||[]).length;
  return '<div class="result flow"><h2>Autoévaluer la production</h2>'+
    (mode==='writing' ? '<p>'+words(text)+' mots '+(words(text)<task.words?'· objectif de '+task.words+' mots à atteindre':'· objectif de longueur atteint')+'</p>' :
      '<p>'+hesitations+' hésitation(s) inscrite(s) dans la transcription. Écoute ton enregistrement et coche les critères que tu as travaillés.</p>')+
    (fixes.length ? guidance(fixes) : '')+(repeated.length ? '<p>Répétitions à relire '+repeated.map(([word,n])=>escape(word)+' ('+n+')').join(', ')+'. Garde les termes techniques nécessaires. Pour le reste, essaie un pronom clair ou une paraphrase.</p>' : '')+
    '<div class="flow">'+criterion.map((item,q)=>'<label class="choice"><input type="checkbox" name="'+mode+index+'criteria'+q+'"><span>'+escape(item)+'</span></label>').join('')+
    '</div><p class="meta">Prends appui sur le modèle et les descripteurs pour relire ta réponse.</p>'+model(task)+'</div>';
}
export function practiceSkill(mode,index) {
  const data = ielts[mode];
  if (!data || !Number.isInteger(index) || !(objective(mode) ? sectionsForPractice(mode) : data.tasks)[index]) return null;
  const key = practiceKey(mode,index);
  const draft = state.latest('draft',key);
  if (objective(mode)) {
    const section = sectionsForPractice(mode)[index];
    return lessonHeader('Entraînement · '+data.title,mode,index)+
      '<form id="skill-form" class="stack">'+objectiveForm(mode,index,section,0,draft?.values)+
      '<button class="button primary" type="submit">Corriger la partie</button></form><div id="skill-result" class="gap-top"></div>';
  }
  const task = data.tasks[index];
  return lessonHeader('Entraînement · '+data.title,mode,index)+
    (mode==='speaking' && task.preparationMinutes ? '<div class="row mt">'+action('Préparation · 1 min','data-start-clock="'+task.preparationMinutes+'"')+action('Réponse · 2 min','data-start-clock="'+task.responseMinutes+'"')+'</div>' :
      '<div class="mt">'+action('Démarrer le chronomètre','data-start-clock="'+task.minutes+'"')+'</div>')+
    '<div class="mt" id="skill-timer" hidden>'+timer()+'</div><form id="skill-form" class="stack mt">'+taskEntry(mode,task,index,draft?.value)+
    '<button type="submit" class="button primary">Enregistrer et autoévaluer</button></form><div id="skill-result" class="gap-top"></div>';
}
function take(form,count) {
  const data = new FormData(form);
  return Array.from({length:count},(_,index)=>String(data.get('q'+index) || '').trim());
}
export function saveWhileTyping(form,save) {
  let scheduled;
  let changed = false;
  const commit = () => {
    clearTimeout(scheduled);
    if (!changed) return;
    changed = false;
    save();
  };
  form.addEventListener('input',event=>{
    if (!event.target.matches('textarea, input')) return;
    changed = true;
    clearTimeout(scheduled);
    scheduled = setTimeout(commit,550);
  });
  form.addEventListener('change',commit);
  window.addEventListener('pagehide',commit);
  flushDraft = (discard=false) => {
    if (discard) clearTimeout(scheduled);
    else commit();
    window.removeEventListener('pagehide',commit);
  };
}
export function startClock(root,ends,onExpire, onTick=()=>{}) {
  stopTimer?.();
  const node = root.querySelector('#timer-value');
  let interval;
  let finished = false;
  const update = () => {
    const seconds = Math.max(0,Math.ceil((ends-Date.now())/1000));
    if (node) node.textContent = clockString(seconds);
    onTick(seconds);
    if (!seconds && !finished) {
      finished = true;
      clearInterval(interval);
      onExpire();
    }
  };
  interval = setInterval(update,250);
  stopTimer = () => clearInterval(interval);
  update();
}
function audioButtons(root,sections,onPlayed) {
  const controls = [...root.querySelectorAll('[data-listen]')];
  const played = new Set(controls.filter(control=>control.disabled));
  controls.forEach(control=>control.addEventListener('click',()=>{
    const index = Number(control.dataset.listen);
    const label = control.textContent;
    const started = speak(sections[index].text,.94,ok=>{
      if (ok && onPlayed) {
        control.textContent = 'Audio déjà écouté';
        played.add(control);
        onPlayed(index);
      } else {
        control.textContent = label;
      }
      controls.forEach(button=>{button.disabled=played.has(button);});
    });
    if (started) {
      controls.forEach(button=>{button.disabled=true;});
      control.textContent = 'Lecture en cours…';
    }
  }));
}
function audioStore(key, blob) {
  return new Promise((resolve,reject)=>{
    const request = indexedDB.open('english-mastery-audio',1);
    request.onupgradeneeded = () => request.result.createObjectStore('recordings');
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const database = request.result;
      const transaction = database.transaction('recordings',blob ? 'readwrite' : 'readonly');
      const store = transaction.objectStore('recordings');
      const operation = blob ? store.put(blob,key) : store.get(key);
      transaction.oncomplete = () => {database.close();resolve(operation.result);};
      transaction.onerror = () => {database.close();reject(transaction.error);};
    };
  });
}
export function clearRecordings(keys) {
  if (!keys.length) return Promise.resolve();
  return new Promise((resolve,reject)=>{
    const request = indexedDB.open('english-mastery-audio',1);
    request.onupgradeneeded = () => request.result.createObjectStore('recordings');
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      const transaction = db.transaction('recordings','readwrite');
      const store = transaction.objectStore('recordings');
      keys.forEach(key=>store.delete(key));
      transaction.oncomplete = () => {db.close();resolve();};
      transaction.onerror = () => {db.close();reject(transaction.error);};
      transaction.onabort = transaction.onerror;
    };
  });
}
export async function loadAudio(node, key) {
  try {
    const blob = await audioStore(key);
    if (blob && node.isConnected) {
      const href = URL.createObjectURL(blob);
      audioUrls.push(href);
      node.innerHTML = '<div class="row"><audio controls src="'+href+'"></audio><a class="button secondary" href="'+href+'" download="speaking-'+escape(key)+'.'+(blob.type.includes('mp4')?'m4a':'webm')+'">Télécharger l’audio</a></div>';
    }
  } catch { /* Playback is optional. */ }
}
export function recordTools(root,prefix) {
  const owner = state.activeScope();
  root.querySelectorAll('[data-recording]').forEach(async box=>{
    const key = prefix+':'+box.dataset.recording;
    const matches = state.list('speaking').filter(event=>event.data.recordingBase===key);
    if (matches.length) await loadAudio(box,matches.at(-1).data.recordingKey);
  });
  root.querySelectorAll('[data-rec]').forEach(button=>button.addEventListener('click',async()=>{
    if (recordingStop) return;
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      toast('L’enregistrement vocal est indisponible dans ce navigateur.');
      return;
    }
    let stream;
    button.disabled = true;
    try {
      stream = await navigator.mediaDevices.getUserMedia({audio:true});
      if (!button.isConnected) { stream.getTracks().forEach(track=>track.stop());return; }
      const recorder = new MediaRecorder(stream);
      const parts = [];
      const index = button.dataset.rec;
      const stop = root.querySelector('[data-rec-stop="'+index+'"]');
      const recording = root.querySelector('[data-recording="'+index+'"]');
      const started = Date.now();
      const base = prefix+':'+index;
      const key = base+':'+started;
      recorder.ondataavailable = event=>{ if (event.data.size) parts.push(event.data); };
      recordingStop = () => { if (recorder.state!=='inactive') recorder.stop(); stream.getTracks().forEach(track=>track.stop()); };
      recorder.onstop = async () => {
        recordingStop = undefined;
        stream.getTracks().forEach(track=>track.stop());
        button.disabled = false;
        stop.hidden = true;
        const blob = new Blob(parts,{type:recorder.mimeType});
        if (!blob.size || owner!==state.activeScope()) return;
        try {
          await audioStore(key,blob);
          if (owner!==state.activeScope()) return;
          state.record('speaking',{key,type:'Enregistrement vocal',recordingKey:key,recordingBase:base,seconds:Math.round((Date.now()-started)/1000)});
          await loadAudio(recording,key);
          toast('Enregistrement sauvegardé dans ce navigateur.');
        } catch { toast('L’enregistrement ne peut pas être sauvegardé.'); }
      };
      stop.onclick = recordingStop;
      recorder.start();
      stop.hidden = false;
      recording.textContent = 'Enregistrement en cours…';
    } catch {
      stream?.getTracks().forEach(track=>track.stop());
      toast('Le micro est indisponible ou son accès a été refusé.');
      button.disabled = false;
    }
  }));
  root.querySelectorAll('[data-recognize]').forEach(button=>button.addEventListener('click',()=>{
    const Class = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Class) return toast('Ce navigateur ne propose pas la transcription vocale.');
    if (recognition) return;
    if (!window.confirm('Autoriser la transcription par le service vocal du navigateur ? Le navigateur peut envoyer l’audio à son fournisseur de reconnaissance.')) return;
    const textarea = root.querySelector('[data-text="'+button.dataset.recognize+'"]');
    const instance = new Class();
    recognition = instance;
    instance.lang = 'en-GB';
    instance.continuous = true;
    let next = 0;
    button.disabled = true;
    instance.onresult = event=>{
      while (next < event.results.length && event.results[next].isFinal) {
        textarea.value += (textarea.value ? ' ' : '')+event.results[next++][0].transcript.trim();
        textarea.dispatchEvent(new Event('input',{bubbles:true}));
      }
    };
    instance.onerror = ()=>toast('La reconnaissance n’a pas abouti.');
    instance.onend = ()=>{ if (recognition === instance) recognition = undefined;button.disabled = false; };
    try { instance.start(); } catch { recognition = undefined;button.disabled = false;toast('La reconnaissance est indisponible.'); }
  }));
}
export function mountSkill(root,mode,index) {
  const form = root.querySelector('#skill-form');
  if (!form) return;
  const data = ielts[mode], key = practiceKey(mode,index);
  if (objective(mode)) {
    const sections = sectionsForPractice(mode);
    const section = sections[index];
    audioButtons(root,sections);
    saveWhileTyping(form,()=>state.record('draft',{key,values:take(form,section.questions.length)}));
    form.addEventListener('submit',event=>{
      event.preventDefault();
      const values = take(form,section.questions.length);
      const result = gradeObjective(mode,[section],values);
      state.record('attempt',{...result,key,type:section.title});
      const output = root.querySelector('#skill-result');
      output.innerHTML = objectiveResults(mode,[section],result);
      output.querySelector('#exam-results').focus();
    });
    return;
  }
  const task = data.tasks[index];
  root.querySelectorAll('[data-start-clock]').forEach(button=>button.addEventListener('click',()=>{
    root.querySelector('#skill-timer').hidden = false;
    startClock(root,Date.now()+Number(button.dataset.startClock)*60000,()=>toast('Temps écoulé.'));
  }));
  const area = form.querySelector('textarea');
  const count = form.querySelector('[data-count]');
  area.addEventListener('input',()=>{
    if (count) count.textContent = words(area.value);
  });
  saveWhileTyping(form,()=>state.record('draft',{key,value:area.value}));
  if (mode === 'speaking') recordTools(root,key);
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if (!area.value.trim() && mode==='writing') {area.focus();return;}
    state.record(mode,{key,type:task.title,value:area.value,count:words(area.value)});
    root.querySelector('#skill-result').innerHTML = productionResults(mode,index,task,area.value);
    root.querySelector('#skill-result').scrollIntoView({block:'start'});
  });
}
export function mockPage(mode,step,eventId) {
  if (mode === undefined) {
    const starts = modes.map(item=> {
      const result = resultsFor(item).at(-1);
      const detail = result ? (objective(item) ? result.data.correct+'/40 · '+stamp(result.at) : 'Production consignée · '+stamp(result.at)) : 'À commencer';
      return '<a href="#mock/'+item+'" class="list-row"><div><strong>'+escape(ielts[item].title)+'</strong><small>'+escape(detail)+'</small></div>'+pill(ielts[item].minutes+' min')+'</a>';
    }).join('');
    return title('IELTS Academic','Examens blancs','Une simulation originale du format sur ordinateur, à réaliser épreuve par épreuve.')+
      '<div class="split"><section class="panel flow"><h2>Les quatre épreuves</h2><p>Les corrections deviennent accessibles après la soumission de chaque épreuve.</p>'+starts+'</section>'+
      '<aside class="panel flow"><h3>Calculer l’Overall Band</h3><p>Saisis tes quatre notes IELTS ou des estimations fournies par un enseignant.</p><form id="band-form" class="flow">'+modes.map(item=>
        '<label class="field">'+ielts[item].title+'<input type="number" name="'+item+'" min="0" max="9" step="0.5" required></label>').join('')+
      '<button class="button primary" type="submit">Calculer</button><output id="band-result" class="pill purple" aria-live="polite">—</output></form>'+skillLink({label:'Règles officielles d’arrondi',url:scoring})+'</aside></div>'+paperList();
  }
  const data = ielts[mode];
  if (!data) return null;
  const key = formKey(mode);
  const previous = resultsFor(mode);
  const recorded = eventId ? previous.find(event=>event.id===eventId) : previous.at(-1);
  const draft = state.latest('mock-draft',key);
  if (step==='result' && recorded) {
    return title('Examen blanc · IELTS Academic',data.title)+
      (objective(mode) ? objectiveResults(mode,data.sections,recorded.data,true) :
        data.tasks.filter(task=>task.mock).map((task,i)=>productionResults(mode,i,task,recorded.data.values?.[i])).join('')+productionRating(recorded,mode))+
      '<div class="row mt">'+button('Enchaîner avec '+ielts[ordered(mode)].title,'#mock/'+ordered(mode),'primary')+button('Examens blancs','#mock')+'</div>';
  }
  if (step==='run' && draft?.until) {
    let offset = 0;
    const isObjective = objective(mode);
    return title('Examen blanc en cours',data.title,'Relis tes réponses avant la fin du temps imparti.')+timer()+
      '<div id="phase-label" class="meta mt"></div><form id="mock-form" class="stack mt">'+
      (isObjective ? data.sections.map((section,index)=>{
        const start = offset;
        offset += section.questions.length;
        return objectiveForm(mode,index,section,start,draft.values,true,draft.played?.includes(index));
      }).join('') : data.tasks.filter(task=>task.mock).map((task,index)=>taskEntry(mode,task,index,draft.values?.[index],true)).join(''))+
      '<button class="button primary" type="submit">Soumettre l’épreuve</button></form>';
  }
  return title('Examen blanc',data.title,data.summary)+'<section class="panel flow"><div class="row">'+pill(data.minutes+' minutes','purple')+
    (data.sections ? pill(data.sections.flatMap(section=>section.questions).length+' questions') : pill(data.tasks.filter(task=>task.mock).length+' parties'))+'</div>'+
    '<p>'+(mode==='listening'?'Vérifie la voix anglaise et le volume avec un entraînement. Les transcriptions restent masquées pendant l’épreuve.':
      mode==='speaking'?'Les consignes et le chronomètre guident l’exercice. Tu peux activer le micro pour enregistrer ta réponse.':
      'Le chronomètre démarre avec l’épreuve et continue si tu changes de page.')+'</p>'+
    '<div class="row">'+(draft?.until ? button('Reprendre l’épreuve','#mock/'+mode+'/run','primary') :
      action('Démarrer l’épreuve','data-start-mock="'+mode+'"','primary','exam'))+
    (recorded ? button('Consulter le dernier résultat','#mock/'+mode+'/result') : '')+button('Retour aux examens','#mock')+'</div>'+
    skillLink(data.source)+'</section>';
}
export function mountMock(root,mode,step) {
  mountRating(root);
  const calculator = root.querySelector('#band-form');
  if (calculator) {
    calculator.addEventListener('submit',event=>{
      event.preventDefault();
      const form = new FormData(calculator);
      const score = overall(modes.map(key=>Number(form.get(key))));
      root.querySelector('#band-result').textContent = score === null ? 'Notes invalides' : number(score)+' / 9';
    });
    return;
  }
  const data = ielts[mode];
  if (!data) return;
  const start = root.querySelector('[data-start-mock]');
  if (start) {
    start.onclick = ()=>{
      const started = Date.now();
      state.record('mock-draft',{key:formKey(mode),started,until:started+(mode==='listening'?listeningSeconds:data.minutes*60)*1000,values:[],played:[]});
      location.hash = 'mock/'+mode+'/run';
    };
    return;
  }
  const form = root.querySelector('#mock-form');
  if (!form || step!=='run') return;
  const draft = state.latest('mock-draft',formKey(mode));
  const played = new Set(draft.played || []);
  const isObjective = objective(mode);
  const len = isObjective ? data.sections.flatMap(section=>section.questions).length : data.tasks.filter(task=>task.mock).length;
  const getResponses = () => isObjective ? take(form,len) :
    Array.from({length:len},(_,index)=>form.querySelector('[data-text="'+index+'"]').value);
  let finished = false;
  const save = () => {
    if (!finished) state.record('mock-draft',{...draft,values:getResponses(),played:[...played]});
  };
  const submit = () => {
    if (finished) return;
    finished = true;
    stopTimer?.();
    recordingStop?.();
    const values = getResponses();
    const grade = isObjective ? gradeObjective(mode,data.sections,values) : {};
    state.record('mock',{...grade,key:formKey(mode),mode,type:data.title,values});
    state.record('mock-draft',{key:formKey(mode),until:null});
    location.hash = 'mock/'+mode+'/result';
  };
  form.addEventListener('submit',event=>{event.preventDefault();submit();});
  saveWhileTyping(form,save);
  form.addEventListener('input',event=>{
    const index = event.target.dataset.text;
    const counter = index === undefined ? null : form.querySelector('[data-count="'+index+'"]');
    if (counter) counter.textContent = words(event.target.value);
  });
  if (isObjective) audioButtons(root,data.sections,index=>{played.add(index);save();});
  if (mode==='speaking') recordTools(root,formKey(mode));
  const phase = root.querySelector('#phase-label');
  startClock(root,draft.until,submit,remaining=>{
    if (mode==='writing') phase.textContent = remaining>2400 ? 'Temps conseillé · Task 1' : 'Temps conseillé · Task 2';
    if (mode==='speaking') phase.textContent = remaining>480 ? 'Part 1' : remaining>420 ? 'Part 2 · préparation' : remaining>300 ? 'Part 2 · réponse' : remaining>240 ? 'Part 2 · transition' : 'Part 3';
    if (mode==='listening' && remaining<=120) phase.textContent = 'Dernières minutes · vérifie tes réponses';
  });
}
export function dictationPage(index) {
  const item = ielts.listening.dictations?.[index];
  if (!item) return null;
  return title('IELTS Listening','Dictée · '+item.title,item.tip)+
    '<section class="panel flow"><button class="button secondary" data-speak="'+escape(item.text)+'">Écouter la dictée</button>'+
    '<form id="dictation-form" class="flow"><label class="field">Recopie le texte entendu<textarea name="text" lang="en" spellcheck="false"></textarea></label>'+
    '<button class="button primary">Corriger</button></form><div data-dictation-result></div></section>';
}
export function mountDictation(root,index) {
  const form = root.querySelector('#dictation-form');
  const item = ielts.listening.dictations?.[index];
  form?.addEventListener('submit',event=>{
    event.preventDefault();
    const value = form.text.value.trim();
    const correct = evaluate(['',item.text,item.tip],value,false);
    state.record('attempt',{key:'dictation:'+index,scope:'ielts',mode:'listening',type:'Dictée · '+item.title,correct:Number(correct),total:1,responses:[{index:0,value,ok:correct}]});
    root.querySelector('[data-dictation-result]').innerHTML = feedback(['',item.text,item.tip],value,correct);
  });
}
