// Dedektif kimlik kartı (isim ve görünüm seçimi).

function idCard() {
  return new Promise(res => {
    const el = $('idc');
    el.classList.add('on');
    el.innerHTML = `<div class="hint">Dedektif kimliğini oluştur.</div><div class="card"><h3>CİNAYET BÜRO · PERSONEL KARTI</h3><div class="crow"><div class="photo" id="ph">${person(playerLook())}</div>
   <div class="fields"><label>Ad Soyad<input id="nm" maxlength="16" placeholder="Adını yaz" autocomplete="off"></label><div>Görev<b>Dedektif</b></div><div>Birim<b>Cinayet Büro</b></div></div></div>
   <div class="avs">${AVATARS.map((a, i) => `<button class="av ${i === state.av ? 'sel' : ''}" data-i="${i}" aria-label="Görünüm ${i + 1}">${person(a)}</button>`).join('')}</div><div class="stamp" id="stp">ONAYLANDI</div></div>
   <button class="ok" id="okb" disabled>KİMLİĞİ ONAYLA</button>`;
    const nm = $('nm'),
      ok = $('okb');
    nm.value = state.name || '';
    ok.disabled = !nm.value;
    nm.oninput = () => {
      ok.disabled = !nm.value.trim();
    };
    el.querySelectorAll('.av').forEach(
      b =>
        (b.onclick = e => {
          e.stopPropagation();
          state.av = +b.dataset.i;
          el.querySelectorAll('.av').forEach(x => x.classList.toggle('sel', x === b));
          $('ph').innerHTML = person(playerLook());
          tone(700, 0.08, 'triangle', 0.04);
        })
    );
    ok.onclick = async e => {
      e.stopPropagation();
      audio();
      state.name = nm.value.trim().replace(/\s+/g, ' ').slice(0, 16);
      saveProgress();
      ok.disabled = true;
      $('stp').classList.add('on');
      tone(90, 0.25, 'square', 0.12, 0.5);
      await wait(1100);
      el.classList.remove('on');
      el.innerHTML = '';
      res();
    };
    setTimeout(() => nm.focus(), 700);
  });
}
