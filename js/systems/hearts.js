// Can sistemi ve üst bilgi çubuğu.

class Quit extends Error {}
class Fail extends Error {}
function hud() {
  const h = $('hud');
  h.innerHTML = `<span>${heartIcons(Math.max(0, state.hearts))}</span><b>${state.ev.length} delil</b>`;
  h.classList.toggle('on', state.inCase);
  $('fileBtn').classList.toggle('on', state.inCase);
  $('exitBtn').classList.toggle('on', state.inCase);
}
async function loseHeart(why) {
  state.hearts--;
  hud();
  tone(130, 0.4, 'square', 0.07, 0.6);
  const h = $('hud');
  h.classList.remove('hit');
  void h.offsetWidth;
  h.classList.add('hit');
  if (state.hearts > 0) return;
  $('int').classList.remove('on');
  $('tray').classList.remove('on');
  const c = state.coins >= 50;
  const r = await modal(
    ICONS.heartbreak,
    'Canların bitti',
    'Devam edersen 3 canla kaldığın yerden sürdürürsün. Yoksa bu aşamayı baştan alırsın.',
    [
      { t: 'Reklam izle ve devam et', main: 1 },
      ...(c ? [{ t: `50 altınla devam et (sende ${state.coins})` }] : []),
      { t: 'Aşamayı baştan al' },
    ]
  );
  if (r === 0) {
    await fakeAd();
    state.hearts = maxHearts();
    hud();
    return;
  }
  if (c && r === 1) {
    state.coins -= 50;
    saveProgress();
    state.hearts = maxHearts();
    hud();
    return;
  }
  await say(
    'nevzat',
    'Bu şekilde ilerleyemeyiz. Elimizdekileri baştan gözden geçirelim, {ad}.',
    'serious'
  );
  throw new Fail(why);
}
