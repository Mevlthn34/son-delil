// Mağaza ekranı: ekipman, gardırop, yetenekler.

function shop(tab = 'ekip') {
  return new Promise(res => {
    const sh = $('shop');
    const ITEMSHOP = [
      ['lens', 'Büyüteç', 'Olay yerinde bir delilin yerini gösterir.', 40],
      ['hints', 'İpucu', 'Hangi delili göstermen gerektiğini söyler.', 30],
      ['mimik', 'Mimik Okuma', 'Şüphelinin yalan söyleyip söylemediğini anla.', 60],
      ['uv', 'UV Lamba', 'Gözle görünmeyen gizli delilleri ortaya çıkar.', 50],
    ];
    let keepScroll = 0;
    const draw = () => {
      const E = energy();
      const R = rankOf(state.xp);
      const head = `<div class="sh"><h2>MAĞAZA</h2><span class="bal">${ICONS.coin}${state.coins}</span><button class="x" data-a="close" aria-label="Kapat">×</button></div>
    <div class="stabs">${[
      ['ekip', 'EKİPMAN'],
      ['gard', 'GARDIROP'],
      ['yet', 'YETENEKLER'],
    ]
      .map(([k, t]) => `<button data-a="t:${k}" class="${tab === k ? 'sel' : ''}">${t}</button>`)
      .join('')}</div>`;
      if (tab === 'gard') {
        const slots = [
          ['coat', 'DIŞ GİYİM'],
          ['hat', 'ŞAPKA'],
          ['acc', 'AKSESUAR'],
        ];
        sh.innerHTML =
          head +
          `<div class="sb"><div class="mirror"><div class="mp">${person(playerLook())}</div><div><b>${state.name || 'Dedektif'}</b><p>Kıyafetlerin oyun boyunca konuşmalarda ve kimlik kartında görünür.</p></div></div>
     ${slots
       .map(
         ([sl, t]) =>
           `<div class="slbl">${t}</div><div class="wgrid">${WARDROBE.filter(w => w.slot === sl)
             .map((w, i) => {
               const own = state.own.includes(w.id),
                 on = state.wear[sl] === w.id,
                 lk = w.r && R.i < w.r && !own;
               const lab = on
                 ? 'GİYİLİ'
                 : own
                   ? 'GİY'
                   : lk
                     ? `${ICONS.lock}${RANKS[w.r][1]}`
                     : w.p
                       ? `${ICONS.coin}${w.p}`
                       : 'ÜCRETSİZ';
               return `<button class="witem ${on ? 'on' : own ? 'own' : ''} ${lk ? 'lk' : ''}" style="--i:${i}" data-a="w:${w.id}"><div class="wp">${person(playerLook({ ...state.wear, [sl]: w.id }))}</div><b>${w.n}</b><span>${lab}</span></button>`;
             })
             .join('')}</div>`
       )
       .join('')}</div>`;
      } else if (tab === 'yet') {
        sh.innerHTML =
          head +
          `<div class="sb"><div class="slbl">KALICI YETENEKLER</div>
     ${PERKS.map((k, i) => {
       const got = hasPerk(k.id);
       return `<div class="perk ${got ? 'got' : ''}" style="--i:${i}"><div class="art">${ICONS[k.ic]}</div><div class="tx"><b>${k.n}</b><small>${k.d}</small></div>${got ? '<span class="ok2">ALINDI</span>' : `<button class="sbuy" data-a="k:${k.id}" ${state.coins < k.p ? 'disabled' : ''}>${ICONS.coin}${k.p}</button>`}</div>`;
     }).join('')}
     <div class="snote">Yetenekler bir kez alınır ve bütün vakalarda geçerlidir.</div></div>`;
      } else
        sh.innerHTML =
          head +
          `<div class="sb">
     <div class="feat"><div class="ribbon">EN POPÜLER</div><h3>Uzman Dedektif Paketi</h3><p>Zor vakalar için her şey bir arada.</p>
      <div class="fitems"><span>${ICONS.eye}5 Mimik</span><span>${ICONS.uv}3 UV</span><span>${ICONS.coin}500</span></div>
      <button class="sbuy" data-a="pack">₺49,99 · Satın al</button></div>
     <div class="slbl">EKİPMAN</div>
     <div class="sgrid">${ITEMSHOP.map(([k, t, d, p], i) => `<div class="item" style="--i:${i}"><div class="art">${ICONS[{ hints: 'hint', mimik: 'eye' }[k] || k]}</div><b>${t} ×3</b><small>${d}<br>Sende: ${state[k]}</small><button class="sbuy" data-a="i:${k}:${p}" ${state.coins < p ? 'disabled' : ''}>${ICONS.coin}${p}</button></div>`).join('')}
      <div class="item" style="--i:4"><div class="art">${ICONS.bolt}</div><b>Enerjiyi doldur</b><small>Enerji: ${E.e}/${maxEnergy}<br>${E.next ? 'Sıradaki: ' + formatTime(E.next) : 'Enerjin dolu'}</small><button class="sbuy" data-a="en" ${state.coins < 30 || E.e >= maxEnergy ? 'disabled' : ''}>${ICONS.coin}30</button></div>
      <div class="item" style="--i:5"><div class="art">${ICONS.noad}</div><b>Reklamsız</b><small>Bütün reklamları kaldırır.<br>${state.noAds ? 'Aktif' : 'Tek seferlik'}</small><button class="sbuy alt" data-a="noad" ${state.noAds ? 'disabled' : ''}>₺79,99</button></div></div>
     <div class="slbl">ALTIN</div>
     <div class="packs">${[
       [500, '₺29,99', 1],
       [1200, '₺59,99', 2],
       [3000, '₺119,99', 3],
     ]
       .map(
         ([n, pr, c], i) =>
           `<button class="pack ${i === 1 ? 'best' : ''}" style="--i:${i}" data-a="c:${n}"><div class="coins">${ICONS.coin.repeat(c)}</div><b>${n.toLocaleString('tr-TR')}</b><span>${pr}</span></button>`
       )
       .join('')}</div>
     <div class="snote">Prototip: ödeme alınmaz, test için eklenir.</div></div>`;
      sh.querySelector('.sb').scrollTop = keepScroll;
      sh.querySelectorAll('[data-a]').forEach(
        b =>
          (b.onclick = e => {
            e.stopPropagation();
            const a = b.dataset.a;
            tone(620, 0.08, 'triangle', 0.04);
            if (a === 'close') {
              sh.classList.remove('on');
              res();
              return;
            }
            keepScroll = a.startsWith('t:') ? 0 : sh.querySelector('.sb').scrollTop;
            if (a.startsWith('t:')) {
              tab = a.slice(2);
              draw();
              return;
            }
            if (a.startsWith('w:')) {
              const w = WARDROBE.find(x => x.id === a.slice(2)),
                R = rankOf(state.xp);
              if (!state.own.includes(w.id)) {
                if (w.r && R.i < w.r) {
                  toast(`Bu kıyafet ${RANKS[w.r][1]} rütbesinde açılır.`);
                  return;
                }
                if (state.coins < w.p) {
                  toast('Yeterli altının yok.');
                  return;
                }
                state.coins -= w.p;
                state.own.push(w.id);
                chime();
              }
              state.wear[w.slot] = w.id;
              saveProgress();
              draw();
              return;
            }
            if (a.startsWith('k:')) {
              const k = PERKS.find(x => x.id === a.slice(2));
              if (state.coins < k.p) return;
              state.coins -= k.p;
              state.perks.push(k.id);
              syncPerks();
              saveProgress();
              chime();
              toast(`${k.n} kazanıldı!`);
              draw();
              return;
            }
            if (a === 'pack') {
              state.mimik += 5;
              state.uv += 3;
              state.coins += 500;
            } else if (a === 'en') {
              state.coins -= 30;
              state.en = maxEnergy;
            } else if (a === 'noad') state.noAds = true;
            else if (a.startsWith('c:')) state.coins += +a.slice(2);
            else if (a.startsWith('i:')) {
              const [, k, p] = a.split(':');
              state.coins -= +p;
              state[k] += 3;
            }
            saveProgress();
            chime();
            draw();
          })
      );
    };
    draw();
    sh.classList.add('on');
  });
}
