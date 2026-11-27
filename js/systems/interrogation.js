// Sorgu: ifadeler, delil gösterme, mimik okuma.

function ui(el) {
  return new Promise(r => {
    el.querySelectorAll('[data-a]').forEach(
      b =>
        (b.onclick = e => {
          e.stopPropagation();
          r(b.dataset.a);
        })
    );
  });
}
function pickEvidence(title = 'HANGİ DELİLİ GÖSTERECEKSİN?', hint) {
  return new Promise(res => {
    const t = $('tray');
    t.innerHTML = `<h4>${title}</h4>${hint ? `<button class="thint" data-h="1">${ICONS.hint} İPUCU (${state.hints})</button>` : ''}<div class="tg">${state.ev.map(evidenceCard).join('')}</div><button class="cancel" data-a="x">Vazgeç</button>`;
    t.classList.add('on');
    const hb = t.querySelector('[data-h]');
    if (hb)
      hb.onclick = async e => {
        e.stopPropagation();
        if (state.hints <= 0 && !(await needItem('hints', 'İpucu', 30))) return;
        state.hints--;
        saveProgress();
        hb.innerHTML = `${ICONS.hint} İPUCU (${state.hints})`;
        tone(1200, 0.2, 'sine', 0.04);
        toast(hint);
        const g = hint.match(/"([^"]+)"/);
        if (g)
          t.querySelectorAll('.ev').forEach(c => {
            if (c.querySelector('b').textContent === g[1]) c.style.outline = '4px solid #f2b04a';
          });
      };
    ui(t).then(a => {
      t.classList.remove('on');
      tone(520, 0.1, 'triangle', 0.05);
      res(a);
    });
  });
}
async function bigText(t, col) {
  $('dlg').classList.remove('on');
  const c = $('cen');
  c.innerHTML = `<div class="big" style="${col ? 'color:' + col : ''}">${t}</div>`;
  await wait(state.fast ? 300 : 1300);
  c.innerHTML = '';
}
async function interrogate(who, lines) {
  lines.forEach(l => delete l._m);
  if (!state.met.includes(who)) state.met.push(who);
  if ($('stage').classList.contains('interro')) $('fg').innerHTML = interrogationRoom(who);
  let i = 0,
    calm = hasPerk('ikna');
  const need = lines.filter(l => l.ev).length,
    done = new Set(),
    it = $('int');
  while (done.size < need) {
    const f = lines[i];
    let go = '';
    if (done.has(i) || f._m === 'ok') {
      const nx = lines.findIndex((l, j) => j > i && l.ev && !done.has(j)),
        pv = lines.findIndex((l, j) => j < i && l.ev && !done.has(j));
      go = nx > -1 ? 'next' : pv > -1 ? 'prev' : '';
    }
    it.innerHTML = `<div class="ifade ${done.has(i) ? 'done' : ''}"><div class="h"><span>${CHARACTERS[who].n.toLocaleUpperCase('tr-TR')} · İFADE ${i + 1} / ${lines.length}</span><span>${done.has(i) ? 'ÇELİŞKİ BULUNDU' : ''}</span></div><div class="q">"${fillName(f.s)}"</div>${f._m ? `<span class="mtag ${f._m}">${f._m === 'lie' ? 'YALAN BELİRTİSİ' : 'RAHAT · YALAN BELİRTİSİ YOK'}</span>` : ''}</div><button class="mim" data-a="mimik" ${go ? 'style="display:none"' : ''} ${done.has(i) || f._m ? 'disabled' : ''}>${ICONS.eye} MİMİK OKU (${state.mimik})</button>
     <div class="ctl"><button data-a="prev" class="${go === 'prev' ? 'go' : ''}" ${i === 0 ? 'disabled' : ''} aria-label="Önceki ifade">◀</button><button class="pr" data-a="show" ${done.has(i) ? 'disabled' : ''}>DELİL GÖSTER</button><button data-a="next" class="${go === 'next' ? 'go' : ''}" ${i === lines.length - 1 ? 'disabled' : ''} aria-label="Sonraki ifade">▶</button></div>${go ? `<div class="gohint ${go}">${go === 'next' ? 'Sıradaki ifadeye geç ›' : '‹ Önceki ifadeye dön'}</div>` : ''}`;
    it.classList.add('on');
    $('dlg').classList.remove('on');
    showPor(who, 'neutral', 'l');
    $('pl').classList.remove('dim');
    const a = await ui(it);
    if (a === 'prev') {
      i--;
      continue;
    }
    if (a === 'next') {
      i++;
      continue;
    }
    if (a === 'mimik') {
      if (state.mimik <= 0 && !(await needItem('mimik', 'Mimik okuma', 60))) continue;
      state.mimik--;
      saveProgress();
      it.classList.remove('on');
      const pl = $('pl');
      pl.classList.add('read');
      tone(300, 1.2, 'sine', 0.05, 1.4);
      await wait(state.fast ? 100 : 900);
      const lie = !!f.ev;
      pl.querySelector('svg').dataset.x = lie ? 'surprised' : 'smile';
      await wait(state.fast ? 100 : 700);
      await bigText(lie ? 'GÖZ KAÇIRDI' : 'RAHAT', lie ? '#e0483e' : '#5fbf7a');
      pl.classList.remove('read');
      pl.querySelector('svg').dataset.x = 'neutral';
      toast(
        lie
          ? 'Bu ifadeyi söylerken gözünü kaçırdı ve yutkundu. Yalan olabilir.'
          : 'Bu ifadede yalan belirtisi yok. Doğru söylüyor olabilir.'
      );
      f._m = lie ? 'lie' : 'ok';
      continue;
    }
    const ev = await pickEvidence(
      'HANGİ DELİLİ GÖSTERECEKSİN?',
      f.ev
        ? `İpucu: "${EVIDENCE[f.ev[0]].t}" bu ifadeyle çelişiyor.`
        : 'İpucu: Bu ifade doğru olabilir. Başka bir ifadeye geç.'
    );
    if (ev === 'x') continue;
    it.classList.remove('on');
    if (f.ev && f.ev.includes(ev)) {
      flash();
      sting();
      await bigText('ÇELİŞKİ!');
      await me(f.me);
      for (const l of f.r) await say(who, l, 'surprised', 'l');
      done.add(i);
      if (f.note) note(who, f.note);
      if (f.gain) for (const g of f.gain) await gain(g);
    } else {
      await say(
        'kerem',
        f.ev
          ? 'Bu delil bu ifadeyle ilgili değil. Başka bir şey göstermeliyiz.'
          : 'Bu ifade doğru olabilir. Asıl yalanı arayalım.',
        'serious',
        'r'
      );
      if (calm) {
        calm = false;
        toast('Soğukkanlılık: Bu hata can götürmedi.');
      } else await loseHeart('sorgu');
    }
  }
  it.classList.remove('on');
}
