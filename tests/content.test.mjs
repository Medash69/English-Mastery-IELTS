import test from 'node:test';
import assert from 'node:assert/strict';
import {foundations} from '../frontend/content/foundations.js';
import {advanced} from '../frontend/content/advanced.js';
import {communication} from '../frontend/content/communication.js';
import {c1,additionalSources} from '../frontend/content/c1.js';
import {withFullSeries} from '../frontend/content/extra-exercises.js';
import {modules,sources as baseSources} from '../frontend/content/catalog.js';
import {setLanguage,localizedLesson,registerEnglishLessons,tr} from '../frontend/i18n.js';
import {vocabulary,categories} from '../frontend/content/vocabulary.js';
import {irregular,conjugate,tenses} from '../frontend/conjugation.js';
import {ielts} from '../frontend/content/ielts.js';
import {extraPractice} from '../frontend/content/ielts-extra.js';
import {answer} from '../frontend/learning.js';
import {papers,markPaper,formatScores,speakingSets} from '../frontend/content/dreem.js';
import {mapLesson} from '../frontend/content/maps.js';

test('supplied IELTS keys keep all 40 marks, aliases and unordered multi-answer pairs',()=>{
  for(const [id,paper] of Object.entries(papers)){
    assert.equal(speakingSets[id].length,3);
    for(const mode of ['reading','listening']){
      const values=paper[mode].map(variants=>variants.at(-1).toLowerCase());
      assert.equal(values.length,40);
      for(const n of paper.pairs[mode]) [values[n],values[n-1]]=[values[n-1],values[n]];
      const result=markPaper(paper,mode,values);
      assert.equal(result.correct,40);
      assert.equal(formatScores(id,mode,result.responses).reduce((sum,g)=>sum+g.total,0),40);
      for(const n of paper.pairs[mode]){
        const copy=[...values];
        copy[n]=copy[n-1];
        assert.equal(markPaper(paper,mode,copy).correct,39);
      }
      assert.equal(markPaper(paper,mode,[]).correct,0);
    }
  }
  assert.deepEqual(mapLesson.exercises.map(series=>series.length),[10,10,10]);
  assert.equal(new Set(mapLesson.exercises.flat().map(q=>q[0])).size,30);
});

const sources = {...baseSources,...additionalSources};
const lessons = [...foundations,...advanced,...communication,...c1].map(withFullSeries);
const items = lessons.flatMap(lesson=>lesson.exercises.flat());
const present = text=>typeof text==='string'&&text.trim().length>0;
const plainQuote = text=>text.toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ');
test('every rule belongs to a documented chapter and has original, complete training', () => {
  assert.equal(new Set(lessons.map(lesson=>lesson.id)).size,lessons.length);
  assert.equal(new Set(items.map(item=>item[0])).size,items.length);
  for (const module of modules) assert.ok(lessons.some(lesson=>lesson.module===module.id));
  for (const lesson of lessons) {
    const label = lesson.id;
    assert.ok(/^[a-z0-9-]+$/.test(label),label);
    assert.ok(['title','level','objective','explanation','exception','hint'].every(key=>present(lesson[key])),label);
    assert.ok(lesson.formulas.length && lesson.formulas.every(present),label);
    assert.ok(lesson.important.length && lesson.important.every(present),label);
    assert.ok(lesson.source.length && lesson.source.every(key=>Object.hasOwn(sources,key)),label);
    assert.equal(lesson.examples.length,5,label);
    assert.ok(lesson.examples.every(example=>example.length===3&&example.every(present)),label);
    assert.ok(lesson.error.length===3 && lesson.error.every(present),label);
    assert.equal(lesson.exercises.length,3,label);
    for (const [index,series] of lesson.exercises.entries()) {
      assert.equal(series.length,10,label);
      for (const item of series) {
        assert.ok(item.slice(0,3).every(present),label);
        if (index===0) {
          assert.equal(item[3].filter(option=>answer(option,item[1],[],true)).length,1,label);
        } else {
          assert.ok((item[3]||[]).every(option=>answer(option,item[1],item[3],false)),label);
        }
      }
    }
  }
});
test('English mode translates grammar guidance without rewriting exercise answers', () => {
  registerEnglishLessons(c1);
  const source = lessons.find(lesson=>lesson.id==='present-simple');
  setLanguage('en');
  const english = localizedLesson(source);
  assert.notEqual(english.explanation, source.explanation);
  assert.notEqual(english.examples[0][2],source.examples[0][2]);
  assert.equal(english.examples[0][1],'');
  assert.equal(english.exercises[0][0][1],source.exercises[0][0][1]);
  assert.equal(tr('Historique des tests'),'Test history');
  const advanced = c1[0];
  assert.equal(localizedLesson(advanced).explanation,advanced.english.explanation);
  for (const lesson of c1) {
    for (const [, , reason] of lesson.exercises.flat()) assert.notEqual(tr(reason),reason);
  }
  setLanguage('fr');
  assert.equal(localizedLesson(source),source);
});
test('IELTS Academic original test matches all four required section counts', () => {
  for (const name of ['listening','reading']) {
    const sections = ielts[name].sections;
    assert.equal(sections.length,name==='listening'?4:3);
    assert.equal(sections.flatMap(section=>section.questions).length,40);
    for (const section of sections) {
      if (name==='listening') assert.equal(section.questions.length,10);
      for (const item of section.questions) {
        assert.ok(item.slice(0,3).every(present));
        assert.ok(present(item[4])&&plainQuote(section.text).includes(plainQuote(item[4])),item[0]);
      }
    }
  }
  const mockWriting = ielts.writing.tasks.filter(task=>task.mock);
  assert.deepEqual(mockWriting.map(task=>task.words),[150,250]);
  assert.deepEqual(mockWriting.map(task=>task.minutes),[20,40]);
  assert.equal(ielts.speaking.tasks.filter(task=>task.mock).length,3);
  for (const [section,count] of [[extraPractice.listening[0],10],[extraPractice.reading[0],13]]) {
    assert.equal(section.questions.length,count);
    assert.ok(section.questions.every(item=>plainQuote(section.text).includes(plainQuote(item[4])) && present(item[6].reason)));
  }
});
test('dictionary and conjugator support all finite forms and common spelling changes', () => {
  assert.ok(irregular.length>=150);
  assert.equal(new Set(irregular.map(item=>item.base)).size,irregular.length);
  assert.ok(irregular.every(item=>['base','past','participle','fr','ipa','example'].every(key=>present(item[key]))));
  assert.equal(tenses.slice(0,12).length,12);
  for (const tense of tenses) {
    for (const word of ['be','go','swim','write','try']) {
      for (const form of ['affirmative','negative','question','negative-question']) assert.ok(conjugate(word,'she',tense.id,form),word);
    }
  }
  assert.equal(conjugate('swim','she','present-continuous'),'She is swimming.');
  assert.equal(conjugate('work','I','past-perfect-continuous','question'),'Had I been working?');
  assert.equal(conjugate('spread','they','present-continuous'),'They are spreading.');
  assert.equal(conjugate('forbid','we','present-continuous'),'We are forbidding.');
  assert.equal(conjugate('be','you','past-simple','negative-question'),'Were you not?');
  assert.equal(conjugate('go','he','past-simple','question'),'Did he go?');
});
test('vocabulary is unique, translated and assigned to a learning theme', () => {
  assert.ok(vocabulary.length>=1000);
  assert.equal(new Set(vocabulary.map(item=>item.en.toLowerCase())).size,vocabulary.length);
  for (const item of vocabulary) {
    assert.ok(['en','fr','level','category','pos','definition'].every(key=>present(item[key])),item.en);
    assert.ok(categories.includes(item.category),item.en);
  }
});
