import {vocabulary,categories} from './content/vocabulary.js';
import {irregular} from './conjugation.js';
import {lessons,lessonById,knowledgeGaps} from './curriculum.js';
import {answer, reviewDate} from './learning.js';
import * as state from './state.js';
import {escape, title, pill, options, empty, action, button, speakButton, fold, toast, stamp, link} from './ui.js';
import {getLanguage, localizedLesson, tr} from './i18n.js';

const vocabularyById = new Map(vocabulary.map(item=>[item.en,item]));
const verbById = new Map(irregular.map(item=>[item.base,item]));
export const levels = [...new Set(vocabulary.map(item=>item.level))].sort();
const valueArray = value=>Array.isArray(value)?value.join(', '):String(value || '');
const flashKey = (type,key) => type+':'+key;
const chunk = 24;
const englishView = () => getLanguage() === 'en';
function lexiconMatches(search, category, level) {
  const query = fold(search.trim());
  return vocabulary.filter(item=>(!category||item.category===category)&&(!level||item.level===level)&&
    (!query||fold([item.en,item.definition,tr(item.category),englishView()?'':item.fr].join(' ')).includes(query)));
}
function detail(label, value, language='en') {
  return value ? '<p><strong>'+label+'</strong> <span lang="'+language+'">'+escape(valueArray(value))+'</span></p>' : '';
}
function vocabCard(item) {
  return '<details><summary><strong lang="en" data-i18n-ignore>'+escape(item.en)+'</strong> <span class="meta" data-i18n-ignore>· '+escape(englishView()?item.definition:item.fr)+'</span></summary><div class="flow">'+
    '<div class="row">'+pill(item.category,'purple')+pill(item.level)+speakButton('Écouter',item.en)+'</div>'+
    detail('Catégorie grammaticale',tr(item.pos),getLanguage())+detail('Définition',item.definition)+detail('Prononciation IPA',item.ipa)+
    (item.ipaSource ? '<p class="meta">'+link('Vérifier dans Cambridge Dictionary',item.ipaSource)+'</p>' : '')+
    detail('Synonymes',item.synonyms)+detail('Antonymes',item.antonyms)+detail('Collocations',item.collocations)+detail('Exemple',item.example)+
    '<div class="row">'+action('Ajouter aux flashcards','data-track="'+escape(flashKey('word',item.en))+'"','accent-btn','cards')+
    button('Pratiquer','#word/'+encodeURIComponent(item.en))+'</div></div></details>';
}
function verbCard(item) {
  return '<tr><td lang="en"><strong>'+escape(item.base)+'</strong></td><td lang="en">'+escape(item.past.replaceAll('|',' / '))+'</td>'+
    '<td lang="en">'+escape(item.participle.replaceAll('|',' / '))+'</td><td lang="'+getLanguage()+'">'+escape(tr(item.fr))+'</td><td lang="en">'+escape(item.ipa||'—')+'</td>'+
    '<td lang="en">'+escape(item.example || '—')+'</td><td><div class="row">'+speakButton('Écouter',[item.base,item.past.split('|')[0],item.participle.split('|')[0]].join('. '))+
    action('Réviser','data-track="'+escape(flashKey('verb',item.base))+'"','accent-btn','cards')+button('Pratiquer','#verb/'+encodeURIComponent(item.base))+'</div></td></tr>';
}
export function vocabularyPage() {
  return title('Mots et expressions','Vocabulaire',vocabulary.length+' entrées réparties par thème, des unités B1 à l’anglais académique et à la Data Science.')+
    '<section class="panel flow"><div class="filters"><label class="field">Recherche<input type="search" id="lex-query" placeholder="'+(englishView()?'E.g. refund or money back':'Ex. refund ou remboursement')+'"></label>'+
      '<label class="field">Thème<select id="lex-category">'+options([['','Tous les thèmes'],...categories],'')+'</select></label>'+
      '<label class="field">Niveau<select id="lex-level">'+options([['','Tous les niveaux'],...levels],'')+'</select></label></div>'+
    '<div id="lex-results"></div></section>';
}
export function verbsPage() {
  return title('V1, V2 et V3','Verbes irréguliers',irregular.length+' verbes avec leurs trois formes, traduction, audio et révision.')+
    '<section class="panel flow"><label class="field">Filtrer les verbes<input id="verb-query" type="search" placeholder="'+(englishView()?'E.g. write or wrote':'Ex. write ou écrire')+'"></label>'+
    '<div id="verb-results"></div></section><div class="row mt">'+button('Conjugueur','#conjugation','primary')+button('Flashcards','#flash')+'</div>';
}
function mountList(root,type) {
  const isVerb = type==='verb';
  const query = root.querySelector(isVerb?'#verb-query':'#lex-query');
  const category = root.querySelector('#lex-category');
  const level = root.querySelector('#lex-level');
  const target = root.querySelector(isVerb?'#verb-results':'#lex-results');
  let page = 0;
  function draw() {
    const search = fold(query.value.trim());
    const items = isVerb ? irregular.filter(item=>fold([item.base,item.past,item.participle,tr(item.fr)].join(' ')).includes(search)) :
      lexiconMatches(query.value,category.value,level.value);
    const length = Math.max(1,Math.ceil(items.length/chunk));
    page = Math.min(page,length-1);
    const shown = items.slice(page*chunk,(page+1)*chunk);
    target.innerHTML = '<p class="meta" aria-live="polite">'+tr(items.length+' résultat'+(items.length===1?'':'s'))+'</p>'+
      (!shown.length ? empty('Aucune entrée ne correspond aux filtres.') :
        isVerb ? '<div class="scroll-table"><table class="table-list"><thead><tr>'+['V1','V2','V3',englishView()?'Meaning':'Français','IPA','Exemple','Pratique'].map(label=>'<th scope="col">'+label+'</th>').join('')+
        '</tr></thead><tbody>'+shown.map(verbCard).join('')+'</tbody></table></div>' : '<div class="mt">'+shown.map(vocabCard).join('')+'</div>')+
      (length>1 ? '<div class="row spaced mt">'+action('Précédent','data-page="-1"'+(page===0?' disabled':''))+'<span class="meta">Page '+(page+1)+' / '+length+'</span>'+
        action('Suivant','data-page="1"'+(page+1===length?' disabled':''))+'</div>' : '');
  }
  const reset = ()=>{page=0;draw();};
  query.addEventListener('input',reset);
  category?.addEventListener('change',reset);
  level?.addEventListener('change',reset);
  target.addEventListener('click',event=>{
    const control = event.target.closest('[data-page]');
    if (!control) return;
    page += Number(control.dataset.page);draw();
    query.focus({preventScroll:false});
  });
  draw();
}
export const mountVocabulary = root=>mountList(root,'word');
export const mountVerbs = root=>mountList(root,'verb');

function cardDetails(key) {
  const at = key.indexOf(':');
  const name = key.slice(at+1);
  const kind = key.slice(0,at);
  if (kind==='word') {
    const item = vocabularyById.get(name);
    return item && {kind,label:item.en,back:englishView()?item.definition:item.fr,supplement:item.example || (englishView()?'':item.definition),spoken:item.en};
  }
  if (kind==='verb') {
    const item = verbById.get(name);
    return item && {kind,label:item.base,back:item.past.replaceAll('|',' / ')+' · '+item.participle.replaceAll('|',' / '),
      supplement:item.example || item.fr,spoken:[item.base,item.past.split('|')[0],item.participle.split('|')[0]].join('. ')};
  }
  if (kind==='grammar') {
    const original = lessonById.get(name);
    const item = original && localizedLesson(original);
    return item && {kind,label:item.title,back:item.important.join(' '),supplement:item.examples[0][0],spoken:item.examples[0][0]};
  }
  return null;
}
export function track(key,stage=0) {
  if (!cardDetails(key)) return false;
  if (stage===0 && state.latest('review',key)) return false;
  const at = new Date().toISOString();
  state.record('review',{key,stage,due:stage===0 ? at : reviewDate(at,stage)});
  return true;
}
const reviewLabel = kind=>({grammar:'Grammaire',word:'Vocabulaire',verb:'Verbe irrégulier'})[kind];
export function reviewQueue() {
  const current = new Map(state.list('review').map(event=>[event.data.key,event.data]));
  return [...current.values()].filter(item=>typeof item.key==='string'&&cardDetails(item.key))
    .sort((a,b)=>String(a.due).localeCompare(String(b.due)));
}
export function flashPage(selected) {
  const now = new Date().toISOString();
  const items = reviewQueue(), due = items.filter(item=>item.due <= now);
  const candidates = [...knowledgeGaps().map(item=>item.lesson),...lessons].slice(0,5);
  const key = selected && cardDetails(selected) ? selected : due[0]?.key;
  const detailCard = key && cardDetails(key);
  return title('Révision espacée','Flashcards','Rappelle-toi la réponse avant de retourner la carte et choisis ton niveau de confiance.')+
    '<div class="split"><section class="stack">'+(detailCard ?
      '<div class="panel flash-card" id="flash-active"><div>'+pill(reviewLabel(detailCard.kind),'purple')+'</div><h2 lang="'+(detailCard.kind==='grammar'?getLanguage():'en')+'">'+escape(detailCard.label)+'</h2>'+
      '<div><button type="button" class="button primary" id="reveal-card">Retourner la carte</button></div>'+
      '<div id="flash-response" class="flow" hidden><p><strong>'+escape(detailCard.back)+'</strong></p><p>'+escape(detailCard.supplement || '')+'</p>'+
      speakButton('Écouter',detailCard.spoken)+'<div class="row" style="justify-content:center">'+
      ['À revoir','Difficile','Bien compris','Facile'].map((name,i)=>action(name,'data-review="'+i+'" data-key="'+escape(key)+'"',i>1?'primary':'secondary')).join('')+'</div></div></div>' :
      '<div class="panel flow"><h2>Révisions du jour</h2>'+empty('Aucune carte à revoir pour le moment.')+
      '<div class="row">'+button('Choisir des mots','#vocabulary')+button('Choisir des verbes','#verbs')+'</div></div>')+
      '<section class="panel"><h3>Cartes de grammaire suggérées</h3>'+[...new Map(candidates.map(item=>[item.id,item])).values()].map(item=>
        '<div class="list-row"><strong>'+escape(item.title)+'</strong>'+action('Ajouter','data-track="grammar:'+item.id+'"','accent-btn','cards')+'</div>').join('')+'</section></section>'+
      '<aside class="panel flow"><h3>Calendrier des cartes</h3><strong>'+due.length+' à revoir</strong>'+
      (items.length ? items.slice(0,20).map(item=>'<a class="list-row" href="#flash/'+encodeURIComponent(item.key)+'"><div><strong>'+escape(cardDetails(item.key).label)+'</strong><small>'+
        (item.due<=now?'Aujourd’hui':stamp(item.due))+'</small></div><span>'+pill(reviewLabel(cardDetails(item.key).kind))+'</span></a>').join('') :
        '<p>Ajoute une carte depuis un cours, une erreur ou le lexique.</p>')+'</aside></div>';
}
export function mountFlash(root,render) {
  root.querySelector('#reveal-card')?.addEventListener('click',event=>{
    event.target.hidden = true;
    root.querySelector('#flash-response').hidden = false;
  });
  root.querySelectorAll('[data-review]').forEach(control=>control.addEventListener('click',()=>{
    const key = control.dataset.key;
    const ratings = [1,1,2,3];
    const rating = Number(control.dataset.review);
    const old = state.latest('review',key)?.stage || 0;
    const stage = rating<2 ? ratings[rating] : Math.min(5,Math.max(ratings[rating],old+(rating===3?2:1)));
    track(key,stage);
    toast('Révision planifiée.');
    if (location.hash==='#flash') render(); else location.hash='flash';
  }));
}
export function drillPage(kind,id) {
  const word = kind==='word' ? vocabularyById.get(id) : verbById.get(id);
  if (!word) return null;
  const definitionDrill = kind==='word' && englishView();
  const prompt = kind==='word' ? (definitionDrill ? word.definition : 'Traduis en français') : 'Écris le prétérit (V2) et le participe passé (V3)';
  const label = word.en || word.base;
  return title(kind==='word'?'Vocabulaire':'Verbes irréguliers',definitionDrill?'Find the word or phrase':label,prompt)+
    '<section class="panel flow"><div class="row">'+(kind==='verb'?pill(word.fr,'purple'):pill(word.category,'purple'))+
    (definitionDrill?'':speakButton('Écouter',label))+'</div><form id="word-drill" class="flow">'+
    (kind==='word' ? '<label class="field">'+(definitionDrill?'Your answer':'Traduction')+'<input name="first" required></label>' :
      '<div class="filters"><label class="field">V2<input name="first" required></label><label class="field">V3<input name="second" required></label></div>')+
    '<button class="button primary">Corriger</button></form><div id="drill-result" aria-live="polite"></div>'+
    (definitionDrill?'':('<div>'+action('Ajouter aux flashcards','data-track="'+escape(flashKey(kind,label))+'"','secondary','cards')+'</div>'))+'</section>';
}
export function mountDrill(root,kind,id) {
  const form = root.querySelector('#word-drill');
  const item = kind==='word' ? vocabularyById.get(id) : verbById.get(id);
  form?.addEventListener('submit',event=>{
    event.preventDefault();
    const fields = new FormData(form);
    const definitionDrill = kind==='word' && englishView();
    const targets = kind==='word' ? [definitionDrill?item.en:item.fr] : [item.past,item.participle];
    const values = ['first','second'].slice(0,targets.length).map(name=>String(fields.get(name)||''));
    const results = values.map((value,i)=>answer(value,targets[i],
      kind==='word'?targets[i].split(/\s*;\s*|\s*\/\s*/).filter(variant=>variant!==targets[i]):[]));
    state.record('attempt',{key:kind+':'+id,scope:kind,type:kind==='word'?(definitionDrill?'Vocabulaire':'Traduction'):'Verbe irrégulier',
      correct:results.filter(Boolean).length,total:results.length,responses:values.map((value,index)=>({index,value,ok:results[index]}))});
    root.querySelector('#drill-result').innerHTML = '<div class="feedback" data-ok="'+results.every(Boolean)+'"><p><strong>'+
      (results.every(Boolean)?'Bonne réponse':'À revoir')+'</strong></p>'+
      values.map((value,index)=>'<p>Ta réponse <span data-i18n-ignore>'+escape(value)+'</span> · Corrigé <span data-i18n-ignore>'+escape(targets[index].replaceAll('|',' / '))+'</span></p>').join('')+
      '<p>'+escape(kind==='word'?(definitionDrill?item.definition:'Dans ce thème, « '+id+' » correspond à « '+item.fr+' ».'):'Le prétérit sert pour un fait passé terminé. Le participe suit have dans les temps perfect.')+'</p>'+
      detail('Exemple',item.example)+(definitionDrill?'<div class="row">'+speakButton('Écouter',id)+action('Ajouter aux flashcards','data-track="'+escape(flashKey(kind,id))+'"','secondary','cards')+'</div>':'')+'</div>';
  });
}
