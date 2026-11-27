// Oyunun başlangıcı.

const CASE_RUNNERS = { 1: r => case1(r), 2: r => case2(r), 3: r => case3(r) };
async function playCase(id) {
  let cid = typeof id === 'string' ? +id.slice(1) : id,
    resume = typeof id === 'string';
  while (CASE_RUNNERS[cid]) {
    const r = await CASE_RUNNERS[cid](resume);
    if (r !== 'next' || !CASE_RUNNERS[cid + 1]) break;
    if (state.stars[cid + 1] > 0) {
      try {
        await needEnergy();
      } catch (e) {
        if (e instanceof Quit) break;
        throw e;
      }
    }
    cid++;
    resume = false;
  }
}

async function boot() {
  loadProgress();
  syncPerks();
  setBg('black');
  await fade(0);
  const c = $('cen');
  c.innerHTML =
    '<div class="cline on" style="font-family:Oswald;letter-spacing:.3em;font-size:4.2cqw;color:#aab3c6">DOKUN VE BAŞLA</div>';
  await tap();
  c.innerHTML = '';
  audio();
  const back = !!state.name;
  let quick = false;
  try {
    quick = sessionStorage.getItem('sd2menu') === '1';
    sessionStorage.removeItem('sd2menu');
  } catch (e) {}
  if (quick && back) {
    c.innerHTML = '';
    await fade(1);
    setBg('office', { dim: 1 });
    await fade(0);
    while (true) {
      const id = await menu();
      await playCase(id);
      setBg('office', { dim: 1 });
      ramp(rainG, 0);
      ramp(droneG, 0);
    }
  }
  if (!back) await center(['İstanbul. Gece 01:30.', "Galata'da bir ara sokak."], 900);
  await scene('city', { rain: 1, drone: 1 });
  siren(5);
  $('siren').classList.add('on');
  if (!back)
    await center(['Her cinayet bir iz bırakır.', 'Gerisi, o izi bulacak kişiye kalmış.'], 1100);
  $('cen').innerHTML =
    `<div class="tcard"><div class="t1"><span>SON</span><span>DELİL</span></div><div class="t2">Katili Bul</div><div class="t3">Devam etmek için dokun</div></div>`;
  sting();
  await wait(1500);
  await tap();
  $('cen').innerHTML = '';
  $('siren').classList.remove('on');
  await fade(1);
  setBg('office', { dim: 1 });
  await fade(0);
  if (!state.name) await idCard();
  while (true) {
    const id = await menu();
    await playCase(id);
    setBg('office', { dim: 1 });
    ramp(rainG, 0);
    ramp(droneG, 0);
  }
}
$('skip').onclick = e => {
  e.stopPropagation();
  state.fast = !state.fast;
};
$('exitBtn').onclick = async e => {
  e.stopPropagation();
  const ck = loadCheckpoint();
  const r = await modal(
    ICONS.folder,
    'Vakaya ara ver',
    ck
      ? `İlerlemen kaydedildi: Bölüm ${ck.p + 1}/${PHASE_NAMES[ck.cid].length} (${PHASE_NAMES[ck.cid][ck.p]}). Ana sayfadan kaldığın yerden devam edebilirsin.`
      : 'Henüz ilk bölümdesin. Çıkarsan vaka baştan başlar.',
    [{ t: 'Oyuna dön', main: 1 }, { t: 'Ana sayfaya çık' }]
  );
  if (r === 1) {
    try {
      sessionStorage.setItem('sd2menu', '1');
    } catch (err) {}
    location.reload();
  }
};
if (/fast/.test(location.hash)) {
  state.fast = true;
  $('skip').style.display = 'block';
}
boot();
