// Vaka bölümlerini sırayla oynatır, hata durumunda bölümü tekrarlar.

async function runPhases(cid, phases, p) {
  if (p > 0) {
    await fade(1);
    setBg('black');
    await fade(0);
    await center(
      [
        'Kaldığın yerden devam ediyorsun.',
        `Bölüm ${p + 1}/${phases.length}: ${PHASE_NAMES[cid][p]}`,
      ],
      800
    );
  }
  while (p < phases.length) {
    try {
      await phases[p]();
      p++;
      if (p < phases.length) {
        saveCheckpoint(cid, p);
        toast('İlerleme kaydedildi');
      }
    } catch (e) {
      if (e instanceof Quit) {
        state.inCase = false;
        hud();
        $('int').classList.remove('on');
        $('tray').classList.remove('on');
        $('inv').classList.remove('on');
        $('ibar').classList.remove('on');
        hidePor();
        $('dlg').classList.remove('on');
        return;
      }
      if (!(e instanceof Fail)) throw e;
      state.hearts = maxHearts();
      hud();
      $('int').classList.remove('on');
      $('tray').classList.remove('on');
      await fade(1);
      hidePor();
      $('dlg').classList.remove('on');
      setBg('black');
      await fade(0);
      await center(
        ['Vaka çıkmaza girdi.', 'Bu aşamayı baştan deniyorsun. Canların yenilendi.'],
        900
      );
    }
  }
  return await caseEnd(cid);
}

// Vakayı sıfırlar; kayıttan devam ediliyorsa kaldığı bölümü döndürür.
function beginCase(cid, resume) {
  Object.assign(state, {
    cid,
    ev: [],
    tl: [],
    notes: {},
    met: [],
    hearts: maxHearts(),
    inCase: true,
    bonus: false,
  });
  const ck = resume ? loadCheckpoint() : null;
  if (!ck || ck.cid !== cid) {
    clearCheckpoint();
    hud();
    return 0;
  }
  Object.assign(state, {
    ev: ck.ev || [],
    tl: ck.tl || [],
    notes: ck.notes || {},
    met: ck.met || [],
    hearts: Math.min(maxHearts(), ck.hearts || maxHearts()),
    bonus: !!ck.bonus,
  });
  hud();
  return ck.p;
}
