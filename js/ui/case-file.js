// Vaka dosyası, şifre ekranı ve yeni delil kartı.

function addTimeline(k) {
  if (!state.tl.includes(k)) state.tl.push(k);
}
function note(who, t) {
  (state.notes[who] = state.notes[who] || []).push(t);
  if (!state.met.includes(who)) state.met.push(who);
}
function toast(t) {
  const p = $('ptoast');
  p.textContent = t;
  p.classList.add('on');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => p.classList.remove('on'), 1600);
}
function openFile(tab = 'kurban') {
  const f = $('file');
  const key = k => (/^\d/.test(TIMELINE[k][0]) ? '1' + TIMELINE[k][0] : '0'),
    sortT = a => a.slice().sort((x, y) => key(x).localeCompare(key(y)));
  const body = {
    kurban:
      state.cid === 2
        ? `<div class="vic"><div class="ph">${person({ skin: '#e2b896', hair: '#d8d4cc', style: 'short', coat: '#4a3a2e', shirt: '#e8e4da', age: 1, glasses: 1, must: '#cfcac2' })}</div><dl><dt>AD SOYAD</dt><dd>Turgut Ersoy</dd><dt>YAŞ</dt><dd>67</dd><dt>MESLEK</dt><dd>Emekli satranç ustası, kulüp başkanı</dd><dt>ÖLÜM SEBEBİ</dt><dd>${state.ev.includes('otopsi') ? 'Başa darbe (bronz bir cisim)' : 'Başa darbe, otopsi bekleniyor'}</dd></dl></div>
     <div class="sus2"><div><b>Bilinenler</b><ul>${[
       "Moda Satranç Kulübü'nün başkanı.",
       "Kulübü babası Rıza Ersoy 1968'de kurmuş.",
       'Tek akrabası: yeğeni Ozan Ersoy.',
       state.ev.includes('dokum')
         ? "Kulüp hesabındaki 240.000 TL'lik açığı genel kurulda açıklayacaktı."
         : '',
     ]
       .filter(Boolean)
       .map(x => `<li>${x}</li>`)
       .join('')}</ul></div></div>`
        : `<div class="vic"><div class="ph">${person({ skin: '#efc7a8', hair: '#2a1d16', style: 'long', coat: '#3a4458', shirt: '#e8e4da' })}</div><dl><dt>AD SOYAD</dt><dd>Leyla Demir</dd><dt>YAŞ · DOĞUM</dt><dd>34 · 14 Mart 1992</dd><dt>MESLEK</dt><dd>Araştırmacı gazeteci</dd><dt>ÖLÜM SEBEBİ</dt><dd>${state.ev.includes('lab') ? 'Zehirlenme (yüksük otu)' : 'Belirsiz, laboratuvar bekleniyor'}</dd></dl></div>
     <div class="sus2"><div><b>Bilinenler</b><ul>${[
       "Galata'da yalnız yaşıyordu.",
       'Eski nişanlısı: Can Erdem.',
       state.met.includes('selma') ? 'Editörü: Selma Arıkan.' : '',
       state.tl.includes('selma') ? 'Kahve Durağı hakkında bir dosya hazırlıyordu.' : '',
     ]
       .filter(Boolean)
       .map(x => `<li>${x}</li>`)
       .join('')}</ul></div></div>`,
    delil: state.ev.length
      ? `<div class="fg">${state.ev.map(k => evidenceCard(k).replace('<button', '<div').replace('</button>', '</div>')).join('')}</div>`
      : '<div class="empty">Henüz delil yok.</div>',
    supheli: state.met.length
      ? state.met
          .map(
            w =>
              `<div class="sus2"><div class="m">${person(CHARACTERS[w])}</div><div><b>${CHARACTERS[w].n}</b><small>${CHARACTERS[w].role}</small><ul>${(state.notes[w] || ['Henüz sorgulanmadı.']).map(x => `<li>${x}</li>`).join('')}</ul></div></div>`
          )
          .join('')
      : '<div class="empty">Henüz şüpheli yok.</div>',
    zaman: state.tl.length
      ? `<div class="tl">${sortT(state.tl)
          .map(k => `<div><b>${TIMELINE[k][0]}</b>${TIMELINE[k][1]}</div>`)
          .join('')}</div>`
      : '<div class="empty">Henüz bilgi yok.</div>',
  };
  f.innerHTML = `<div class="sheet"><div class="fh"><b><span class="cno">CİNAYET BÜRO · VAKA 0${state.cid || 1}</span>VAKA DOSYASI</b><button data-a="close">Kapat</button></div><div class="tabs">${[
    ['kurban', 'Kurban'],
    ['delil', 'Deliller'],
    ['supheli', 'Şüpheliler'],
    ['zaman', 'Zaman'],
  ]
    .map(([k, t]) => `<button data-a="${k}" class="${k === tab ? 'sel' : ''}">${t}</button>`)
    .join('')}</div><div class="fb">${body[tab]}</div></div>`;
  f.classList.add('on');
  f.querySelectorAll('[data-a]').forEach(
    b =>
      (b.onclick = e => {
        e.stopPropagation();
        tone(600, 0.06, 'triangle', 0.03);
        if (b.dataset.a === 'close') f.classList.remove('on');
        else openFile(b.dataset.a);
      })
  );
}
$('fileBtn').onclick = e => {
  e.stopPropagation();
  $('fileBtn').classList.remove('ping');
  openFile();
};
function keypad(code, o = {}) {
  return new Promise(res => {
    const p = $('pad');
    let v = '',
      tries = 0;
    const draw = () => {
      p.querySelector('.dots').innerHTML = [0, 1, 2, 3]
        .map(i => `<i class="${i < v.length ? 'f' : ''}"></i>`)
        .join('');
    };
    p.innerHTML = `<div class="phone"><div class="lk">${ICONS.lock} ${o.title || 'Şifreyi gir'}</div><div class="dots"></div><div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-k="${n}">${n}</button>`).join('')}<button class="sp" data-k="file">Dosya</button><button data-k="0">0</button><button class="sp" data-k="del">Sil</button></div></div><div class="padh" id="padh">${o.help || 'İnsanlar telefon şifresi olarak çoğu zaman doğum yılını kullanır.'}</div>`;
    p.classList.add('on');
    draw();
    p.querySelectorAll('[data-k]').forEach(
      b =>
        (b.onclick = async e => {
          e.stopPropagation();
          const k = b.dataset.k;
          if (k === 'file') {
            openFile('kurban');
            return;
          }
          if (k === 'del') {
            v = v.slice(0, -1);
            draw();
            return;
          }
          if (v.length >= 4) return;
          v += k;
          tone(900 + +k * 40, 0.05, 'square', 0.02);
          draw();
          if (v.length === 4) {
            await wait(250);
            if (v === code) {
              tone(880, 0.3);
              setTimeout(() => tone(1320, 0.4), 100);
              p.classList.remove('on');
              res();
            } else {
              tries++;
              const d = p.querySelector('.dots');
              d.classList.add('err');
              tone(160, 0.25, 'square', 0.05);
              await wait(400);
              d.classList.remove('err');
              v = '';
              draw();
              $('padh').textContent =
                tries >= 2
                  ? o.hint || 'İpucu: Vaka dosyasını aç, kurbanın doğum yılına bak.'
                  : o.wrong || 'Yanlış şifre. Kurban hakkında ne biliyoruz?';
            }
          }
        })
    );
  });
}
const evidenceCard = k =>
  `<button class="ev" data-a="${k}">${icon(EVIDENCE[k].i)}<b>${EVIDENCE[k].t}</b><span>${EVIDENCE[k].d}</span></button>`;
async function gain(k, silent) {
  if (state.ev.includes(k)) return;
  state.ev.push(k);
  if (silent) return;
  chime();
  const cl = $('clue');
  const no = String(state.ev.length).padStart(2, '0');
  cl.innerHTML = `<div class="ph2"><div class="ci">${icon(EVIDENCE[k].i)}</div><svg class="tent" viewBox="0 0 40 34"><path d="M4 32 L14 4 L26 4 L36 32Z" fill="#f2c600"/><path d="M4 32 L14 4 L18 4 L10 32Z" fill="#d4a800"/><text x="21" y="25" font-family="Oswald" font-weight="700" font-size="13" text-anchor="middle" fill="#111">${no}</text></svg><div class="rul"></div><span class="stampd">KANIT</span></div><div class="cb"><span class="tag">YENİ DELİL · NO. ${no}</span><h4>${EVIDENCE[k].t}</h4><p>${EVIDENCE[k].d}</p></div>`;
  cl.classList.add('on');
  await new Promise(r => {
    cl.onclick = ev => {
      ev.stopPropagation();
      r();
    };
  });
  cl.classList.remove('on');
}
