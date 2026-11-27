// Hikâye akışı: sahne geçişleri, diyaloglar, bölüm başlıkları.

let tapR = null;
stage.addEventListener('click', e => {
  if (e.target.closest('button,input,#idc .card,#file,#pad,#modal,#shop,#menu,#seq')) return;
  audio();
  if (tapR) {
    const r = tapR;
    tapR = null;
    r();
  }
});
const tap = () => new Promise(r => (tapR = r));
async function fade(out) {
  $('fade').style.opacity = out ? 1 : 0;
  await wait(state.fast ? 150 : 700);
}
function setBg(k, opts = {}) {
  $('bg').innerHTML = SCENES[k]();
  $('stage').classList.toggle('interro', k === 'interro');
  $('fg').innerHTML = k === 'interro' ? interrogationRoom() : '';
  rainOn = !!opts.rain;
  $('siren').classList.toggle('on', !!opts.siren);
  $('bg').style.filter = opts.dim ? 'brightness(.6)' : '';
  if (ac) {
    ramp(rainG, opts.rain ? 0.09 : 0, 1.2);
    ramp(droneG, opts.drone ? 0.05 : 0, 2);
  }
}
async function scene(k, opts) {
  await fade(1);
  hidePor();
  $('dlg').classList.remove('on');
  setBg(k, opts);
  await wait(200);
  await fade(0);
}
async function typeInto(el, text, speed = 24) {
  el.textContent = '';
  let skip = false;
  const r = tapR;
  tapR = () => {
    skip = true;
  };
  for (let i = 0; i < text.length; i++) {
    if (skip) {
      el.textContent = text;
      break;
    }
    el.textContent += text[i];
    if (i % 2 === 0 && text[i] !== ' ') tick();
    await wait(state.fast ? 2 : speed);
  }
  tapR = null;
}
const POS = {};
function showPor(id, x = 'neutral', side) {
  let s =
    side || (id === 'nevzat' || id === 'selin' || (id === 'kerem' && POS.l === 'can') ? 'r' : 'l');
  if ($('stage').classList.contains('interro'))
    s = ['kerem', 'nevzat', 'selin'].includes(id) ? 'r' : 'l';
  const el = $(s === 'l' ? 'pl' : 'pr');
  if (POS[s] !== id) {
    el.classList.remove('in');
    el.innerHTML = person(CHARACTERS[id], x);
    POS[s] = id;
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('in')));
  } else el.querySelector('svg').dataset.x = x;
  ['pl', 'pr'].forEach(p => $(p).classList.toggle('dim', p !== el.id));
  return el;
}
function hidePor() {
  ['pl', 'pr'].forEach(p => {
    $(p).classList.remove('in', 'dim');
  });
  POS.l = POS.r = null;
}
async function say(id, text, x = 'neutral', side) {
  $('dlg').classList.remove('me');
  const el = showPor(id, x, side);
  $('who').textContent = CHARACTERS[id].n;
  const t = $('txt');
  t.className = '';
  $('dlg').classList.add('on');
  $('more').classList.remove('on');
  el.classList.add('talk');
  await typeInto(t, fillName(text));
  el.classList.remove('talk');
  $('more').classList.add('on');
  await tap();
}
async function me(text) {
  ['pl', 'pr'].forEach(p => $(p).classList.add('dim'));
  $('meav').innerHTML = person(playerLook());
  $('dlg').classList.add('me');
  $('who').textContent = state.name;
  const t = $('txt');
  t.className = '';
  $('dlg').classList.add('on');
  $('more').classList.remove('on');
  await typeInto(t, fillName(text));
  $('more').classList.add('on');
  await tap();
}
async function narr(text) {
  $('dlg').classList.remove('me');
  ['pl', 'pr'].forEach(p => $(p).classList.add('dim'));
  $('who').textContent = '';
  const t = $('txt');
  t.className = 'narr';
  $('dlg').classList.add('on');
  $('more').classList.remove('on');
  await typeInto(t, fillName(text), 30);
  $('more').classList.add('on');
  await tap();
}
async function center(lines, hold = 1400) {
  $('dlg').classList.remove('on');
  const c = $('cen');
  c.innerHTML = '';
  for (const l of lines) {
    const d = document.createElement('div');
    d.className = 'cline';
    c.appendChild(d);
    await wait(30);
    d.classList.add('on');
    await typeInto(d, fillName(l), 38);
    await wait(state.fast ? 100 : hold);
  }
  await wait(200);
  c.querySelectorAll('.cline').forEach(d => d.classList.remove('on'));
  await wait(600);
  c.innerHTML = '';
}
async function chapter(top, big) {
  $('dlg').classList.remove('on');
  const c = $('cen');
  c.innerHTML = `<div class="tcard chap"><div class="t0">${top}</div><div class="t1">${big}</div></div>`;
  await wait(state.fast ? 400 : 2600);
  c.firstChild.style.transition = 'opacity .6s';
  c.firstChild.style.opacity = 0;
  await wait(600);
  c.innerHTML = '';
}
async function flash() {
  const f = $('flash');
  f.style.transition = 'none';
  f.style.opacity = 0.9;
  await wait(60);
  f.style.transition = 'opacity .6s';
  f.style.opacity = 0;
}
