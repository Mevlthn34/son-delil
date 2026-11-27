// Ortak yardımcılar ve oyun durumu (state).

const $ = id => document.getElementById(id),
  stage = $('stage');
const wait = ms => new Promise(r => setTimeout(r, ms));
const state = {
  name: '',
  av: 0,
  ev: [],
  hearts: 3,
  stars: {},
  inCase: false,
  fast: false,
  addTimeline: [],
  notes: {},
  met: [],
  xp: 0,
  coins: 100,
  en: 5,
  ents: 0,
  lens: 3,
  hints: 2,
  mimik: 2,
  uv: 1,
  noAds: false,
  own: ['lacivert', 'hat0', 'acc0'],
  wear: { coat: 'lacivert', hat: 'hat0', acc: 'acc0' },
  perks: [],
};
const fillName = t =>
  t.replace(/\{ad\}/g, state.name).replace(/\{AD\}/g, state.name.toLocaleUpperCase('tr-TR'));
