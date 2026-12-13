import {english} from './content/english.js';
import {uiEnglish} from './content/english-overrides.js';

let language = 'fr';
const registered = new Map();
const textSources = new WeakMap();
const attributeSources = new WeakMap();
const attributes = ['aria-label', 'aria-description', 'placeholder', 'title', 'alt'];
const skip = '[data-i18n-ignore], script, style, textarea, [contenteditable="true"], pre[lang="en"]';
const normalize = text => text.trim().replace(/[’']/g, '’').replace(/[\u00a0\u202f]/g, ' ');
const catalog = new Map(Object.entries({...english, ...uiEnglish}).map(([fr, en]) => [normalize(fr), en]));

export const getLanguage = () => language;

export function setLanguage(next) {
  language = next === 'en' ? 'en' : 'fr';
  if (typeof document !== 'undefined') document.documentElement.lang = language;
}

function direct(text) {
  const key = normalize(text);
  return registered.get(key) ?? catalog.get(key);
}

export function registerEnglishLessons(lessons) {
  function add(fr, en) {
    if (typeof fr === 'string' && typeof en === 'string' && en) registered.set(normalize(fr), en);
  }
  for (const lesson of lessons) {
    const en = lesson.english;
    if (!en) continue;
    for (const key of ['title', 'objective', 'explanation', 'exception', 'hint']) add(lesson[key], en[key]);
    lesson.important.forEach((text, index) => add(text, en.important?.[index]));
    lesson.examples.forEach(([, , reason], index) => add(reason, en.examples?.[index]?.[1]));
    add(lesson.error[2], en.error?.[2]);
  }
}

const dynamic = [
  [/^(\d+) règles$/, '$1 rules'],
  [/^(\d+) règles · (\d+) questions$/, '$1 rules · $2 questions'],
  [/^([\d.,]+\s*%) évalués$/, '$1 assessed'],
  [/^(\d+) séries évaluées sur (\d+)$/, '$1 of $2 sets assessed'],
  [/^(\d+)\s*\/\s*(\d+) séries évaluées$/, '$1 / $2 sets assessed'],
  [/^(\d+) sur (\d+) séries évaluées$/, '$1 of $2 sets assessed'],
  [/^(\d+) min de cours environ$/, 'About $1 min of study'],
  [/^Écouter la lettre (\w)$/, 'Listen to the letter $1'],
  [/^Réponse à la question (\d+)$/, 'Answer to question $1'],
  [/^(\d+)\s*\/\s*(\d+) réponses corrigées$/, '$1 / $2 answers checked'],
  [/^(\d+) bonnes réponses sur (\d+)$/, '$1 correct out of $2'],
  [/^(\d+)\s*\/\s*(\d+) bonnes réponses$/, '$1 / $2 correct answers'],
  [/^(\d+) bonnes réponses$/, '$1 correct answers'],
  [/^Série (\d+) sur (\d+) · Dernière note (.+)$/, 'Set $1 of $2 · Latest score $3'],
  [/^Première (.+) · Dernière (.+) · Meilleure (.+)$/, 'First $1 · Latest $2 · Best $3'],
  [/^(\d+) réponses correctes(?: · ([\d.]+\s*%) de réussite)?$/, (_, n, rate) => `${n} correct answers${rate ? ' · ' + rate + ' accuracy' : ''}`],
  [/^(\d+) jour\(s\) de suite$/, '$1 consecutive days'],
  [/^(\d+) carte\(s\) à revoir$/, '$1 cards to review'],
  [/^(\d+) à revoir$/, '$1 to review'],
  [/^(\d+) erreur\(s\) dans les dernières séries · (\d+) au total · (.+)$/, '$1 errors in the latest sets · $2 total · $3'],
  [/^(.+) · (\d+) activité\(s\), (\d+) min$/, '$1 · $2 activities, $3 min'],
  [/^(\d+) jours?$/, '$1 days'],
  [/^(\d+) mots minimum$/, '$1 words minimum'],
  [/^(\d+) min · (\d+) mots minimum$/, '$1 min · $2 words minimum'],
  [/^mots · (\d+) minimum$/, 'words · $1 minimum'],
  [/^(\d+) min de préparation et jusqu’à (\d+) min de réponse\.$/, '$1 min to prepare and up to $2 min to respond.'],
  [/^(\d+) mots · objectif de (\d+) mots à atteindre$/, '$1 words · target $2 words'],
  [/^(\d+) mots · objectif de longueur atteint$/, '$1 words · word count target met'],
  [/^(\d+) hésitation\(s\) inscrite\(s\) dans la transcription\. Écoute ton enregistrement et coche les critères que tu as travaillés\.$/, '$1 hesitations in the transcript. Listen to your recording and select the criteria you practised.'],
  [/^Band indicatif (.+)\. Les seuils varient selon la version du test\.$/, (_, band) => `Estimated band ${translate(band)}. Thresholds vary by test version.`],
  [/^Corrigé · (.+)$/, (_, name) => `Answer key · ${translate(name)}`],
  [/^Entraînement · (.+)$/, (_, name) => `Practice · ${translate(name)}`],
  [/^Dictée · (.+)$/, (_, name) => `Dictation · ${translate(name)}`],
  [/^Production consignée · (.+)$/, 'Response saved · $1'],
  [/^Enchaîner avec (.+)$/, (_, name) => `Continue with ${translate(name)}`],
  [/^Revoir (.+)$/, (_, name) => `Review ${translate(name)}`],
  [/^Which sentence matches the rule clue\? (.+)$/, (_, clue) => `Which sentence matches the rule clue? ${translate(clue)}`],
  [/^Répétitions à relire (.+)\. Garde les termes techniques nécessaires\. Pour le reste, essaie un pronom clair ou une paraphrase\.$/, 'Repeated words to review: $1. Keep essential technical terms. Try a clear pronoun or a paraphrase for the rest.'],
  [/^(\d+) entrées réparties par thème, des unités B1 à l’anglais académique et à la Data Science\.$/, '$1 entries by topic, from the B1 units to academic English and data science.'],
  [/^(\d+) verbes avec leurs trois formes, traduction, audio et révision\.$/, '$1 verbs with their three forms, meanings, audio and review.'],
  [/^(\d+) résultats?$/, (_, count) => `${count} ${count === '1' ? 'result' : 'results'}`],
  [/^([a-z-]+) · (.+)$/, (text, verb, gloss) => direct(gloss) ? `${verb} · ${direct(gloss)}` : text],
];

function translate(text) {
  const exact = direct(text);
  if (exact !== undefined) return exact;
  const key = normalize(text);
  for (const [pattern, replacement] of dynamic) {
    if (pattern.test(key)) return key.replace(pattern, replacement);
  }
  return text;
}

export function tr(value) {
  if (language !== 'en' || typeof value !== 'string' || !value.trim()) return value;
  const text = value.trim();
  const translated = translate(text);
  return translated === text ? value : value.replace(text, () => translated);
}

function reorderedPrompt(answer) {
  const words = answer.split(/\s+/);
  if (words.length < 2) return '';
  return `Put the words in order to form a complete sentence: ${words.slice(1).reverse().join(' / ')} / ${words[0]}`;
}

export function localizedPrompt(prompt, answer = '') {
  if (language !== 'en') return prompt;
  if (/^Traduis\b/i.test(prompt) && typeof answer === 'string') {
    const reordered = reorderedPrompt(answer.split('|')[0]);
    if (reordered) return reordered;
  }
  return tr(prompt);
}

export function localizedLesson(lesson) {
  if (language !== 'en') return lesson;
  return {
    ...lesson,
    title: tr(lesson.title),
    objective: tr(lesson.objective),
    explanation: tr(lesson.explanation),
    exception: tr(lesson.exception),
    hint: tr(lesson.hint),
    important: lesson.important.map(tr),
    examples: lesson.examples.map(([sentence, , reason]) => [sentence, '', tr(reason)]),
    error: [lesson.error[0], lesson.error[1], tr(lesson.error[2])],
    exercises: lesson.exercises.map(series => series.map(([prompt, correct, reason, ...rest]) =>
      [localizedPrompt(prompt, correct), correct, tr(reason), ...rest])),
  };
}

function updateText(node) {
  if (!node.parentElement || node.parentElement.closest(skip)) return;
  const current = node.nodeValue;
  const previous = textSources.get(node);
  const source = current === previous?.translation ? previous.source : current;
  const translation = tr(source);
  textSources.set(node, {source, translation});
  if (translation !== current) node.nodeValue = translation;
}

function updateAttributes(node) {
  if (node.closest(skip)) return;
  const previous = attributeSources.get(node) ?? new Map();
  for (const attribute of attributes) {
    const current = node.getAttribute(attribute);
    if (current === null) continue;
    const last = previous.get(attribute);
    const source = current === last?.translation ? last.source : current;
    const translation = tr(source);
    previous.set(attribute, {source, translation});
    if (translation !== current) node.setAttribute(attribute, translation);
  }
  if (previous.size) attributeSources.set(node, previous);
}

export function translateView(root) {
  if (!root) return;
  if (root.nodeType === 3) {
    updateText(root);
    return;
  }
  if (root.nodeType === 1) updateAttributes(root);
  const iterator = root.ownerDocument.createTreeWalker(root, 5);
  for (let node = iterator.nextNode(); node; node = iterator.nextNode()) {
    if (node.nodeType === 3) updateText(node);
    else updateAttributes(node);
  }
}

export function observeTranslations(root) {
  const observer = new MutationObserver(changes => {
    if (language !== 'en') return;
    for (const change of changes) {
      if (change.type === 'attributes') updateAttributes(change.target);
      else if (change.type === 'characterData') updateText(change.target);
      else for (const added of change.addedNodes) translateView(added);
    }
  });
  observer.observe(root, {childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: attributes});
  return observer;
}
