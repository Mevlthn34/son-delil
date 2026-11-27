// Suçlama: şüpheli seçimi ve adım adım kanıtlama.

function pickSuspect(list) {
  return new Promise(res => {
    const t = $('tray');
    t.innerHTML = `<h4>KATİL KİM?</h4><div class="tg sus">${list.map(k => `<button class="ev" data-a="${k}"><div class="mini2">${person(CHARACTERS[k])}</div><b>${CHARACTERS[k].n}</b><span>${CHARACTERS[k].role}</span></button>`).join('')}</div>`;
    t.classList.add('on');
    ui(t).then(a => {
      t.classList.remove('on');
      tone(520, 0.1, 'triangle', 0.05);
      res(a);
    });
  });
}
async function accuse(c) {
  let s;
  while (true) {
    s = await pickSuspect(c.suspects);
    if (s === c.killer) break;
    await me(`Katil ${CHARACTERS[s].n}!`);
    await say(s, c.deny[s], 'surprised', 'l');
    await say(
      'kerem',
      c.wrong ||
        'Elimizdeki deliller bu kişiyi göstermiyor. Termosu kim doldurdu, zehir nereden geldi? Bir daha düşün.',
      'serious',
      'r'
    );
    await loseHeart('suç');
  }
  await me(`Katil sensin, ${CHARACTERS[s].n.split(' ')[0]}.`);
  await say(s, 'Saçmalık! Bunu kanıtlayamazsınız.', 'serious', 'l');
  for (let k = 0; k < c.proof.length; k++) {
    const st = c.proof[k];
    await say('kerem', st.ask, 'neutral', 'r');
    while (true) {
      const e = await pickEvidence(
        `${k + 1} / ${c.proof.length} · ${st.title}`,
        `İpucu: "${EVIDENCE[st.ok[0]].t}" bunu kanıtlar.`
      );
      if (e === 'x') {
        await say('kerem', 'Acele etme. Delillerine bir daha bak.', 'neutral', 'r');
        continue;
      }
      if (st.ok.includes(e)) {
        flash();
        tone(300, 0.3, 'triangle', 0.06);
        await me(fillName(st.me[e] || st.me.def));
        await say(s, st.r, 'surprised', 'l');
        break;
      }
      await say(s, 'Bu hiçbir şey kanıtlamaz!', 'smile', 'l');
      await say('kerem', st.hint, 'serious', 'r');
      await loseHeart('kanıt');
    }
  }
}
