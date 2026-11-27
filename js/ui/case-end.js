// Vaka sonu ekranı ve sıradaki vaka tanıtımı.

const CASE_META = {
  1: {
    t: "GALATA'DA ÖLÜM",
    k: 'burak',
    a: 'Burak Tunç tutuklandı',
    d: "Kahve Durağı'nın sahibi. Leyla Demir'i, yasa dışı borç defterini ortaya çıkarmasın diye zehirledi.",
  },
  3: {
    t: 'SON VAPUR',
    k: 'emre',
    a: 'Emre Kaya tutuklandı',
    d: "Deniz Aral'ın iş ortağı. Depreme dayanıksız betonu belediyeye bildirecek olan ortağını vapurdan itti.",
  },
  2: {
    t: "KADIKÖY'DE MAT",
    k: 'hakan',
    a: 'Hakan Sezer tutuklandı',
    d: "Kulübün saymanı. Zimmetine geçirdiği parayı açıklayacak olan Turgut Ersoy'u bronz bir kupayla öldürdü.",
  },
};
const TEASERS = {
  4: {
    title: "BALAT'TA SAHTE İMZA",
    name: "Balat'ta Sahte İmza",
    lines: [
      'Balat. Yağmurlu bir pazartesi.',
      'Bir antika dükkânı, yüz yıllık bir belge.',
      'Ve belgedeki imza... sahte.',
    ],
  },
};
async function caseEnd(cid = 1) {
  clearCheckpoint();
  $('file').classList.remove('on');
  hidePor();
  $('dlg').classList.remove('on');
  const st = state.hearts,
    first = !(state.stars[cid] > 0),
    M = CASE_META[cid];
  state.stars[cid] = Math.max(state.stars[cid] || 0, st);
  const xp = (first ? 100 + st * 50 : 30) + (state.bonus ? 30 : 0),
    gold = first ? 50 + st * 25 : 20,
    before = rankOf(state.xp);
  state.xp += xp;
  state.coins += gold;
  const after = rankOf(state.xp);
  saveProgress();
  state.inCase = false;
  hud();
  const e = $('end');
  e.innerHTML = `<h2>VAKA ÇÖZÜLDÜ</h2><div class="sub">${M.t}</div><div class="stars">${starIcons(st)}</div>
   ${after.i > before.i ? `<div class="rankup">RÜTBE ATLADIN: ${after.name.toLocaleUpperCase('tr-TR')}</div>` : ''}
   <div class="gainrow"><span>+<b class="cnt" data-n="${xp}">0</b> XP</span><span>${ICONS.coin}+<b class="cnt" data-n="${gold}">0</b></span></div>${state.bonus ? '<div class="small" style="margin:-2cqw 0 4cqw">Gizli delil bonusu: +30 XP</div>' : ''}
   <div class="rr"><div class="mini">${person(CHARACTERS[M.k])}</div><div style="flex:1;text-align:left"><b>${M.a}</b><span>${M.d}</span></div></div>
   <div class="small">Kalan can: ${st}/3 · Toplanan delil: ${state.ev.length}</div><div class="endbtns"><button class="ok" id="tomenu">ANA SAYFA</button><button class="ok alt" id="tonext">SIRADAKİ VAKA ›</button></div>`;
  e.classList.add('on');
  sting();
  e.querySelectorAll('.cnt').forEach(c => {
    const n = +c.dataset.n,
      t0 = performance.now();
    (function f() {
      const k = Math.min(1, (performance.now() - t0) / 1100);
      c.textContent = Math.round(n * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(f);
    })();
  });
  if (after.i > before.i)
    setTimeout(() => {
      [523, 659, 784, 1047].forEach((f, i) =>
        setTimeout(() => tone(f, 0.4, 'triangle', 0.06), i * 120)
      );
    }, 600);
  const pick = await new Promise(r => {
    $('tomenu').onclick = ev => {
      ev.stopPropagation();
      r('menu');
    };
    $('tonext').onclick = ev => {
      ev.stopPropagation();
      r('next');
    };
  });
  e.classList.remove('on');
  if (pick === 'menu') return;
  if (CASE_RUNNERS[cid + 1]) return 'next';
  const next = TEASERS[cid + 1];
  if (!next) return;
  await fade(1);
  setBg('black');
  ramp(rainG, 0, 1);
  ramp(droneG, 0.06, 1);
  await fade(0);
  await center(next.lines, 1100);
  $('cen').innerHTML =
    `<div class="tcard chap teaser"><div class="t0">SIRADAKİ VAKA</div><div class="t1">${next.title}</div></div>`;
  sting();
  await wait(state.fast ? 400 : 2600);
  $('cen').innerHTML = '';
  await modal(
    ICONS.lock,
    'Çok yakında',
    `${next.name} yakında açılacak. Ana sayfadan vaka dosyalarını takip edebilirsin.`,
    [{ t: 'ANA SAYFAYA DÖN', main: 1 }]
  );
}
