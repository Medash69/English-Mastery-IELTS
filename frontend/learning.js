const spelling = {
  analyse:'analyze', analysed:'analyzed', analysing:'analyzing', behaviour:'behavior',
  centre:'center', colour:'color', colours:'colors', favourite:'favorite', finalise:'finalize',
  learnt:'learned', licence:'license', labour:'labor', organise:'organize', organised:'organized',
  organisation:'organization', programme:'program', programmes:'programs', realised:'realized',
  travelled:'traveled', travelling:'traveling', traveller:'traveler', theatre:'theater',
  cancelled:'canceled', modelling:'modeling', labelled:'labeled', neighbour:'neighbor'
};

const contracted = {
  "won't":'will not', "can't":'cannot', "shan't":'shall not', "i'm":'i am',
  "let's":'let us', "ain't": "ain't"
};

function normalize(text, variants = true) {
  let value = String(text ?? '').normalize('NFKC').toLowerCase()
    .replace(/[’‘]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,'-')
    .replace(/[.!?]+$/g,'').replace(/\s+/g,' ').trim().replace(/[.!?]+$/g,'');
  if (variants) {
    value = value.replace(/\b[a-z]+'[a-z]+\b/g, token => {
      if (contracted[token]) return contracted[token];
      if (token.endsWith("n't")) return token.slice(0,-3) + ' not';
      for (const [suffix, full] of [["'ve",'have'], ["'re",'are'], ["'ll",'will']]) {
        if (token.endsWith(suffix)) return token.slice(0,-suffix.length) + ' ' + full;
      }
      return token;
    }).replace(/\bcan not\b/g,'cannot').replace(/\b[a-z]+\b/g, word => spelling[word] || word);
  }
  return value;
}

function possible(text, variants) {
  const value = normalize(text, variants);
  if (!variants) return [value];
  const pairs = [[/\b(i|you|he|she|it|we|they)'d\b/g,'would','had'],
    [/\b(he|she|it|that|there|here|what|who|where)'s\b/g,'is','has']];
  const options = [value];
  for (const [regex, first, second] of pairs) {
    for (const option of [...options]) {
      if (option.search(regex) < 0) continue;
      options.push(option.replace(regex, '$1 ' + first), option.replace(regex, '$1 ' + second));
    }
  }
  return options;
}

export function answer(input, correct, aliases = [], choice = false) {
  if (!String(input ?? '').trim()) return false;
  const accepted = String(correct).split('|').concat(choice ? [] : aliases);
  if (choice) return accepted.some(item => normalize(item, false) === normalize(input, false));
  const userForms = possible(input, true);
  return accepted.some(item => {
    const expected = normalize(item);
    if (userForms.includes(expected)) return true;
    // A contracted expected answer remains equivalent to an expanded answer.
    if (!/\b(?:i|you|he|she|it|we|they|that|there|here|what|who|where)'[sd]\b/.test(expected)) return false;
    return possible(item, true).includes(normalize(input));
  });
}

export const SCORE_MAX = 10;
export function grade(data) {
  return data?.total > 0 ? data.correct / data.total * SCORE_MAX : null;
}

export function summarize(events, keys) {
  const targeted = new Set(keys);
  const sets = Object.fromEntries(keys.map(key => [key, {first:null, latest:null, best:null, attempts:0}]));
  for (const event of events) {
    if (event.kind !== 'attempt' || !targeted.has(event.data.key)) continue;
    const result = grade(event.data);
    if (!Number.isFinite(result)) continue;
    const set = sets[event.data.key];
    set.first ??= result;
    set.latest = result;
    set.best = Math.max(set.best ?? 0, result);
    set.attempts++;
  }
  const evaluated = Object.values(sets).filter(set => set.attempts);
  return {
    note: evaluated.length ? evaluated.reduce((sum, set) => sum + set.latest, 0) / evaluated.length : null,
    coverage: keys.length ? Math.round(evaluated.length / keys.length * 1000) / 10 : 0,
    count: evaluated.length, total: keys.length, sets
  };
}

export function mastery(note, coverage) {
  if (note === null) return ['Non évalué','neutral'];
  if (note < 4) return ['Difficulté importante','red'];
  if (note < 6) return ['Fragile','orange'];
  if (note < 7.5 || coverage < 100) return ['En progression','yellow'];
  if (note < 9) return ['Bien maîtrisé','green'];
  return ['Excellente maîtrise','blue'];
}

export function overall(scores) {
  if (scores.length !== 4 || scores.some(score => !Number.isFinite(score) || score < 0 || score > 9 || score * 2 % 1)) return null;
  return Math.round(scores.reduce((sum, score) => sum + score, 0) / 2) / 2;
}

export const delays = [1,3,7,14,30];
export function reviewDate(at, stage) {
  const date = new Date(at);
  date.setUTCDate(date.getUTCDate() + delays[Math.min(delays.length - 1, Math.max(0, stage - 1))]);
  return date.toISOString();
}

const kinds = new Set(['attempt','visit','study','setting','draft','writing','speaking','review','diagnostic','ielts-diagnostic','mock','mock-draft','reset']);
const iso = /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/;
export function validEvent(event) {
  if (!event || typeof event !== 'object') return false;
  if (typeof event.id !== 'string' || !/^[A-Za-z0-9_-]{1,100}$/.test(event.id) ||
      typeof event.at !== 'string' || !iso.test(event.at) || Number.isNaN(Date.parse(event.at)) ||
      !kinds.has(event.kind) || !event.data || typeof event.data !== 'object' || Array.isArray(event.data)) return false;
  if (event.kind === 'attempt') {
    const {key, total, correct} = event.data;
    return typeof key === 'string' && Number.isSafeInteger(total) && total > 0 &&
      Number.isSafeInteger(correct) && correct >= 0 && correct <= total;
  }
  return true;
}
export function cleanEvents(events) {
  const unique = new Map();
  for (const event of events) if (validEvent(event) && !unique.has(event.id)) unique.set(event.id, event);
  const sorted = [...unique.values()].sort((a,b) => a.at.localeCompare(b.at) || a.id.localeCompare(b.id));
  return sorted.slice(Math.max(0, sorted.findLastIndex(event => event.kind === 'reset')));
}
