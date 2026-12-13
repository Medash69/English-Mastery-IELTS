import {irregular} from './content/irregular.js';
import {bi} from './content/maps.js';
import {escape, title, pill, options, empty, action, button, speakButton, formula, fold} from './ui.js';

export {irregular};
export const pronouns = ['I','you','he','she','it','we','they'];
const regular = [
  ['work','travailler'],['study','étudier'],['play','jouer'],['walk','marcher'],['watch','regarder'],['ask','demander'],
  ['call','appeler'],['visit','visiter'],['use','utiliser'],['move','bouger'],['live','vivre'],['like','aimer'],
  ['love','adorer'],['learn','apprendre'],['open','ouvrir'],['close','fermer'],['stop','arrêter'],['plan','prévoir'],
  ['hurry','se dépêcher'],['try','essayer'],['cry','pleurer'],['agree','être d’accord'],['finish','finir'],['help','aider'],
  ['prefer','préférer'],['hope','espérer'],['change','changer'],['apply','postuler'],['repeat','répéter'],
  ['wait','attendre'],['develop','développer'],['monitor','surveiller'],['measure','mesurer'],['compare','comparer'],
  ['train','entraîner'],['test','tester'],['explain','expliquer'],['need','avoir besoin'],['want','vouloir'],
  ['admit','admettre'],['travel','voyager'],['die','mourir'],['tie','attacher'],
  ['describe','décrire'],['increase','augmenter'],['decrease','diminuer'],['replace','remplacer'],['convert','convertir'],
  ['remain','rester'],['expand','agrandir'],['illustrate','illustrer'],['suggest','suggérer'],['evaluate','évaluer'],
  ['organise','organiser'],['organize','organiser'],['relocate','déplacer'],['improve','améliorer'],['argue','argumenter']
].map(([base,fr])=>({base,fr}));
const verbs = new Map(regular.map(item=>[item.base,item]).concat(irregular.map(item=>[item.base,item])));
const fullVerbs = [...verbs.values()].filter(item=>/^[a-z]+$/.test(item.base)).sort((a,b)=>a.base.localeCompare(b.base));
const doubled = new Set(['admit','begin','bet','commit','cut','dig','drop','fit','forbid','forget','get','hit','hug','knit','let','nod','occur','offset','outbid','outrun','overrun','permit','plan','prefer','put','quit','refer','regret','rerun','reset','rub','run','set','shed','shut','sit','skip','slip','slit','spin','spit','split','step','stop','swim','transfer','travel','upset','win','wrap']);
const primary = value=>String(value||'').split('|')[0];
function forms(verb) {
  const base = verb.base;
  const endsY = /[^aeiou]y$/.test(base);
  const double = doubled.has(base) ? base.at(-1) : '';
  const past = primary(verb.past) || (endsY ? base.slice(0,-1)+'ied' : base+double+(base.endsWith('e') ? 'd' : 'ed'));
  const participle = primary(verb.participle) || past;
  const ing = /ie$/.test(base) ? base.slice(0,-2)+'ying' :
    (/[^eoy]e$/.test(base) && !['be','dye','singe'].includes(base) ? base.slice(0,-1) : base+double)+'ing';
  const third = ({be:'is',have:'has',do:'does',go:'goes'})[base] ||
    (endsY ? base.slice(0,-1)+'ies' : base+(/(?:s|x|z|sh|ch|o)$/.test(base) ? 'es' : 's'));
  return {base,past,participle,ing,third};
}

export const tenses = [
  ['present-simple','Present simple','Présent','Habitude, fait général ou état.','usually, every day','Les verbes ordinaires ajoutent -s avec he/she/it. Après does, utilise V1.','[s:S] + [v:V1 / V1-s]'],
  ['present-continuous','Present continuous','Présent','Action en cours, situation temporaire ou arrangement.','now, at the moment, this week','Choisis am / is / are selon le sujet. Les verbes d’état comme know se mettent généralement au simple.','[s:S] + [a:am / is / are] + [v:V-ing]'],
  ['present-perfect-simple','Present perfect simple','Présent','Expérience ou résultat passé relié au présent.','already, ever, yet, so far','Avec une date passée terminée comme yesterday, choisis normalement le past simple.','[s:S] + [a:have / has] + [v:V3]'],
  ['present-perfect-continuous','Present perfect continuous','Présent','Activité récente ou durée jusqu’au présent.','for, since, all day','Been est le participe de be. Pour un état, préfère souvent have known à have been knowing.','[s:S] + [a:have / has been] + [v:V-ing]'],
  ['past-simple','Past simple','Passé','Événement terminé situé dans le passé.','yesterday, last week, ago','Après did, remets le verbe à la base. Be a ses propres formes was/were.','[s:S] + [v:V2]'],
  ['past-continuous','Past continuous','Passé','Activité en cours à un moment passé ou arrière-plan.','at 8 yesterday, while','Vérifie le sujet de was / were. Un événement bref qui intervient est souvent au past simple.','[s:S] + [a:was / were] + [v:V-ing]'],
  ['past-perfect','Past perfect simple','Passé','Fait antérieur à un autre point du passé.','by then, already, before','Le repère passé peut apparaître dans une autre phrase. Had est identique pour tous les sujets.','[s:S] + [a:had] + [v:V3]'],
  ['past-perfect-continuous','Past perfect continuous','Passé','Durée d’une activité jusqu’à un repère passé.','for an hour before, all morning','Repère deux niveaux passés. Avec une quantité ponctuelle achevée, le perfect simple est souvent préférable.','[s:S] + [a:had been] + [v:V-ing]'],
  ['future-simple','Future simple','Futur','Prévision, offre, promesse ou décision spontanée.','tomorrow, probably, soon','Will est suivi de V1 pour toutes les personnes. Un arrangement confirmé peut prendre le présent continu.','[s:S] + [a:will] + [v:V1]'],
  ['future-continuous','Future continuous','Futur','Activité en cours à un moment futur.','this time tomorrow, at 9 next Monday','L’heure future est à l’intérieur de l’activité.','[s:S] + [a:will be] + [v:V-ing]'],
  ['future-perfect','Future perfect','Futur','Résultat achevé avant une échéance future.','by Friday, by the end of June','By marque une échéance. Until montre généralement une action qui dure jusqu’à un point.','[s:S] + [a:will have] + [v:V3]'],
  ['future-perfect-continuous','Future perfect continuous','Futur','Durée accumulée jusqu’à un repère futur.','for ten years by next May','Combine une durée et un repère futur si cela clarifie le sens.','[s:S] + [a:will have been] + [v:V-ing]'],
  ['would-simple','Conditional simple','Hypothèse','Résultat imaginé ou projet envisagé depuis le passé.','if, in that case','La proposition de résultat prend would + V1 dans le second conditionnel.','[s:S] + [a:would] + [v:V1]'],
  ['would-continuous','Conditional continuous','Hypothèse','Activité imaginée en cours à un moment.','right now, at this time','Would be + -ing met l’accent sur l’activité en cours dans la situation imaginée.','[s:S] + [a:would be] + [v:V-ing]'],
  ['would-perfect','Conditional perfect','Hypothèse','Résultat passé imaginé avec une condition passée différente.','if, by then','La proposition avec if prend habituellement had + V3. Le résultat prend would have + V3.','[s:S] + [a:would have] + [v:V3]'],
  ['would-perfect-continuous','Conditional perfect continuous','Hypothèse','Durée d’une activité qui se serait déroulée autrement.','for weeks, all day','Forme utile si la durée ou l’activité continue est le point central.','[s:S] + [a:would have been] + [v:V-ing]']
].map(([id,name,when,use,markers,tip,structure])=>({id,name,when,use,markers,tip,structure}));

const map = {
  'present-continuous':['be-now','','ing'],
  'present-perfect-simple':['have-now','','participle'],
  'present-perfect-continuous':['have-now','been','ing'],
  'past-continuous':['be-past','','ing'],
  'past-perfect':['had','','participle'],
  'past-perfect-continuous':['had','been','ing'],
  'future-simple':['will','','base'],
  'future-continuous':['will','be','ing'],
  'future-perfect':['will','have','participle'],
  'future-perfect-continuous':['will','have been','ing'],
  'would-simple':['would','','base'],
  'would-continuous':['would','be','ing'],
  'would-perfect':['would','have','participle'],
  'would-perfect-continuous':['would','have been','ing']
};

export function conjugate(base, person, tense, type='affirmative') {
  const verb = verbs.get(base);
  if (!verb || !pronouns.includes(person) || !tenses.some(item=>item.id===tense)) return '';
  const info = forms(verb);
  const third = ['he','she','it'].includes(person);
  const singularPast = third || person==='I';
  const presentBe = person==='I' ? 'am' : third ? 'is' : 'are';
  const pastBe = singularPast ? 'was' : 'were';
  let auxiliary = '', rest = '', main;
  if (tense === 'present-simple' || tense === 'past-simple') {
    const present = tense === 'present-simple';
    if (base === 'be') {
      auxiliary = present ? presentBe : pastBe;
      main = '';
    } else if (type === 'affirmative') {
      main = present ? (third ? info.third : base) : info.past;
    } else {
      auxiliary = present ? (third ? 'does' : 'do') : 'did';
      main = base;
    }
  } else {
    const [head,tail,key] = map[tense];
    auxiliary = ({'be-now':presentBe,'be-past':pastBe,'have-now':third?'has':'have'})[head] || head;
    rest = tail;
    main = info[key];
  }
  const pieces = type === 'question' ? [auxiliary,person,rest,main] :
    type === 'negative-question' ? [auxiliary,person,'not',rest,main] :
      [person,auxiliary,type==='negative'?'not':'',rest,main];
  const sentence = pieces.filter(Boolean).join(' ');
  return sentence[0].toUpperCase()+sentence.slice(1)+(type.includes('question') ? '?' : '.');
}

function tenseCard(tense) {
  const on = ['Passé','Présent','Futur'].indexOf(tense.when);
  return '<details><summary>'+escape(tense.name)+' '+pill(tense.when,tense.when==='Passé'?'orange':tense.when==='Futur'?'green':'blue')+'</summary>'+
    '<div class="flow"><p>'+escape(tense.use)+'</p><p class="formula">'+formula(tense.structure)+'</p>'+
    (on>=0 ? '<div class="timeline" aria-label="Repère temporel">'+['Passé','Présent','Futur'].map((label,index)=>'<span class="'+(on===index?'on':'')+'">'+label+'</span>').join('')+'</div>' : '')+
    '<div class="scroll-table"><table><tbody>'+[['Affirmation','affirmative'],['Négation','negative'],['Question','question']].map(([label,key])=>
      '<tr><th scope="row">'+label+'</th><td lang="en">'+escape(conjugate('work','she',tense.id,key))+'</td></tr>').join('')+
    '</tbody></table></div><p><strong>Repères possibles</strong> '+escape(tense.markers)+'</p><p><strong>À vérifier</strong> '+escape(tense.tip)+'</p></div></details>';
}
export function conjugationPage() {
  return title('Outils de grammaire','Conjugaison','Compare les 12 formes temporelles et les quatre constructions avec would.')+
    '<section class="panel flow"><h2>Conjugueur</h2><div class="filters" id="conjugator">'+
    '<label class="field">'+bi('Écrire un verbe','Type a verb')+'<input id="verb-entry" list="verb-names" placeholder="to swim" autocomplete="off"><datalist id="verb-names">'+fullVerbs.map(item=>'<option value="'+escape(item.base)+'"></option>').join('')+'</datalist></label>'+
    '<label class="field">Verbe<select id="conj-verb">'+options(fullVerbs.map(item=>[item.base,bi(item.base+' · '+item.fr,item.base)]),'work')+'</select></label>'+
    '<label class="field">Pronom<select id="conj-person">'+options(pronouns,'she')+'</select></label>'+
    '<label class="field">Temps<select id="conj-tense">'+options(tenses.map(item=>[item.id,item.name]),'present-simple')+'</select></label>'+
    '<label class="field">Forme<select id="conj-type">'+options([['affirmative','Affirmative'],['negative','Négative'],['question','Interrogative'],['negative-question','Interrogative négative']],'affirmative')+'</select></label>'+
    '</div><output id="conj-output" class="callout" aria-live="polite" style="display:block"></output></section>'+
    '<section class="panel gap-top"><h2>Les 12 formes temporelles</h2><p class="sub">V1 est la base, V2 le prétérit et V3 le participe passé. Les repères temporels t’aident à interpréter le contexte.</p>'+
    '<div class="mt">'+tenses.slice(0,12).map(tenseCard).join('')+'</div></section>'+
    '<section class="panel gap-top"><h2>Quatre formes avec would</h2><div class="mt">'+tenses.slice(12).map(tenseCard).join('')+'</div></section>'+
    '<div class="row mt">'+button('Règles de conjugaison','#module/conjugation','primary')+button('Verbes irréguliers','#verbs')+
    button('Cours sur les conditionnels','#module/conditionals')+'</div>';
}
export function mountConjugation(root) {
  const picker = root.querySelector('#conjugator');
  function render() {
    const [selected,person,id,type] = ['verb','person','tense','type'].map(key=>root.querySelector('#conj-'+key).value);
    const verb=root.querySelector('#verb-entry').value.trim().toLowerCase().replace(/^to\s+/,'') || selected;
    if (!verbs.has(verb)) {
      root.querySelector('#conj-output').textContent=bi('Verbe introuvable. Saisis un infinitif de la liste.','Verb not found. Enter an infinitive from the list.');
      return;
    }
    root.querySelector('#conj-verb').value=verb;
    const result = conjugate(verb,person,id,type);
    const tense = tenses.find(tense=>tense.id===id);
    root.querySelector('#conj-output').innerHTML = '<div class="row spaced"><strong lang="en" style="font-size:1.4rem">'+escape(result)+'</strong>'+speakButton('Écouter',result)+
      '</div><p>'+escape(tense.use)+' '+escape(tense.tip)+'</p>';
  }
  root.querySelector('#verb-entry').addEventListener('input',render);
  picker.addEventListener('change',event=>{
    if(event.target.id==='conj-verb') root.querySelector('#verb-entry').value='';
    render();
  });
  render();
}
