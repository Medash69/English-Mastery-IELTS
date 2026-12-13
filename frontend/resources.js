import * as state from './state.js';
import {courseFiles} from './content/dreem.js';
import {title,tile,button,action,empty,escape,link,pill,options,toast} from './ui.js';

const platforms = [
  {name:'IELTS Academic – sample test questions',body:'Questions, audios et corrigés du format Academic. Les quatre compétences sont couvertes.',url:'https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test',mark:'IELTS officiel'},
  {name:'British Council – IELTS Academic practice',body:'Entraînements Listening, Reading, Writing et Speaking classés par épreuve.',url:'https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic',mark:'Partenaire IELTS'},
  {name:'IDP – IELTS on Computer Familiarisation',body:'Interface proche de l’examen. Les exercices proposés sur cette page se font sans chronomètre.',url:'https://ielts.idp.com/about/ielts-familiarisation-tests',mark:'Partenaire IELTS'},
  {name:'Cambridge English – C1 Advanced',body:'Sujets et supports pour travailler le niveau C1 du CECRL. Cet examen possède son propre format.',url:'https://www.cambridgeenglish.org/exams-and-tests/qualifications/advanced/preparation/',mark:'CECRL C1'}
];
const local = [
  ...courseFiles,
  {name:'Listening Practice Test 15',paper:'listening-15-paper', audio:['listening-15-1','listening-15-2','listening-15-3'],body:'Série de pratique avec trois fichiers audio fournis dans le dossier.'},
  {name:'Listening Test 1',paper:'listening-1-paper',audio:['listening-1-audio'],body:'Série distincte avec un enregistrement continu fourni.'},
  {name:'Listening answer sheet',paper:'listening-sheet'},
  {name:'Reading B2',paper:'reading-b2'},
  {name:'TikTok & Teen Safety – Reading Comprehension',paper:'reading-safety'},
  {name:'Speaking Task 1',paper:'speaking-1'},
  {name:'IELTS Academic Vocabulary List',paper:'academic-lexicon'}
];
const materialURL = id=>'/api/materials/'+encodeURIComponent(id);
function localBlock(item,available) {
  if (!available.includes(item.paper)) return '';
  return '<details><summary lang="en">'+escape(item.name)+'</summary><div class="flow">'+
    (item.body ? '<p>'+escape(item.body)+'</p>' : '')+
    '<p>'+link('Ouvrir le PDF',materialURL(item.paper))+'</p>'+
    (item.audio || []).filter(id=>available.includes(id)).map((id,index)=>
      '<div><p class="meta">Audio '+(index+1)+'</p><audio controls preload="none" src="'+materialURL(id)+'"></audio></div>'
    ).join('')+'</div></details>';
}
export function resourcesPage() {
  return title('Préparation et références','Ressources IELTS et C1','Compare les exercices de la plateforme au format Academic et accède à tes supports locaux.')+
    '<section class="stack"><div class="grid">'+platforms.map(item=>'<article class="panel flow"><div>'+pill(item.mark,'purple')+
      '</div><h2 class="section-title" lang="en">'+escape(item.name)+'</h2><p>'+escape(item.body)+'</p><div>'+link('Accéder à la ressource',item.url)+'</div></article>').join('')+
    '</div><div class="split"><section class="panel flow"><h2>Documents et audios fournis</h2>'+
    '<p>Ces supports locaux servent à t’entraîner. Leur provenance comme sujets officiels n’a pas pu être confirmée.</p><div id="local-materials">'+empty('Chargement des supports locaux…')+'</div></section>'+
    '<aside class="panel flow"><h2>Dictionnaire en ligne</h2><p>Recherche un mot anglais. Seul ce mot est envoyé à Free Dictionary API.</p>'+
    '<form id="api-dictionary" class="flow"><label class="field">Mot anglais<input name="word" type="text" maxlength="45" placeholder="evidence" required></label>'+
    '<button type="submit" class="button primary">Chercher</button></form><div id="api-dictionary-result" aria-live="polite"></div><p class="meta">'+
    link('Documentation Free Dictionary API','https://dictionaryapi.dev/')+'</p></aside></div>'+
    '<section class="panel flow"><h2>Noter une pratique externe</h2><p>Après avoir terminé une ressource ailleurs, ajoute toi-même le résultat à ton historique.</p>'+
    '<form id="external-result"><div class="filters"><label class="field">Activité<select name="activity">'+
    options([...platforms,...local].map(item=>item.name),'')+'</select></label>'+
    '<label class="field">Bonnes réponses<input name="correct" type="number" min="0" max="1000" required></label>'+
    '<label class="field">Nombre de questions<input name="total" type="number" min="1" max="1000" required></label></div>'+
    '<div class="row"><button class="button primary" type="submit">Enregistrer le résultat</button>'+button('Historique des tests','#tests')+'</div></form></section></section>';
}
export function mountResources(root) {
  const materials = root.querySelector('#local-materials');
  fetch('/api/materials',{signal:AbortSignal.timeout(3500)}).then(response=>response.ok ? response.json() : Promise.reject())
    .then(data=>{
      const ids = Array.isArray(data) ? data : data.ids || data.materials || [];
      const available = ids.map(item=>typeof item==='string' ? item : item.id);
      if (!materials.isConnected) return;
      materials.innerHTML = local.map(item=>localBlock(item,available)).join('') || empty('Aucun support local disponible. Vérifie le dossier ANGLAIS à côté du projet.');
    }).catch(()=>{
      if (materials.isConnected) materials.innerHTML = empty('Le serveur local doit être démarré pour ouvrir les fichiers.');
    });
  root.querySelector('#api-dictionary').addEventListener('submit',async event=>{
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const result = root.querySelector('#api-dictionary-result');
    const word = String(values.get('word')).trim().toLowerCase();
    if (!/^[a-z][a-z'-]{0,44}$/.test(word)) {
      result.textContent = 'Saisis un seul mot en anglais.';
      return;
    }
    const submit = event.currentTarget.querySelector('button');
    submit.disabled = true;
    result.textContent = 'Recherche en cours…';
    try {
      const response = await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/'+encodeURIComponent(word),
        {signal:AbortSignal.timeout(7000),credentials:'omit',referrerPolicy:'no-referrer'});
      if (response.status===404) {result.textContent='Ce mot est absent de ce dictionnaire.';return;}
      if (!response.ok) throw Error();
      const entries = await response.json();
      const top = entries?.[0];
      if (!top || !Array.isArray(top.meanings)) throw Error();
      const ipa = top.phonetic || top.phonetics?.find(item=>item.text)?.text;
      const source = (top.sourceUrls || []).find(url=>typeof url==='string' && url.startsWith('https://en.wiktionary.org/'));
      result.innerHTML = '<div class="callout tip" lang="en"><h3>'+escape(top.word || word)+'</h3>'+
        (ipa ? '<p>'+escape(ipa)+'</p>' : '')+
        top.meanings.slice(0,3).map(meaning=>'<p><strong>'+escape(meaning.partOfSpeech)+'</strong> '+escape(meaning.definitions?.[0]?.definition || '')+'</p>').join('')+
        (source ? '<p>'+link('Wiktionary',source)+'</p>' : '')+'</div>';
    } catch {result.textContent='Dictionnaire indisponible. Le vocabulaire intégré reste accessible.';}
    finally {submit.disabled = false;}
  });
  root.querySelector('#external-result').addEventListener('submit',event=>{
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const correct = Number(values.get('correct')), total = Number(values.get('total'));
    if (!Number.isInteger(total) || total<1 || !Number.isInteger(correct) || correct<0 || correct>total) {
      toast('Le nombre de bonnes réponses doit être compris entre zéro et le total.');
      return;
    }
    const type = 'Résultat saisi · '+String(values.get('activity'));
    state.record('attempt',{key:'external:'+String(values.get('activity')),scope:'external',type,correct,total,responses:[]});
    event.currentTarget.reset();
    toast('Résultat enregistré dans l’historique.');
  });
}
