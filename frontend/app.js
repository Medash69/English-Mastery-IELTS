import * as state from './state.js';
import {mastery} from './learning.js';
import {lessonById,moduleById,catalogPage,catalogCards,modulePage,lessonPage,searchHits,navigatePage} from './curriculum.js';
import {exercisePage,mountExercise,diagnosticPage,mountDiagnostic} from './practice.js';
import {conjugationPage,mountConjugation} from './conjugation.js';
import {vocabularyPage,verbsPage,flashPage,drillPage,mountVocabulary,mountVerbs,mountFlash,mountDrill,track} from './lexicon.js';
import {ieltsHome,skillPage,practiceSkill,mountSkill,mockPage,mountMock,dictationPage,mountDictation,cleanExam} from './exam.js';
import {dashPage,pathPage,gapsPage,historyPage,mountHistory,planPage,mountPlan,settingsPage,mountSettings,applyLook,showStorage,exportJSON,sourcesPage} from './progress.js';
import {profilePage,mountProfile} from './profile.js';
import {resourcesPage,mountResources} from './resources.js';
import {placementPage,mountPlacement} from './ielts-diagnostic.js';
import {paperPage,mountPaper} from './papers.js';
import {exportText} from './progress.js';
import {setLanguage,translateView,observeTranslations,tr} from './i18n.js';
import {escape,icon,title,button,speak,toast} from './ui.js';

const navigation = [
  ['Apprendre',[
    ['home','Tableau de bord','home'],['path','Mon parcours','course'],['diagnostic','Test de niveau','target'],
    ['grammar','Grammaire','book'],['conjugation','Conjugaison','conjugate'],['exercises','Exercices','bolt'],
    ['vocabulary','Vocabulaire','words'],['verbs','Verbes irréguliers','conjugate']
  ]],
  ['IELTS Academic',[
    ['ielts/listening','Listening','head'],['ielts/reading','Reading','book'],['ielts/writing','Writing','pen'],
    ['ielts/speaking','Speaking','mic'],['mock','Examens blancs','exam'],['resources','Ressources IELTS et C1','book']
  ]],
  ['Ma progression',[
    ['weak','Mes points faibles','alert'],['flash','Flashcards','cards'],['plan','Planning','calendar'],
    ['tests','Historique des tests','exam'],['history','Historique','history'],['profile','Mon profil','profile'],['settings','Paramètres','settings']
  ]]
];
const root = document.getElementById('main');
const sidebar = document.getElementById('sidebar');
const breadcrumb = document.getElementById('breadcrumb');
const menu = document.getElementById('menu-toggle');
const search = document.getElementById('search-dialog');
const query = document.getElementById('global-query');
const languageToggle = document.getElementById('language-toggle');
const profileLink = document.getElementById('profile-link');

function routeOf() {
  try {
    return (location.hash.slice(1) || 'home').split('/').map(decodeURIComponent);
  } catch { return ['inconnue']; }
}
function matchingRoute(name,id) {
  if (name==='navigate') return 'grammar';
  if (name==='paper') return 'mock';
  if (name==='ielts-diagnostic') return 'diagnostic';
  if (['module','lesson'].includes(name)) return 'grammar';
  if (['exercise','drills'].includes(name)) return 'exercises';
  if (name==='word') return 'vocabulary';
  if (name==='verb') return 'verbs';
  if (name==='dictation') return 'ielts/listening';
  if (name==='ielts' && id) return 'ielts/'+id;
  return name;
}
function drawNav(name,id) {
  const matching = matchingRoute(name,id);
  sidebar.innerHTML = '<a class="brand" href="#home"><span class="logo" aria-hidden="true">EM</span><span><strong>English Mastery</strong><small>Road to IELTS</small></span></a>'+
    navigation.map(([heading,items])=>'<div><div class="nav-group">'+escape(heading)+'</div>'+
      items.map(([key,label,symbol])=>'<a class="nav" href="#'+key+'"'+(key===matching?' aria-current="page"':'')+'>'+icon(symbol)+escape(label)+'</a>').join('')+'</div>').join('')+
    '<div class="side-foot"><a href="#sources">Sources et références</a></div>';
}
function crumbs(name,id,index) {
  const matching = matchingRoute(name,id);
  const current = navigation.flatMap(([,items])=>items).find(([key])=>key===matching);
  if (['lesson','exercise'].includes(name) && lessonById.has(id)) {
    const lesson = lessonById.get(id), module = moduleById.get(lesson.module);
    return '<a href="#module/'+module.id+'">'+escape(module.name)+'</a> <span aria-hidden="true">/</span> '+escape(lesson.title);
  }
  if (['module','drills'].includes(name) && moduleById.has(id)) {
    return '<a href="#'+matching+'">'+(name==='module'?'Grammaire':'Exercices')+'</a> <span aria-hidden="true">/</span> '+escape(moduleById.get(id).name);
  }
  if (name==='ielts' && id) return '<a href="#ielts">IELTS Academic</a> <span aria-hidden="true">/</span> '+escape(current?.[1]||'');
  return escape(current?.[1] || (name==='ielts'?'IELTS Academic':name==='sources'?'Sources et références':'English Mastery'));
}
function closeMenu() {
  sidebar.dataset.open = 'false';
  menu.setAttribute('aria-expanded','false');
}
function showSearch() {
  if (search.open) return;
  search.showModal();
  query.value = '';
  document.getElementById('search-results').innerHTML = searchHits('');
  query.focus();
}
query.addEventListener('input',()=>{
  document.getElementById('search-results').innerHTML = searchHits(query.value);
});
search.addEventListener('click',event=>{
  if (event.target.closest('a')) search.close();
});
document.getElementById('search-toggle').addEventListener('click',showSearch);
languageToggle.addEventListener('click',()=>{
  state.setPreferredLanguage(state.language()==='fr'?'en':'fr');
  render(false);
});
document.addEventListener('keydown',event=>{
  if ((event.ctrlKey||event.metaKey) && event.key.toLowerCase()==='k') {
    event.preventDefault();
    showSearch();
  }
  if (event.key==='Escape' && sidebar.dataset.open==='true') {
    closeMenu();
    menu.focus();
  }
});
menu.addEventListener('click',()=>{
  const show = sidebar.dataset.open !== 'true';
  sidebar.dataset.open = String(show);
  menu.setAttribute('aria-expanded',String(show));
});
sidebar.addEventListener('click',event=>{if (event.target.closest('a')) closeMenu();});

function catalogMount(isExercises) {
  const field = root.querySelector('#catalog-query');
  const grid = root.querySelector('#module-grid');
  field.addEventListener('input',()=>{grid.innerHTML=catalogCards(field.value,isExercises);});
}
function show(name,id,value,recordId) {
  if (name==='profile' || (!state.canRecord() && name!=='sources')) {
    return [profilePage(name==='profile'?id:'login'),()=>mountProfile(root,()=>render(false),()=>{
      if (routeOf()[0]==='profile') location.hash='home';
      else render(false);
    })];
  }
  const lesson = lessonById.get(id);
  const step = /^\d+$/.test(value || '') ? Number(value) : NaN;
  switch (name) {
    case 'home': return [dashPage()];
    case 'path': return [pathPage()];
    case 'grammar': return [catalogPage(),()=>catalogMount(false)];
    case 'navigate': return [navigatePage()];
    case 'exercises': return [catalogPage(true),()=>catalogMount(true)];
    case 'module': return [modulePage(id,false,mastery)];
    case 'drills': return [modulePage(id,true,mastery)];
    case 'lesson':
      if (lesson) {
        const last = state.list('visit').at(-1);
        if (!last || last.data.id!==id || Date.now()-Date.parse(last.at)>10*60*1000) state.record('visit',{id});
        return [lessonPage(lesson,mastery)];
      }
      break;
    case 'exercise':
      if (lesson && [0,1,2].includes(step)) return [exercisePage(lesson,step),()=>mountExercise(root,lesson,step,()=>render(false))];
      break;
    case 'diagnostic': return [diagnosticPage(id,value),()=>mountDiagnostic(root,id)];
    case 'ielts-diagnostic': return [placementPage(id,value),()=>mountPlacement(root,id)];
    case 'paper': return [paperPage(id,value,recordId),()=>mountPaper(root,id,value)];
    case 'conjugation': return [conjugationPage(),()=>mountConjugation(root)];
    case 'vocabulary': return [vocabularyPage(),()=>mountVocabulary(root)];
    case 'verbs': return [verbsPage(),()=>mountVerbs(root)];
    case 'word': case 'verb': return [drillPage(name,id),()=>mountDrill(root,name,id)];
    case 'flash': return [flashPage(id),()=>mountFlash(root,()=>render(false))];
    case 'ielts':
      if (!id) return [ieltsHome()];
      if (!['listening','reading','writing','speaking'].includes(id)) break;
      if (value===undefined) return [skillPage(id)];
      if (Number.isInteger(step)) return [practiceSkill(id,step),()=>mountSkill(root,id,step)];
      break;
    case 'mock': return [mockPage(id,value,recordId),()=>mountMock(root,id,value)];
    case 'dictation': return [dictationPage(Number(id)),()=>mountDictation(root,Number(id))];
    case 'weak': return [gapsPage()];
    case 'plan': return [planPage(),()=>mountPlan(root,()=>render(false))];
    case 'history': return [historyPage(),()=>mountHistory(root)];
    case 'tests': return [historyPage(true),()=>mountHistory(root,true)];
    case 'resources': return [resourcesPage(),()=>mountResources(root)];
    case 'settings': return [settingsPage(),()=>mountSettings(root,()=>render(false))];
    case 'sources': return [sourcesPage()];
  }
  return [];
}
function render(navigate = true, scopeChanged = false) {
  const isMain = location.hash==='#main';
  if (isMain) {root.focus({preventScroll:true});return;}
  cleanExam(scopeChanged);
  const lang = state.language();
  setLanguage(lang);
  document.documentElement.lang = lang;
  languageToggle.textContent = lang==='fr'?'EN':'FR';
  const langLabel = lang==='fr'?'Switch to English':'Switch to French';
  languageToggle.setAttribute('aria-label',langLabel);
  languageToggle.title = langLabel;
  profileLink.innerHTML = icon('profile');
  const person = state.session().profile?.name;
  profileLink.title = person || tr('Mon profil');
  profileLink.setAttribute('aria-label',tr('Mon profil'));
  const [name,id,value,recordId] = routeOf();
  drawNav(name,id);
  breadcrumb.innerHTML = crumbs(name,id,value);
  if (navigate) closeMenu();
  const [page,mount] = show(name,id,value,recordId);
  root.innerHTML = page || title('English Mastery','Page introuvable')+button('Retour au tableau de bord','#home','primary');
  if (page) mount?.();
  translateView(document.body);
  document.title = (root.querySelector('h1')?.textContent || tr('Parcours'))+' · English Mastery';
  if (navigate) {
    root.focus({preventScroll:true});
    window.scrollTo(0,0);
  }
}
root.addEventListener('click',event=>{
  const target = event.target.closest('button');
  if (!target) return;
  if (target.hasAttribute('data-speak')) speak(target.dataset.speak);
  if (target.hasAttribute('data-track')) {
    const added = track(target.dataset.track);
    toast(added ? 'Carte ajoutée à tes révisions.' : 'Cette carte est déjà programmée.');
    if (added && routeOf()[0]==='flash') render(false);
  }
  if (target.dataset.export==='json') exportJSON();
  if (target.dataset.export==='txt') exportText();
});

let lastActive = Date.now();
let studyFrom = lastActive;
const activeEvents = ['pointerdown','keydown','scroll'];
activeEvents.forEach(type=>window.addEventListener(type,()=>{lastActive=Date.now();},{passive:true}));
function saveStudy() {
  const now = Date.now();
  const until = Math.min(now,lastActive+90000);
  if (until-studyFrom>=5000 && routeOf()[0]!=='profile') state.record('study',{seconds:Math.round((until-studyFrom)/1000),route:routeOf()[0]});
  studyFrom = now;
}
setInterval(()=>{ if (!document.hidden) saveStudy(); },30000);
document.addEventListener('visibilitychange',()=>{
  if (document.hidden) saveStudy();
  else {studyFrom=Date.now();lastActive=studyFrom;}
});
document.addEventListener('learn:sync',()=>{showStorage();applyLook();});
document.addEventListener('learn:scope',()=>{studyFrom=Date.now();render(false,true);});
window.addEventListener('hashchange',()=>render());
applyLook();
await refresh();
observeTranslations(document.body);
render(false);
async function refresh() {
  await state.refreshSession();
  await state.sync();
}
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(()=>{});
}
