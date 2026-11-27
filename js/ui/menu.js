// Ana menü.

let menuTick;
function menu() {
  return new Promise(res => {
    const m = $('menu');
    const R = rankOf(state.xp),
      E = energy();
    const pct = R.to ? Math.round(((state.xp - R.from) / (R.to - R.from)) * 100) : 100;
    const resv = [
      ['coin', state.coins, 'ALTIN'],
      ['bolt', `${E.e}/${maxEnergy}`, E.next ? formatTime(E.next) : 'ENERJİ', 'enS'],
      ['lens', state.lens, 'BÜYÜTEÇ'],
      ['hint', state.hints, 'İPUCU'],
      ['eye', state.mimik, 'MİMİK'],
      ['uv', state.uv, 'UV LAMBA'],
    ];
    m.innerHTML = `<div class="mwrap">
   <div class="wallet">${BADGE}<div class="pic">${person(playerLook())}</div><div class="who"><div class="rk">${R.name.toLocaleUpperCase('tr-TR')}</div><div class="nm">${state.name}</div>
     <div class="xpbar"><i style="width:0" data-w="${pct}"></i></div><div class="xptxt">${R.to ? `${state.xp} / ${R.to} XP · Sıradaki: ${RANKS[R.i + 1][1]}` : `${state.xp} XP · En yüksek rütbe`}</div></div><button class="edit" id="edit">Düzenle</button></div>
   <div class="res">${resv.map(([k, v, l, id]) => `<span ${id ? `id="${id}"` : ''}>${ICONS[k]}<div>${v}<small>${l}</small></div></span>`).join('')}</div>
   <div class="sect">VAKA DOSYALARI</div>
   ${CASES.map((c, i) => {
     const open = !c.soon && (i === 0 || state.stars[CASES[i - 1].id] > 0),
       st = state.stars[c.id] || 0;
     return `<button class="folder ${open ? '' : 'lock'}" style="--i:${i}" data-a="${c.id}" ${open ? '' : 'disabled'}><span class="tab">VAKA ${String(c.id).padStart(2, '0')}</span>${open ? '<span class="clip"></span>' : ''}
       <div class="fbody"><div class="ft">${c.t}</div><div class="fs">${c.s}</div>
       ${open ? `<div class="meta"><span>Şüpheli: 3</span><span>Süre: ~15 dk</span></div>` : ''}
       ${open ? (loadCheckpoint() && loadCheckpoint().cid === c.id ? `<div class="open">DEVAM ET · ${loadCheckpoint().p + 1}/${PHASE_NAMES[c.id].length} ›</div>` : st ? `<div class="fstars">${starIcons(st)}</div><div class="stamp2">ÇÖZÜLDÜ</div>` : `<div class="open">AÇ ›</div>`) : `<div class="tape"><b>${c.soon ? 'GİZLİ · YAKINDA' : 'KİLİTLİ · ÖNCEKİ VAKAYI ÇÖZ'}</b></div>`}</div></button>`;
   }).join('')}
   <div class="mbtns"><button id="shopb" class="gold">${ICONS.bag} MAĞAZA</button><button id="wardb">GARDIROP</button></div></div>`;
    m.classList.add('on');
    m.scrollTop = 0;
    setTimeout(
      () => m.querySelectorAll('.xpbar i').forEach(i => (i.style.width = i.dataset.w + '%')),
      50
    );
    clearInterval(menuTick);
    menuTick = setInterval(() => {
      const x = $('enS');
      if (!x || !m.classList.contains('on')) return;
      const E2 = energy();
      x.innerHTML = `${ICONS.bolt}<div>${E2.e}/${maxEnergy}<small>${E2.next ? formatTime(E2.next) : 'ENERJİ'}</small></div>`;
    }, 1000);
    $('edit').onclick = async e => {
      e.stopPropagation();
      m.classList.remove('on');
      await idCard();
      res(await menu());
    };
    $('shopb').onclick = async e => {
      e.stopPropagation();
      await shop();
      res(await menu());
    };
    $('wardb').onclick = async e => {
      e.stopPropagation();
      await shop('gard');
      res(await menu());
    };
    m.querySelectorAll('.folder:not(.lock)').forEach(
      b =>
        (b.onclick = async e => {
          e.stopPropagation();
          tone(520, 0.15, 'triangle', 0.05);
          const id = +b.dataset.a,
            ck = loadCheckpoint();
          let go = id;
          if (ck && ck.cid === id) {
            const r = await modal(
              ICONS.folder,
              'Yarım kalan vaka',
              `Bölüm ${ck.p + 1}/${PHASE_NAMES[ck.cid].length}'te kaldın: ${PHASE_NAMES[ck.cid][ck.p]}. Toplanan delil: ${(ck.ev || []).length}.`,
              [{ t: 'Kaldığın yerden devam et', main: 1 }, { t: 'Baştan başla' }, { t: 'Vazgeç' }]
            );
            if (r === 2) return;
            go = r === 0 ? 'r' + id : id;
          }
          if (typeof go === 'number' && state.stars[id] > 0) {
            try {
              await needEnergy();
            } catch (err) {
              if (err instanceof Quit) return;
              throw err;
            }
          }
          m.classList.remove('on');
          clearInterval(menuTick);
          res(go);
        })
    );
  });
}
