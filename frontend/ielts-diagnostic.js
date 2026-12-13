import * as state from './state.js';
import {bi,mapVisual} from './content/maps.js';
import {papers,markPaper} from './content/dreem.js';
import {answerBoxes,paperMedia} from './papers.js';
import {questionView,evaluate} from './practice.js';
import {ratingFields,ratedGroups,priorities,groupScores} from './coaching.js';
import {saveWhileTyping,recordTools} from './exam.js';
import {escape,title,button,note} from './ui.js';
import {grade} from './learning.js';

const key='ielts-placement-v1';
const labels=()=>['Listening','Reading','Writing','Speaking',bi('Grammaire','Grammar'),bi('Conjugaison','Verb forms')];
const languageItems = [
  [
    ['___ the sample was small, the researchers published the findings.','Although','Although introduces a concessive clause.',['Despite','Although','However']],
    ['A sharp rise ___ enrolment followed the policy change.','in','A rise in introduces the quantity that changed.',['on','in','at']],
    ['The bridge, ___ was built in 1980, remains in use.','which','A non-defining clause referring to a thing uses which.',['that','what','which']],
    ['___ people used the bus than the tram. Use the comparative of many.','More','More modifies a plural count noun.'],
    ['The equipment ___ available at both sites. Use be in the present.','is','Equipment is uncountable and takes a singular verb.']
  ],[
    ['In 2010 the town ___ only one clinic. Use have.','had','A finished time calls for the past simple.'],
    ['Since the survey began, demand ___ steadily. Use rise in the present perfect simple.','has risen','Demand is singular and risen is the past participle.'],
    ['By the time the library opened, the old mill ___ already ___. Write both parts of close in the past perfect, without already.','had closed','Had closed places one change before another past event.'],
    ['The two parks will ___ by a footbridge. Use link in the passive.','be linked','After will, use be and a past participle.'],
    ['If the fare were lower, more residents ___ the bus. Use take with would.','would take','Would plus the base form gives the imagined result.']
  ]
];
const numberOf=(i)=>[10,13,1,1,5,5][i];
const readingClues=[
  ['Le premier paragraphe décrit la forme des feuilles.','The opening paragraph describes the shape of the leaves.'],
  ['Identifie l’enveloppe qui se fend quand le fruit mûrit.','Identify the outer layer that splits as the fruit ripens.'],
  ['La muscade provient de la graine séchée.','Nutmeg comes from the dried seed.'],
  ['Le texte distingue l’épice issue de la graine de celle issue de son enveloppe rouge.','The text distinguishes the spice from the seed from the spice made from its red covering.'],
  ['Les importateurs gardaient le lieu de production secret. Cela contredit la phrase.','The importers kept the source secret, contradicting the statement.'],
  ['Le texte donne le rang de richesse de la compagnie, sans établir qu’elle a été la première.','The passage ranks the company by wealth but gives no evidence that it was the first.'],
  ['Le traité a permis aux Néerlandais d’obtenir Run et de compléter leur monopole.','The treaty gave the Dutch Run, completing their monopoly.'],
  ['Distingue les importateurs au Moyen Âge des marchands qui achetaient à Venise.','Distinguish the medieval importers from the merchants buying in Venice.'],
  ['Cherche le nom de la maladie dans le paragraphe qui explique la hausse de la demande.','Find the disease named in the paragraph explaining increased demand.'],
  ['Cherche la substance appliquée aux graines avant leur exportation.','Find the substance applied to seeds before export.'],
  ['La question vise l’île acquise par les Néerlandais dans l’échange.','The question asks which island the Dutch received in the exchange.'],
  ['Suis la première destination du transfert de 1770 avant les plantations des Caraïbes.','Trace the first destination in 1770, before the later Caribbean plantations.'],
  ['L’éruption a déclenché la vague qui a directement détruit les plantations.','The eruption caused the wave that directly destroyed the plantations.']
];
const languageReasons=[
  ['Although introduit une proposition de concession avec sujet et verbe.','A rise in introduit la quantité qui augmente.','Which renvoie à une chose dans une relative entre virgules.','More est le comparatif de many devant un pluriel.','Equipment est indénombrable et commande un verbe singulier.'],
  ['In 2010 situe le fait dans un passé révolu.','Depuis le début de l’enquête, la hausse se poursuit. Demand est singulier et risen est le participe passé.','Had closed situe la fermeture avant l’ouverture déjà passée.','Après will, forme le passif avec be et le participe passé.','Would prend la base verbale pour exprimer le résultat imaginaire.']
];
function objectiveAnswers(step,values){
  if(step<2){
    const mode=step===0?'listening':'reading';
    return markPaper(papers.bd1,mode,Array.from({length:numberOf(step)},(_,i)=>values['q'+(i+1)])).responses.slice(0,numberOf(step)).map((r,i)=>({
      ...r,reason:step===1?bi(...readingClues[i]):''
    }));
  }
  return languageItems[step-4].map((item,i)=>({prompt:item[0],value:values['q'+i],expected:item[1],reason:bi(languageReasons[step-4][i],item[2]),ok:evaluate(item,values['q'+i])}));
}
const validStep=x=>/^\d$/.test(x) && Number(x)<6;
function stepBody(i,v){
  if(i<2) return '<p>'+bi('Réponds uniquement aux questions ci-dessous, en suivant les consignes du PDF.','Answer only the numbered questions below, following the instructions in the paper.')+'</p>'+
    paperMedia('bd1',i===0?'listening':'reading',i===0?1:5,1)+answerBoxes(1,numberOf(i),v);
  if(i===2 || i===3){
    const mode=i===2?'writing':'speaking';
    return (i===2?mapVisual()+'<p lang="en">The maps show Brookfield in 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words in about 20 minutes.</p>':
      '<p lang="en">Describe a public place that has changed in your town. Say where it is, what it used to look like, how it changed and how you feel about it. Prepare for one minute, then speak for one to two minutes. Follow-up: who should decide how public spaces are used?</p>'+
      '<div class="row"><button type="button" class="button secondary" data-rec="0">'+bi('Enregistrer ma voix','Record my voice')+'</button><button type="button" class="button secondary" data-rec-stop="0" hidden>Stop</button></div><div data-recording="0"></div>')+
      '<label class="field">'+(i===2?bi('Ta rédaction','Your report'):bi('Après avoir parlé, note un exemple tiré de ta réponse','After speaking, note an example from your response'))+
      '<textarea name="value" required lang="en">'+escape(v.value || '')+'</textarea></label>'+ratingFields(mode,'r',v);
  }
  return languageItems[i-4].map((item,index)=>questionView(item,index,v['q'+index])).join('');
}
function report(event){
  const d=event.data;
  return title('IELTS Academic',bi('Ton diagnostic IELTS','Your IELTS diagnostic'))+
    '<section class="result flow"><h2>'+note(grade(d))+'</h2><p>'+bi('Indice de préparation sur 10. Les quatre compétences IELTS comptent à parts égales. Grammaire et conjugaison orientent les révisions. Writing et Speaking sont autoévalués.','Readiness out of 10. The four IELTS skills count equally. Grammar and verb forms guide revision. Writing and Speaking are self-assessed.')+'</p>'+groupScores(d.groups)+'</section>'+
    priorities(d.groups)+'<section class="panel flow mt"><h2>'+bi('Revoir ma copie','Review my answers')+'</h2>'+
    d.details.map((part,i)=>'<details><summary>'+labels()[i]+'</summary>'+(part.responses?part.responses.map((r,j)=>{
      const why=i===1 && readingClues[j]?bi(...readingClues[j]):i>=4 && languageItems[i-4]?.[j]?bi(languageReasons[i-4][j],languageItems[i-4][j][2]):r.reason;
      return '<p>'+escape(r.prompt || 'Q'+(j+1))+' · '+(r.ok?'✓':'✗')+' '+escape(r.value || '—')+' → '+escape(r.expected)+(why?' · '+escape(why):'')+'</p>';
    }).join(''):
    '<p class="passage" data-i18n-ignore>'+escape(part.value)+'</p>'+groupScores(part.ratings))+'</details>').join('')+'</section>'+button('Examens blancs','#mock');
}
export function placementPage(step,id){
  if(step==='result'){
    const events=state.list('ielts-diagnostic');
    const found=id?events.find(e=>e.id===id):events.at(-1);
    if(found)return report(found);
  }
  const draft=state.latest('draft',key) || {};
  if(!validStep(step)){
    return title('Test de niveau','Diagnostic IELTS Academic',bi('Évalue ta préparation avec deux extraits du Practice Test 1, une carte à décrire et une prise de parole.','Assess your readiness with two extracts from Practice Test 1, a map description and a speaking task.'))+
      '<section class="panel flow"><h2>'+bi('Les six étapes','Six steps')+'</h2><p>'+labels().join(' · ')+'</p><p>'+bi('Prévois environ 50 minutes. Les réponses sont sauvegardées à chaque étape.','Allow about 50 minutes. Your responses are saved at each stage.')+'</p><div class="row">'+
      button(draft.parts?bi('Reprendre le diagnostic IELTS','Resume IELTS diagnostic'):bi('Commencer le diagnostic IELTS','Start IELTS diagnostic'),'#ielts-diagnostic/'+(draft.step || 0),'primary')+
      (state.latest('ielts-diagnostic')?button('Dernier résultat','#ielts-diagnostic/result'):'')+'</div></section>';
  }
  const i=Number(step);
  return title('Diagnostic IELTS Academic · '+(i+1)+' / 6',labels()[i])+'<form id="placement" class="stack">'+stepBody(i,draft.parts?.[i] || {})+
    '<div class="row">'+(i?button(bi('Précédent','Back'),'#ielts-diagnostic/'+(i-1)):'')+'<button class="button primary">'+(i===5?bi('Voir le bilan','Show my results'):bi('Continuer','Continue'))+'</button></div></form>';
}
export function mountPlacement(root,step){
  const form=root.querySelector('#placement');
  if(!form)return;
  const i=Number(step),draft=state.latest('draft',key) || {};
  const parts=[...(draft.parts || [])];
  const sessionId=draft.sessionId || crypto.randomUUID();
  if(i===3)recordTools(root,'placement:'+sessionId);
  let submitted=false;
  const save=next=>{
    parts[i]=Object.fromEntries(new FormData(form));
    state.record('draft',{key,parts:[...parts],step:next,sessionId});
  };
  saveWhileTyping(form,()=>{if(!submitted) save(i);});
  form.addEventListener('change',()=>{if(!submitted)save(i);});
  form.onsubmit=e=>{
    e.preventDefault();
    const required=form.querySelectorAll('input:not([type=radio]),input[type=radio],textarea,select');
    const fields=new FormData(form);
    for(const field of required) if(!String(fields.get(field.name) || '').trim()){
      field.focus();field.reportValidity();return;
    }
    submitted=true;
    if(i<5){save(i+1);location.hash='ielts-diagnostic/'+(i+1);return;}
    parts[i]=Object.fromEntries(fields);
    for(let j=0;j<6;j++){
      const v=parts[j] || {};
      const ok=(j===2||j===3)?v.value?.trim() && [0,1,2,3].every(k=>['0','1','2'].includes(v['r'+k])):
        objectiveAnswers(j,v).every(r=>String(r.value || '').trim());
      if(!ok){save(j);location.hash='ielts-diagnostic/'+j;return;}
    }
    const skills=['listening','reading','writing','speaking','grammar','verbs'];
    const details=parts.map((v,j)=>j===2||j===3?{value:v.value,ratings:ratedGroups(skills[j],'r',v)}:{responses:objectiveAnswers(j,v)});
    const groups=details.map((d,j)=>({skill:skills[j],name:labels()[j],correct:d.responses?d.responses.filter(r=>r.ok).length:d.ratings.reduce((sum,r)=>sum+r.correct,0),total:d.responses?.length || 8}));
    const event=state.record('ielts-diagnostic',{key,type:'Diagnostic IELTS Academic',groups,details,correct:groups.slice(0,4).reduce((s,g)=>s+g.correct/g.total*10,0),total:40});
    state.record('draft',{key});
    if(event) location.hash='ielts-diagnostic/result/'+event.id;
  };
}
