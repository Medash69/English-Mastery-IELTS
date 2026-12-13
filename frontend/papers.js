import {papers,markPaper,formatScores,speakingSets} from './content/dreem.js';
import {bi} from './content/maps.js';
import {escape,button,title,note,link} from './ui.js';
import {grade} from './learning.js';
import * as state from './state.js';
import {roughBand,startClock,saveWhileTyping,recordTools,loadAudio} from './exam.js';
import {priorities,groupScores,ratingFields,ratedGroups} from './coaching.js';

const url=id=>'/api/materials/'+id;
const modes=['listening','reading','writing','speaking'];
const modeName=m=>m[0].toUpperCase()+m.slice(1);
const production=m=>m==='writing' || m==='speaking';
function paperSummary(id){
  const completed=modes.map(mode=>{
    const event=state.list('mock').findLast(e=>e.data.key===id+'-'+mode);
    if(!event)return null;
    const result=production(mode)?state.latest('attempt','rating:'+event.id):event.data;
    return result && {name:modeName(mode),skill:mode,correct:result.correct,total:result.total};
  }).filter(Boolean);
  if(!completed.length)return '';
  const mean=completed.reduce((sum,g)=>sum+grade(g),0)/completed.length;
  return '<details class="mt"><summary>'+bi('Bilan des dernières épreuves','Latest section results')+' · '+completed.length+' / 4</summary>'+groupScores(completed)+
    (completed.length===4?'<p><strong>'+bi('Moyenne de préparation','Practice average')+' · '+note(mean)+'</strong></p>':'')+priorities(completed)+'</details>';
}
export function paperList(){
  return '<section class="panel flow gap-top"><h2>Bourse Dreem</h2><p>'+bi('Passe une épreuve avec le sujet PDF et ses pistes. Chaque tentative possède sa feuille de réponses et son bilan.','Use the supplied paper and recordings. Each attempt has its own answer sheet and review.')+'</p>'+
    Object.entries(papers).map(([id,p])=>'<article class="mt"><h3>'+p.title+'</h3><div class="row">'+
      modes.map(mode=>button(modeName(mode),'#paper/'+id+'/'+mode)).join('')+'</div>'+paperSummary(id)+'</article>').join('')+'</section>'+
    '<section class="panel flow mt"><h2>'+bi('Exemples publiés par IELTS','Samples published by IELTS')+'</h2>'+
    '<p>'+bi('En Listening, suis les indications du guide pour placer trois lieux sur le plan. Compare ensuite tes choix au corrigé et retrouve les directions dans la transcription.','Follow the guide’s directions to locate three places on the map. Then compare your labels with the answer key and trace the directions in the transcript.')+'</p><div class="row">'+
    link(bi('Faire le Listening sur plan','Try the map listening task'),'https://ielts.inspera.com/player/?assessmentRunId=189695339&context=exam')+
    link(bi('Corrigé IELTS','IELTS answer key'),'https://ielts.org/cdn/computer-delivered-sample-tests-listening/ielts-listening-computer-delivered-plan-map-diagram-labelling-answer-key.pdf')+
    link('Transcript','https://ielts.org/cdn/computer-delivered-sample-tests-listening/ielts-listening-computer-delivered-plan-map-diagram-labelling-transcript.pdf')+'</div>'+
    link(bi('Tous les exemples officiels Academic','All official Academic samples'),'https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test')+'</section>';
}
export function paperMedia(id,mode,page,tracks){
  const pdf=url(id+'-paper')+'#page='+page;
  return '<section class="panel flow paper-source">'+link(bi('Ouvrir le sujet PDF dans un onglet','Open the question paper in a tab'),pdf)+
    (mode==='listening'?'<div class="track-grid">'+Array.from({length:tracks},(_,i)=>'<label class="field">'+(tracks>1?'Part '+(i+1):'Listening')+'<audio controls preload="none" src="'+url(id+'-audio'+(i+1))+'"></audio></label>').join('')+'</div>':'')+
    '<iframe loading="lazy" class="paper-frame" title="'+escape(papers[id].title+' · '+mode)+'" src="'+pdf+'"></iframe></section>';
}
export function answerBoxes(first,last,values={},prefix='q'){
  return '<div class="answer-grid">'+Array.from({length:last-first+1},(_,i)=>{
    const n=first+i,name=prefix+n;
    return '<label class="field">Q'+n+'<input name="'+name+'" value="'+escape(values[name] || '')+'" autocomplete="off" spellcheck="false"></label>';
  }).join('')+'</div>';
}
function partitions(mode){
  return mode==='listening'?[[1,10],[11,20],[21,30],[31,40]]:[[1,13],[14,26],[27,40]];
}
function keyNotice(id,mode){
  return id==='bd4' && mode==='reading'?bi('Corrigé pédagogique déduit des trois passages. La grille éditeur manque dans le dossier.','Teaching key inferred from the three passages. The publisher’s key is missing from the folder.'):
    bi('Correction selon la grille fournie avec ce sujet.','Marked against the key supplied with this paper.');
}
function writingSupplement(){
  return '<article class="panel flow" lang="en"><h2>Academic Writing · English Mastery</h2><h3>Task 1</h3><p>The table shows the percentage of residents attending three types of evening class in Brookfield in 2010 and 2025. Summarise the main features and make comparisons where relevant. Write at least 150 words.</p>'+
    '<table><caption>Attendance as a percentage of residents</caption><thead><tr><th>Class</th><th>2010</th><th>2025</th></tr></thead><tbody><tr><th>Cooking</th><td>8%</td><td>14%</td></tr><tr><th>Languages</th><td>12%</td><td>10%</td></tr><tr><th>Digital skills</th><td>3%</td><td>18%</td></tr></tbody></table>'+
    '<h3>Task 2</h3><p>Some people think local governments should pay for practical classes for adults. Others believe individuals should pay for their own training. Discuss both views and give your own opinion. Support your ideas with reasons and examples. Write at least 250 words.</p></article>';
}
function speakingForm(id,fields){
  return speakingSets[id].map((prompt,i)=>'<section class="panel flow"><h2>Part '+(i+1)+' · '+['Interview','Long turn','Discussion'][i]+'</h2><p class="meta">'+['4–5 min','1 min + 1–2 min','4–5 min'][i]+'</p><p lang="en">'+escape(prompt)+'</p>'+
    '<div class="row"><button type="button" class="button secondary" data-rec="'+i+'">'+bi('Enregistrer ma voix','Record my voice')+'</button><button type="button" class="button secondary" data-rec-stop="'+i+'" hidden>Stop</button></div><div data-recording="'+i+'"></div>'+
    '<label class="field">'+bi('Notes sur ta réponse','Notes on your response')+'<textarea name="t'+(i+1)+'">'+escape(fields['t'+(i+1)] || '')+'</textarea></label></section>').join('');
}
export function paperPage(id,mode,step){
  const paper=Object.hasOwn(papers,id)?papers[id]:null;
  if(!paper || !modes.includes(mode)) return null;
  const key=id+'-'+mode, route='#paper/'+id+'/'+mode, keyDraft=state.latest('mock-draft',key);
  const header=title('Bourse Dreem · IELTS Academic',paper.title+' · '+mode[0].toUpperCase()+mode.slice(1));
  const minutes=mode==='listening'?32:mode==='speaking'?14:60;
  if(step && step!=='run'){
    const event=state.list('mock').find(e=>e.id===step && e.data.key===key);
    if(!event) return header+button('Examens blancs','#mock');
    const d=event.data;
    if(mode==='writing') return header+writingReview(event)+button('Examens blancs','#mock');
    if(mode==='speaking')return header+d.values.map((v,i)=>'<section class="panel flow"><h3>Part '+(i+1)+'</h3><p lang="en">'+escape(speakingSets[id][i])+'</p><p data-i18n-ignore>'+escape(v)+'</p><div data-replay="'+escape(d.voicePrefix+':'+i)+'"></div></section>').join('')+productionRating(event,mode)+button('Examens blancs','#mock');
    const band=roughBand(d.correct);
    return header+'<section class="result flow"><h2>'+note(grade(d))+'</h2><p>'+d.correct+' / '+d.total+
      (band===null?'':' · Band ≈ '+band)+'</p><p>'+keyNotice(id,mode)+'</p>'+groupScores(d.groups)+'</section>'+priorities(formatScores(id,mode,d.responses))+
      '<details><summary>'+bi('Feuille corrigée','Marked answer sheet')+'</summary>'+d.responses.map(r=>'<p>Q'+(r.index+1)+' '+(r.ok?'✓':'✗')+' · '+escape(r.value || '—')+' → '+escape(r.expected)+'</p>').join('')+'</details>'+button('Examens blancs','#mock');
  }
  if(step!=='run' || !keyDraft?.until){
    const last=state.list('mock').findLast(e=>e.data.key===key);
    return header+'<section class="panel flow"><h2>'+minutes+' min · '+(mode==='writing'?'2 tasks':mode==='speaking'?'3 parts':'40 questions')+'</h2><p>'+
      (mode==='speaking'?bi('Complément original de la plateforme. Réponds à voix haute aux trois parties, puis utilise la grille orale.','Original platform supplement. Answer the three parts aloud, then use the speaking rubric.'):
      mode==='writing'?(paper.writingPage?bi('Rédige les deux tâches du PDF. Après la remise, évalue chaque production avec la grille.','Write both tasks in the PDF. After submission, assess each response against the rubric.'):bi('Complément original de la plateforme. Compare un tableau puis rédige une discussion argumentée.','Original platform supplement. Compare a table and write a discussion essay.')):keyNotice(id,mode))+'</p>'+
      (keyDraft?.until?button(bi('Reprendre','Resume'),route+'/run','primary'):'<button class="button primary" data-paper-start>'+bi('Démarrer le chronomètre','Start the timer')+'</button>')+
      (last?button('Dernier résultat',route+'/'+last.id):'')+'</section>';
  }
  const v=keyDraft.fields || {};
  return header+'<div class="timer">'+bi('Temps restant','Time left')+' <strong id="timer-value"></strong></div>'+
    '<div class="'+(mode==='speaking'?'stack':'exam-desk')+'">'+(mode==='speaking'?'':mode==='writing' && !paper.writingPage?writingSupplement():paperMedia(id,mode,mode==='listening'?1:mode==='reading'?paper.readingPage:paper.writingPage,paper.tracks))+
    '<form id="paper-form" class="panel flow mt">'+(mode==='speaking'?speakingForm(id,v):mode==='writing'?[1,2].map(n=>'<label class="field">Task '+n+' · '+(n===1?'150 words · 20 min':'250 words · 40 min')+'<textarea name="t'+n+'">'+escape(v['t'+n] || '')+'</textarea></label>').join(''):
      partitions(mode).map(([first,last])=>'<fieldset><legend>Q'+first+'–'+last+'</legend>'+answerBoxes(first,last,v)+'</fieldset>').join(''))+
    '<button class="button primary">'+bi('Remettre ma copie','Submit my answers')+'</button></form></div>';
}
export function writingReview(event){
  const saved=state.latest('attempt','rating:'+event.id);
  return '<section class="panel flow">'+(event.data.values || []).map((value,i)=>'<details><summary>Task '+(i+1)+' · '+(value.trim()?value.trim().split(/\s+/).length:0)+' words</summary><p class="passage" data-i18n-ignore>'+escape(value)+'</p></details>').join('')+'</section>'+
    productionRating(event,'writing',saved);
}
export function productionRating(event,mode,saved=state.latest('attempt','rating:'+event.id)){
  if(saved) return '<section class="result"><h2>'+bi('Autoévaluation','Self-assessment')+' · '+note(grade(saved))+'</h2>'+groupScores(saved.groups)+'</section>'+priorities(saved.groups);
  const count=mode==='writing'?2:1;
  return '<form id="production-rating" data-owner="'+escape(event.id)+'" data-mode="'+mode+'" class="stack mt">'+Array.from({length:count},(_,i)=>
    '<div>'+(count>1?'<h2>Task '+(i+1)+'</h2>':'')+(mode==='writing' && !event.data?.values?.[i]?.trim()?
      '<p>'+bi('Copie vide · 0 / 10','Blank response · 0 / 10')+'</p>':ratingFields(mode,'r'+i+'-'))+'</div>').join('')+
    '<button class="button primary">'+bi('Voir ma note de travail et mes priorités','Show my practice score and priorities')+'</button></form>';
}
export function mountRating(root){
  const form=root.querySelector('#production-rating');
  if(!form) return;
  form.onsubmit=e=>{
    e.preventDefault();
    const mode=form.dataset.mode,values=Object.fromEntries(new FormData(form));
    const first=ratedGroups(mode,'r0-',values);
    const second=mode==='writing'?ratedGroups(mode,'r1-',values):null;
    const groups=first.map((g,i)=>({...g,correct:g.correct+(second?2*second[i].correct:0),total:second?6:2}));
    const data={key:'rating:'+form.dataset.owner,scope:'ielts',type:bi('Autoévaluation','Self-assessment')+' · '+mode,groups,
      correct:groups.reduce((n,g)=>n+g.correct,0),total:groups.reduce((n,g)=>n+g.total,0),ratings:values};
    state.record('attempt',data);
    form.outerHTML=productionRating({id:form.dataset.owner},mode,data);
  };
}
export function mountPaper(root,id,mode){
  mountRating(root);
  root.querySelectorAll('[data-replay]').forEach(box=>{
    const rec=state.list('speaking').findLast(e=>e.data.recordingBase===box.dataset.replay);
    if(rec)loadAudio(box,rec.data.recordingKey);
  });
  const start=root.querySelector('[data-paper-start]'),form=root.querySelector('#paper-form');
  const key=id+'-'+mode,route='paper/'+id+'/'+mode;
  if(start) start.onclick=()=>{
    state.record('mock-draft',{key,until:Date.now()+(mode==='listening'?32:mode==='speaking'?14:60)*60000,fields:{}});
    location.hash=route+'/run';
  };
  if(!form)return;
  const draft=state.latest('mock-draft',key);
  const voicePrefix=key+':'+draft.until;
  if(mode==='speaking')recordTools(root,voicePrefix);
  let finished=false;
  const fields=()=>Object.fromEntries(new FormData(form));
  saveWhileTyping(form,()=>{if(!finished) state.record('mock-draft',{...draft,fields:fields()});});
  const finish=()=>{
    if(finished)return;
    finished=true;
    const v=fields(),paper=papers[id];
    let data;
    if(mode==='speaking') data={voicePrefix,values:[v.t1 || '',v.t2 || '',v.t3 || '']};
    else if(mode==='writing') data={values:[v.t1 || '',v.t2 || '']};
    else {
      data=markPaper(paper,mode,Array.from({length:40},(_,i)=>v['q'+(i+1)]));
      data.groups=partitions(mode).map(([first,last],i)=>({name:(mode==='reading'?'Passage ':'Part ')+(i+1)+' · Q'+first+'–'+last,
        skill:mode,total:last-first+1,correct:data.responses.slice(first-1,last).filter(r=>r.ok).length}));
    }
    const event=state.record('mock',{...data,key,paper:id,mode,type:paper.title+' · '+mode});
    state.record('mock-draft',{key,until:null});
    if(event)location.hash=route+'/'+event.id;
  };
  form.onsubmit=e=>{e.preventDefault();finish();};
  startClock(root,draft.until,finish);
}
