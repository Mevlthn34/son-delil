// Kamera kayıtları bulmacası: saatleri silinmiş kareleri doğru sıraya dizmek.

function cameraPuzzle({ frames, shuffled }) {
  return new Promise(resolve => {
    const box = $('seq');
    let picked = [];
    let mistakes = 0;
    let highlight = null;

    const draw = (solved = false) => {
      box.innerHTML = `
        <div class="sq-head">
          <h4>KAMERA KAYITLARI</h4>
          <button class="thint sq-hint" data-hint="1">${ICONS.hint} ${state.hints}</button>
        </div>
        <p class="sq-info">${
          solved
            ? 'Kayıt sıralandı. Saat 00:00 ile 00:06 arasına dikkat et.'
            : "Saatler silinmiş. Kareleri vapurun yoluna bakarak sırala: Karaköy'den kalkıştan Kadıköy'e varışa."
        }</p>
        <div class="sq-grid">${(solved ? frames.map((_, i) => i) : shuffled)
          .map(i => {
            const f = frames[i];
            const n = picked.indexOf(i);
            const cls = [n > -1 && 'on', highlight === i && 'hl', solved && f.flag && 'flag']
              .filter(Boolean)
              .join(' ');
            return `<button class="sq-frame ${cls}" data-i="${i}">
              ${f.svg}
              <span class="sq-label">KAM 2 · ARKA GÜVERTE</span>
              <span class="sq-time">${solved ? f.time : '--:--'}</span>
              ${n > -1 ? `<span class="sq-no">${n + 1}</span>` : ''}
              ${solved && f.flag ? `<span class="sq-flag">${f.flag}</span>` : ''}
            </button>`;
          })
          .join('')}</div>
        ${solved ? '<button class="ok sq-done" data-done="1">KAYDI DELİLLERE EKLE</button>' : ''}`;
      box.classList.add('on');
      bind(solved);
    };

    const bind = solved => {
      box.querySelector('[data-hint]').onclick = async e => {
        e.stopPropagation();
        if (solved) return;
        if (state.hints <= 0 && !(await needItem('hints', 'İpucu', 30))) return;
        state.hints--;
        saveProgress();
        highlight = picked.length;
        tone(1200, 0.2, 'sine', 0.04);
        toast('Parlayan kare sıradaki kare.');
        draw();
      };
      const done = box.querySelector('[data-done]');
      if (done) {
        done.onclick = e => {
          e.stopPropagation();
          box.classList.remove('on');
          resolve();
        };
      }
      if (solved) return;
      box.querySelectorAll('.sq-frame').forEach(btn => {
        btn.onclick = e => {
          e.stopPropagation();
          const i = +btn.dataset.i;
          if (picked.includes(i)) return;
          if (i !== picked.length) {
            mistakes++;
            btn.classList.add('bad');
            tone(160, 0.3, 'sawtooth', 0.04);
            toast(
              mistakes >= 2
                ? 'Önce Galata Kulesi uzaklaşır, sonra Kız Kulesi açıklarından geçilir, en son Haydarpaşa görünür.'
                : 'Sıra yanlış. Baştan dene.'
            );
            picked = [];
            highlight = null;
            setTimeout(() => draw(), 450);
            return;
          }
          picked.push(i);
          highlight = null;
          tone(700 + picked.length * 80, 0.08, 'triangle', 0.04);
          if (picked.length === frames.length) {
            chime();
            draw(true);
          } else {
            draw();
          }
        };
      });
    };

    draw();
  });
}
