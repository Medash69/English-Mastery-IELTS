import test from 'node:test';
import assert from 'node:assert/strict';
import { answer, grade, summarize, cleanEvents, overall, reviewDate } from '../frontend/learning.js';

test('exact answers allow common contractions, spelling and listed alternatives', () => {
  assert.equal(answer("  She’s travelled.  ", "She has traveled", [], false), true);
  assert.equal(answer("He go to class", "He goes to class", [], false), false);
  assert.equal(answer("will not", "won't", [], false), true);
  assert.equal(answer('Zéro', '0|zero', [], false), false);
  assert.equal(answer('variant', 'answer', ['variant'], false), true);
  assert.equal(answer('wrong', 'answer', ['wrong'], true), false);
});
test('scoring preserves first, latest and best from complete sets with honest coverage', () => {
  const first = {at:'2026-12-01T11:00:00Z',kind:'attempt',data:{scope:'grammar',key:'test:0',correct:2,total:5}};
  const last = {...first, at:'2026-12-01T11:15:00Z',data:{...first.data,correct:4}};
  const synthesis = summarize([first,last], ['test:0','test:1','test:2']);
  assert.deepEqual([synthesis.note,synthesis.coverage,grade(first.data)], [8,33.3,4]);
  assert.deepEqual(synthesis.sets['test:0'], {first:4, latest:8, best:8, attempts:2});
  assert.equal(grade({correct:7,total:10}),7);
  assert.equal(grade({correct:75,total:100}),7.5);
  assert.equal(summarize([], ['test:0']).note, null);
});
test('overall IELTS band handles quarter rounding and absent scores', () => {
  assert.equal(overall([6.5,6.5,5,7]),6.5);
  assert.equal(overall([6,6.5,7,7.5]),7);
  assert.equal(overall([null,6,7,8]),null);
});
test('event import validates, deduplicates and honors reset', () => {
  const base = {id:'old',at:'2026-12-01T11:00:00.000Z',kind:'setting',data:{theme:'dark'}};
  const reset = {id:'reset',at:'2026-12-02T11:00:00.000Z',kind:'reset',data:{}};
  const result = cleanEvents([base,reset,reset,{}, {...base,id:'bad',kind:'madeup'}]);
  assert.deepEqual(result,[reset]);
  assert.equal(reviewDate('2026-12-02T00:00:00.000Z', 3),'2026-12-09T00:00:00.000Z');
});
