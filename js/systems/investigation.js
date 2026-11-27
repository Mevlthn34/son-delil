// Olay yeri inceleme: gizli noktalar, büyüteç, UV lamba.

async function investigate(spots, label, decoys = [], bonus = null) {
  return new Promise(res => {
    const inv = $('inv'),
      bar = $('ibar');
    let found = 0,
      timer;
    inv.classList.add('on');
    bar.classList.add('on');
    const upd = () => (bar.textContent = `${label}  ${found} / ${spots.length}`);
    upd();
    $('dlg').classList.remove('on');
    hidePor();
    inv.innerHTML =
      spots
        .map(
          (c, i) =>
            `<button class="hs" data-i="${i}" style="left:${c.x}%;top:${c.y}%" aria-label="İncele"></button>`
        )
        .join('') +
      decoys
        .map(
          (c, i) =>
            `<button class="hs dec" data-d="${i}" style="left:${c.x}%;top:${c.y}%" aria-label="İncele"></button>`
        )
        .join('') +
      (bonus
        ? `<button class="hs bonus" id="bonus" style="left:${bonus.x}%;top:${bonus.y}%;pointer-events:none" aria-label="Gizli delil"></button>`
        : '') +
      `<div class="tools"><button class="lens" id="lens">${ICONS.lens} BÜYÜTEÇ (${state.lens})</button>${bonus ? `<button class="lens uvb" id="uvb">${ICONS.uv} UV LAMBA (${state.uv})</button>` : ''}</div>`;
    if (hasPerk('goz')) {
      inv.classList.add('peek');
      setTimeout(() => inv.classList.remove('peek'), 2000);
    }
    const help = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const h = inv.querySelector('.hs:not(.found):not(.dec):not(.bonus)');
        if (h) h.classList.add('help');
      }, 30000);
    };
    help();
    let lp = null;
    $('lens').onclick = async e => {
      e.stopPropagation();
      if (lp) return;
      if (!inv.querySelector('.hs:not(.found):not(.dec):not(.bonus):not(.help)'))
        return toast('Burada büyüteçle bulunacak bir şey kalmadı.');
      if (state.lens <= 0 && !(await needItem('lens', 'Büyüteç', 40))) return;
      state.lens--;
      saveProgress();
      $('lens').innerHTML = `${ICONS.lens} BÜYÜTEÇ (${state.lens})`;
      tone(900, 0.25, 'sine', 0.04, 1.4);
      const r0 = stage.getBoundingClientRect(),
        W = r0.width,
        H = r0.height,
        Z = 2.2,
        RR = W * 0.2,
        dur = state.fast ? 1500 : 10000;
      lp = document.createElement('div');
      lp.className = 'loupe';
      lp.style.setProperty('--lt', dur + 'ms');
      lp.innerHTML = `<div class="lz" style="width:${W}px;height:${H}px">${$('bg').innerHTML}</div><svg class="lring" viewBox="0 0 100 100"><circle class="rim" cx="50" cy="50" r="47.5"/><circle class="gold" cx="50" cy="50" r="45"/><circle class="tm" cx="50" cy="50" r="48.6" pathLength="100"/><path d="M22 30 A32 32 0 0 1 40 16" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
      inv.prepend(lp);
      let cx = W / 2,
        cy = H * 0.42;
      const place = () => {
        lp.style.left = cx + 'px';
        lp.style.top = cy + 'px';
        lp.firstChild.style.transform = `translate(${RR - cx * Z}px,${RR - cy * Z}px) scale(${Z})`;
        inv.querySelectorAll('.hs:not(.found):not(.dec):not(.bonus):not(.help)').forEach(h => {
          const x = (parseFloat(h.style.left) / 100) * W,
            y = (parseFloat(h.style.top) / 100) * H;
          if (Math.hypot(x - cx, y - cy) < RR * 0.85) {
            h.classList.add('help');
            tone(1400, 0.18, 'sine', 0.05);
            toast('Burada bir şey var! Dokun.');
          }
        });
      };
      place();
      toast('Büyüteci parmağınla sahnede gezdir.');
      const mv = ev => {
        const r = stage.getBoundingClientRect();
        cx = Math.min(W, Math.max(0, ev.clientX - r.left));
        cy = Math.max(RR * 0.4, ev.clientY - r.top - RR * 1.05);
        place();
      };
      inv.addEventListener('pointermove', mv);
      inv.addEventListener('pointerdown', mv);
      setTimeout(() => {
        inv.removeEventListener('pointermove', mv);
        inv.removeEventListener('pointerdown', mv);
        if (!lp) return;
        lp.classList.add('out');
        const l = lp;
        setTimeout(() => {
          l.remove();
          lp = null;
        }, 350);
      }, dur);
    };
    if (bonus) {
      const bb = $('bonus');
      $('uvb').onclick = async e => {
        e.stopPropagation();
        if (bb.classList.contains('found')) return;
        if (state.uv <= 0 && !(await needItem('uv', 'UV lamba', 50))) return;
        state.uv--;
        saveProgress();
        $('uvb').innerHTML = `${ICONS.uv} UV LAMBA (${state.uv})`;
        $('bg').classList.add('uv');
        tone(180, 1.2, 'sawtooth', 0.02, 1.6);
        bb.classList.add('lit');
        bb.style.pointerEvents = 'auto';
        toast('UV ışığında bir şey parlıyor...');
        setTimeout(() => $('bg').classList.remove('uv'), 4000);
      };
      bb.onclick = async e => {
        e.stopPropagation();
        if (bb.classList.contains('found')) return;
        bb.classList.add('found');
        bb.classList.remove('lit');
        $('bg').classList.remove('uv');
        state.bonus = true;
        await gain(bonus.k);
        hud();
      };
    }
    inv.querySelectorAll('.hs.dec').forEach(
      b =>
        (b.onclick = e => {
          e.stopPropagation();
          tone(240, 0.12, 'triangle', 0.04);
          toast(decoys[+b.dataset.d].t);
        })
    );
    inv.querySelectorAll('.hs:not(.dec):not(.bonus)').forEach(
      b =>
        (b.onclick = async e => {
          e.stopPropagation();
          if (b.classList.contains('found')) return;
          b.classList.add('found');
          b.classList.remove('help');
          found++;
          upd();
          const k = spots[+b.dataset.i].k;
          await gain(k);
          if (k === 'fis') addTimeline('fis');
          if (k === 'kasa') addTimeline('kasa');
          hud();
          if (found === spots.length) {
            clearTimeout(timer);
            $('bg').classList.remove('uv');
            inv.classList.remove('on');
            bar.classList.remove('on');
            res();
          } else help();
        })
    );
  });
}
