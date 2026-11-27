// Rütbe, enerji, pencereler ve ekipman kullanımı.

const RANKS = [
  [0, 'Dedektif'],
  [150, 'Kıdemli Dedektif'],
  [350, 'Komiser Yardımcısı'],
  [700, 'Komiser'],
  [1200, 'Başkomiser'],
];
function rankOf(xp) {
  let i = 0;
  RANKS.forEach((r, j) => {
    if (xp >= r[0]) i = j;
  });
  const nx = RANKS[i + 1];
  return { i, name: RANKS[i][1], from: RANKS[i][0], to: nx ? nx[0] : null };
}
let maxEnergy = 5;
const ENERGY_REGEN_MS = 20 * 60 * 1000;
const syncPerks = () => {
  maxEnergy = hasPerk('enerji') ? 7 : 5;
};
function energy() {
  let e = state.en ?? maxEnergy,
    ts = state.ents || Date.now();
  const n = Math.floor((Date.now() - ts) / ENERGY_REGEN_MS);
  if (e >= maxEnergy) {
    e = maxEnergy;
    ts = Date.now();
  } else if (n > 0) {
    e = Math.min(maxEnergy, e + n);
    ts = e >= maxEnergy ? Date.now() : ts + n * ENERGY_REGEN_MS;
  }
  state.en = e;
  state.ents = ts;
  return { e, next: e >= maxEnergy ? 0 : ENERGY_REGEN_MS - (Date.now() - ts) };
}
const formatTime = ms => {
  const t = Math.ceil(ms / 1000);
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
};
function modal(ico, title, text, btns, note = '') {
  return new Promise(res => {
    const m = $('modal');
    m.innerHTML = `<div class="mc2"><div class="icw">${ico}</div><h3>${title}</h3><p>${text}</p>${note ? `<div class="note">${note}</div>` : ''}<div class="bt">${btns.map((b, i) => `<button data-i="${i}" class="${b.main ? 'main' : ''}">${b.t}</button>`).join('')}</div></div>`;
    m.classList.add('on');
    m.querySelectorAll('[data-i]').forEach(
      b =>
        (b.onclick = e => {
          e.stopPropagation();
          tone(520, 0.08, 'triangle', 0.04);
          m.classList.remove('on');
          res(+b.dataset.i);
        })
    );
  });
}
function fakeAd() {
  return new Promise(res => {
    const m = $('modal');
    m.innerHTML = `<div class="mc2"><div class="icw">${ICONS.tv}</div><h3>Reklam oynuyor…</h3><p>Prototip: gerçek reklam yerine kısa bir bekleme.</p></div>`;
    m.classList.add('on');
    setTimeout(
      () => {
        m.classList.remove('on');
        res();
      },
      state.fast ? 200 : 1500
    );
  });
}
async function needEnergy() {
  while (true) {
    const { e, next } = energy();
    if (e > 0) {
      state.en = e - 1;
      if (e >= maxEnergy) state.ents = Date.now();
      saveProgress();
      return;
    }
    const c = state.coins >= 30;
    const r = await modal(
      ICONS.bolt,
      'Enerjin bitti',
      'Yeni bir vakaya başlamak 1 enerji harcar. Yeni enerji ' + formatTime(next) + ' sonra gelir.',
      [
        { t: 'Reklam izle: +1 enerji', main: 1 },
        ...(c ? [{ t: `30 altınla doldur (sende ${state.coins})` }] : []),
        { t: 'Vazgeç' },
      ]
    );
    if (r === 0) {
      await fakeAd();
      state.en = 1;
    } else if (c && r === 1) {
      state.coins -= 30;
      state.en = maxEnergy;
    } else throw new Quit();
  }
}
const ITEM_INFO = {
  lens: [ICONS.lens, 'Büyüteç, sahnedeki bir delilin yerini gösterir.'],
  hints: [ICONS.hint, 'İpucu, hangi delili göstermen gerektiğini söyler.'],
  mimik: [
    ICONS.eye,
    'Mimik okuma, şüphelinin yüzündeki küçük ifadelerden yalan söyleyip söylemediğini anlamanı sağlar.',
  ],
  uv: [ICONS.uv, 'UV lamba, olay yerinde gözle görünmeyen gizli bir delili ortaya çıkarır.'],
};
async function needItem(k, label, price) {
  const c = state.coins >= price;
  const r = await modal(ITEM_INFO[k][0], `${label} kalmadı`, ITEM_INFO[k][1], [
    { t: 'Reklam izle: +1', main: 1 },
    ...(c ? [{ t: `3 tane · ${price} altın (sende ${state.coins})` }] : []),
    { t: 'Vazgeç' },
  ]);
  if (r === 0) {
    await fakeAd();
    state[k]++;
    saveProgress();
    return true;
  }
  if (c && r === 1) {
    state.coins -= price;
    state[k] += 3;
    saveProgress();
    return true;
  }
  return false;
}
