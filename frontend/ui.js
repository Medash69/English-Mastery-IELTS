import {getLanguage} from './i18n.js';

const arrows = {
  home:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  book:'<path d="M12 7c-3-3-6-3-9-2v14c3-1 6-1 9 2 3-3 6-3 9-2V5c-3-1-6-1-9 2v14"/>',
  course:'<path d="M3 7l9-4 9 4-9 4zM3 12l9 4 9-4M3 17l9 4 9-4"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  bolt:'<path d="M13 2 4 14h7l-1 8 10-12h-7z"/>',
  conjugate:'<path d="M4 7h16m-4-4 4 4-4 4M20 17H4m4-4-4 4 4 4"/>',
  words:'<path d="M2 19l5-13 5 13m-8-5h6m9-2c-3-3-6 0-6 3s3 5 6 3m0-8v9"/>',
  head:'<path d="M3 14v-2a9 9 0 1 1 18 0v2M3 14a2 2 0 0 1 2-2h2v7H5a2 2 0 0 1-2-2zm18 0a2 2 0 0 0-2-2h-2v7h2a2 2 0 0 0 2-2z"/>',
  pen:'<path d="M3 21l4-1 13-13-3-3L4 17zM14 7l3 3M10 21h11"/>',
  mic:'<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3m-4 0h8"/>',
  exam:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2h6v2M9 9h6m-6 4h6m-6 4h4"/>',
  profile:'<circle cx="12" cy="7.5" r="3.3"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
  alert:'<path d="M12 3 2 20h20zM12 9v4m0 3v.1"/>',
  cards:'<rect x="6" y="7" width="15" height="13" rx="2"/><path d="M3 15V6a2 2 0 0 1 2-2h11M10 12h7m-7 4h5"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 5h2m4 0h2"/>',
  history:'<path d="M3 12a9 9 0 1 1 3 6.7M3 7v5h5m4-5v5l3 2"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M5 8l1-2 3 1 1-4h4l1 4 3-1 2 3-2 2 2 3-2 4-3-1-1 4h-4l-1-4-3 1-2-4 2-3z"/>',
  sound:'<path d="M3 9h4l5-4v14l-5-4H3zM15 9a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12"/>',
  check:'<path d="m4 12 5 5L20 6"/>'
};
export const icon = name => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (arrows[name] || arrows.book) + '</svg>';
export const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
export const fold = value => String(value ?? '').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
export const uiLocale = () => getLanguage()==='en'?'en-GB':'fr-FR';
export const number = value => new Intl.NumberFormat(uiLocale(),{maximumFractionDigits:1}).format(value);
export const pct = value => number(value) + ' %';
export const note = value => value === null || value === undefined ? '— / 10' : number(value) + ' / 10';
export const pill = (label, color='neutral') => '<span class="pill ' + color + '">' + escape(label) + '</span>';
export const button = (label, href, style='secondary', symbol) => '<a class="button ' + style + '" href="' + escape(href) + '">' + (symbol ? icon(symbol) : '') + escape(label) + '</a>';
export const action = (label, data, style='secondary', symbol) => '<button type="button" class="button ' + style + '" ' + data + '>' + (symbol ? icon(symbol) : '') + escape(label) + '</button>';
export const tile = (symbol,color='') => '<span class="icon-tile ' + color + '">' + icon(symbol) + '</span>';
export const meter = value => '<div class="bar" role="progressbar" aria-label="Couverture" aria-valuenow="' + value + '" aria-valuemin="0" aria-valuemax="100"><i style="width:' + value + '%"></i></div>';
export const title = (area, heading, description='') => '<div class="page-title"><div class="eyebrow">' + escape(area) + '</div><h1>' + escape(heading) + '</h1>' + (description ? '<p>' + escape(description) + '</p>' : '') + '</div>';
export const empty = text => '<div class="empty">' + escape(text) + '</div>';
export const options = (items, selected) => items.map(item => {
  const [value, title] = typeof item === 'string' ? [item,item] : item;
  return '<option value="' + escape(value) + '"' + (String(value) === String(selected) ? ' selected' : '') + '>' + escape(title) + '</option>';
}).join('');
export const stamp = value => Number.isNaN(Date.parse(value)) ? '—' : new Intl.DateTimeFormat(uiLocale(),{dateStyle:'medium',timeStyle:'short'}).format(new Date(value));
export const day = value => new Intl.DateTimeFormat('fr-CA',{year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(value));
export const link = (name,url) => '<a href="' + escape(url) + '" target="_blank" rel="noopener noreferrer">' + escape(name) + '</a>';
export const formula = value => escape(value).replace(/\[([savcnt]):([^\]]+)\]/g,'<span class="segment $1">$2</span>');
export const spoken = text => 'data-speak="' + escape(text) + '"';
export const speakButton = (label, text) => action(label, spoken(text), 'secondary', 'sound');

let toastTimer;
export function toast(value) {
  const node = document.querySelector('#toast');
  node.textContent = value;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { node.textContent = ''; }, 4500);
}
export function speak(text, rate = .92, onFinish = () => {}) {
  if (!('speechSynthesis' in window)) {
    toast('La lecture audio est indisponible dans ce navigateur.');
    return false;
  }
  const voices = speechSynthesis.getVoices();
  if (!voices.some(voice => voice.lang.toLowerCase().startsWith('en'))) {
    toast('Une voix anglaise doit être activée dans ton système ou ton navigateur.');
    return false;
  }
  speechSynthesis.cancel();
  const english = voices.filter(voice => voice.lang.toLowerCase().startsWith('en'));
  const voice = english.find(voice => voice.lang === 'en-GB') || english[0];
  const passages = text.split(/\n\n+/).filter(Boolean).map(part=>part.replace(/^[A-Za-z -]{1,23}: /,''));
  const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter('en',{granularity:'sentence'}) : null;
  const segments = passages.flatMap(part=>segmenter ? [...segmenter.segment(part)].map(item=>item.segment) :
    part.match(/[^.!?]+[.!?]*/g) || [part]);
  const say = index => {
    const utterance = new SpeechSynthesisUtterance(segments[index]);
    utterance.lang = voice.lang;
    utterance.voice = voice;
    utterance.rate = rate;
    utterance.onend = () => index + 1 < segments.length ? say(index + 1) : onFinish(true);
    utterance.onerror = event => {
      if (!['canceled','interrupted'].includes(event.error)) toast('La lecture audio a échoué. Vérifie la voix anglaise.');
      onFinish(false);
    };
    speechSynthesis.speak(utterance);
  };
  if (!segments.length) return false;
  say(0);
  return true;
}

export function download(filename, content, type) {
  const href = URL.createObjectURL(new Blob([content],{type}));
  const anchor = document.createElement('a');
  anchor.href = href;
  anchor.download = filename;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(href),1000);
}
export const words = value => (String(value).trim().match(/[\p{L}\d]+(?:['’–-][\p{L}\d]+)*/gu) || []).length;
