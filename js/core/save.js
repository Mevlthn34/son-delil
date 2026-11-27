// Kayıt ve vaka içi ara kayıt (checkpoint).

function saveCheckpoint(cid, p) {
  try {
    localStorage.setItem(
      'sd2c',
      JSON.stringify({
        cid,
        p,
        ev: state.ev,
        addTimeline: state.tl,
        notes: state.notes,
        met: state.met,
        hearts: state.hearts,
        telOpen: state.telOpen,
        bonus: state.bonus,
      })
    );
  } catch (e) {}
}
function loadCheckpoint() {
  try {
    return JSON.parse(localStorage.getItem('sd2c') || 'null');
  } catch (e) {
    return null;
  }
}
function clearCheckpoint() {
  try {
    localStorage.removeItem('sd2c');
  } catch (e) {}
}
function saveProgress() {
  try {
    localStorage.setItem(
      'sd2',
      JSON.stringify({
        name: state.name,
        av: state.av,
        stars: state.stars,
        xp: state.xp,
        coins: state.coins,
        en: state.en,
        ents: state.ents,
        lens: state.lens,
        hints: state.hints,
        mimik: state.mimik,
        uv: state.uv,
        noAds: state.noAds,
        own: state.own,
        wear: state.wear,
        perks: state.perks,
      })
    );
  } catch (e) {}
}
function loadProgress() {
  try {
    const v = JSON.parse(localStorage.getItem('sd2') || 'null');
    if (v) {
      state.name = v.name || '';
      state.av = v.av || 0;
      state.stars = v.stars || {};
      [
        'xp',
        'coins',
        'en',
        'ents',
        'lens',
        'hints',
        'mimik',
        'uv',
        'noAds',
        'own',
        'wear',
        'perks',
      ].forEach(k => {
        if (v[k] !== undefined && v[k] !== null) state[k] = v[k];
      });
    }
  } catch (e) {}
}
