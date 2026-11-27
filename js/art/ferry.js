// Vaka 3 çizimleri: vapurun arka güvertesi ve kamera kayıt kareleri.

SCENES.vapur = () => {
  const r = seededRandom(31);
  const planks = [...Array(15)]
    .map((_, i) => {
      const x = -260 + i * 62;
      return `<path d="M${180 + (x - 180) * 0.18} 386 L${x} 640" stroke="#4a3220" stroke-width="1.4"/>`;
    })
    .join('');
  const seams = [392, 404, 420, 442, 472, 512, 566, 636]
    .map(y => `<path d="M0 ${y} H360" stroke="#5a3e28" stroke-width=".8" opacity=".5"/>`)
    .join('');
  const posts = [8, 56, 104, 152, 200, 248, 296, 344]
    .map(x => `<rect x="${x}" y="326" width="5" height="60" fill="#dfe3e8"/>`)
    .join('');
  const shimmer = [...Array(16)]
    .map(
      () =>
        `<rect x="${r() * 340}" y="${276 + r() * 46}" width="${6 + r() * 16}" height="1.2" fill="#ffd6a8" opacity="0"><animate attributeName="opacity" values="0;${(0.3 + r() * 0.4).toFixed(2)};0" dur="${(1.5 + r() * 2).toFixed(1)}s" begin="${(r() * 2).toFixed(1)}s" repeatCount="indefinite"/></rect>`
    )
    .join('');
  return `<svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id="vpS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2244"/><stop offset=".55" stop-color="#7a5a7a"/><stop offset="1" stop-color="#f0a878"/></linearGradient>
<linearGradient id="vpW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a6a8a"/><stop offset="1" stop-color="#2a3450"/></linearGradient>
<linearGradient id="vpD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5a3c"/><stop offset="1" stop-color="#3e2a1a"/></linearGradient>
<radialGradient id="vpSun" cx=".78" cy=".41" r=".35"><stop offset="0" stop-color="#ffd6a0" stop-opacity=".55"/><stop offset="1" stop-color="#ffd6a0" stop-opacity="0"/></radialGradient>
<radialGradient id="vpV" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>
</defs>
<rect width="360" height="280" fill="url(#vpS)"/>
<rect width="360" height="640" fill="url(#vpSun)"/>
<path d="M0 262 Q60 250 120 256 Q200 244 260 252 Q320 246 360 254 L360 272 L0 272Z" fill="#4a3a52" opacity=".7"/>
<g fill="#2e2438">
<rect x="40" y="226" width="110" height="44"/>
<rect x="48" y="200" width="16" height="30"/><path d="M46 200 L56 182 L66 200Z"/>
<rect x="126" y="200" width="16" height="30"/><path d="M124 200 L134 182 L144 200Z"/>
<rect x="76" y="216" width="38" height="12"/>
</g>
<g fill="#ffd68a" opacity=".55">${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${52 + i * 13}" y="240" width="3" height="5"/>`).join('')}</g>
<g fill="#2a2234">
<rect x="190" y="238" width="22" height="34"/><rect x="216" y="230" width="18" height="42"/><rect x="238" y="242" width="30" height="30"/><rect x="272" y="234" width="20" height="38"/><rect x="296" y="244" width="40" height="28"/>
</g>
<rect y="270" width="360" height="60" fill="url(#vpW)"/>${shimmer}
<g stroke="#2a2234" stroke-width="1.2" fill="none">
<path d="M96 120 q5 -4 10 0 q5 -4 10 0"><animateTransform attributeName="transform" type="translate" values="0 0;30 -6;0 0" dur="14s" repeatCount="indefinite"/></path>
<path d="M220 96 q4 -3 8 0 q4 -3 8 0"><animateTransform attributeName="transform" type="translate" values="0 0;-24 4;0 0" dur="11s" repeatCount="indefinite"/></path>
</g>
<rect x="0" y="0" width="360" height="62" fill="#3a2a1e"/>
${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${i * 64}" y="0" width="6" height="62" fill="#2a1e14"/>`).join('')}
<rect x="0" y="58" width="360" height="10" fill="#e9ecef"/>
${[90, 270].map(x => `<circle cx="${x}" cy="72" r="7" fill="#fff3d0"/><circle cx="${x}" cy="72" r="16" fill="#ffd68a" opacity=".2"/>`).join('')}
<rect x="10" y="68" width="8" height="318" fill="#e9ecef"/><rect x="342" y="68" width="8" height="318" fill="#e9ecef"/>
<g>
<path d="M342 128 L318 128" stroke="#9aa2aa" stroke-width="4"/>
<path d="M276 120 L318 114 L322 134 L282 140Z" fill="#e9ecef"/>
<path d="M276 120 L282 140 L272 142 L268 124Z" fill="#c9ced4"/>
<ellipse cx="271" cy="132" rx="4" ry="6" fill="#1a1d22"/>
<path d="M268 126 q4 3 2 7" stroke="#c8bba8" stroke-width="1.6" fill="none" opacity=".8"/>
<circle cx="314" cy="122" r="1.6" fill="#e0483e" class="blink"/>
</g>
<rect y="384" width="360" height="256" fill="url(#vpD)"/>${planks}${seams}
<rect y="380" width="360" height="8" fill="#2a1e14"/>
${posts}
<rect x="0" y="326" width="360" height="7" rx="3" fill="#f2f4f6"/>
<rect x="0" y="352" width="360" height="5" rx="2" fill="#dfe3e8"/>
<path d="M136 328 L150 327 L156 331 L166 329 L160 333 L146 333Z" fill="#7a6a5a"/>
<path d="M190 331 Q184 346 194 356 Q200 366 192 380 L204 380 Q212 366 206 354 Q200 342 204 331Z" fill="#b8302a"/>
<path d="M200 329 Q212 327 218 333 Q212 337 202 335Z" fill="#9a241f"/>
<g transform="translate(290 352)">
<circle r="22" fill="none" stroke="#e8642a" stroke-width="10"/>
<g stroke="#f2f4f6" stroke-width="10.4" fill="none" stroke-dasharray="8 26.5"><circle r="22"/></g>
<path d="M-30 -24 L0 -26 L30 -24" stroke="#c9ced4" stroke-width="1.4" fill="none"/>
</g>
<g transform="translate(56 326)">
<g><animateTransform attributeName="transform" type="rotate" values="0;-8;0;0" dur="3s" repeatCount="indefinite"/>
<path d="M-10 -2 Q-12 -14 0 -16 Q12 -16 14 -6 L20 -4 L12 -2Z" fill="#f2f4f6"/><circle cx="4" cy="-14" r="1.2" fill="#111"/><path d="M14 -10 L22 -9 L14 -8Z" fill="#e8b03a"/>
<path d="M-12 -4 Q-20 -6 -22 -12 Q-14 -8 -6 -8Z" fill="#9aa2aa"/></g>
<path d="M-2 -2 L-2 2 M4 -2 L4 2" stroke="#e8b03a" stroke-width="1.2"/>
</g>
<g>
<rect x="16" y="396" width="164" height="7" rx="2" fill="#8a5a34"/><rect x="16" y="406" width="164" height="7" rx="2" fill="#7a4e2c"/><rect x="16" y="416" width="164" height="7" rx="2" fill="#8a5a34"/>
<path d="M22 388 L22 470 M174 388 L174 470" stroke="#e9ecef" stroke-width="5"/>
<path d="M10 446 L188 446 L196 456 L4 456Z" fill="#8a5a34"/><path d="M4 456 L196 456 L196 462 L4 462Z" fill="#5a3a20"/>
<path d="M30 462 L26 500 M166 462 L170 500" stroke="#e9ecef" stroke-width="5"/>
</g>
<g>
<path d="M60 446 L64 420 L102 420 L106 446Z" fill="#2a3a4a"/><path d="M68 420 Q68 408 83 408 Q98 408 98 420" stroke="#1e2a36" stroke-width="3" fill="none"/><rect x="78" y="426" width="10" height="6" rx="1" fill="#c9a24a"/>
<rect x="70" y="414" width="30" height="8" fill="#d9d4c7" transform="rotate(-8 85 418)"/>
</g>
<g><path d="M144 446 L146 432 L156 432 L158 446Z" fill="rgba(220,235,245,.5)" stroke="#e9ecef" stroke-width=".8"/><path d="M146 438 L156 438 L157 445 L145 445Z" fill="#9a3a1a" opacity=".8"/><ellipse cx="151" cy="446" rx="9" ry="2" fill="#e9ecef"/></g>
<g><rect x="290" y="432" width="64" height="62" rx="3" fill="#e8642a"/><rect x="294" y="436" width="56" height="54" rx="2" fill="none" stroke="#b84a1a" stroke-width="1.4"/><text x="322" y="462" font-family="Oswald" font-size="9" fill="#fff" text-anchor="middle" font-weight="700">CAN</text><text x="322" y="474" font-family="Oswald" font-size="9" fill="#fff" text-anchor="middle" font-weight="700">YELEĞİ</text></g>
<ellipse cx="240" cy="560" rx="60" ry="10" fill="#ffd6a8" opacity=".08"/>
<rect width="360" height="640" fill="url(#vpV)"/>
</svg>`;
};

// Kamera kareleri. "order" doğru sıradır; ekranda karışık gösterilir.
const CCTV_FRAMES = (() => {
  const sky = `<rect width="160" height="120" fill="#0b1a14"/><rect y="0" width="160" height="62" fill="#10261c"/><rect y="62" width="160" height="26" fill="#0d2018"/>`;
  const rail = `<rect y="80" width="160" height="3" fill="#6a9a7a"/><rect y="92" width="160" height="2" fill="#4a7a5a"/>${[10, 50, 90, 130].map(x => `<rect x="${x}" y="80" width="2" height="22" fill="#4a7a5a"/>`).join('')}<rect y="102" width="160" height="18" fill="#132a1e"/>`;
  const fig = (x, y, s = 1, scarf = false) =>
    `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-26" r="5" fill="#8ab89a"/><path d="M-6 -20 L6 -20 L8 2 L-8 2Z" fill="#7aa88a"/>${scarf ? '<path d="M-5 -20 L5 -20 L4 -16 L-4 -16Z M2 -17 L4 -8 L1 -8Z" fill="#d06a5a"/>' : ''}</g>`;
  const galata = s =>
    `<g transform="translate(40 62) scale(${s})"><rect x="-4" y="-28" width="8" height="28" fill="#2e5a42"/><path d="M-6 -28 L0 -40 L6 -28Z" fill="#2e5a42"/></g>`;
  const kiz = (x, s) =>
    `<g transform="translate(${x} 64) scale(${s})"><ellipse cx="0" cy="0" rx="12" ry="2" fill="#2e5a42"/><rect x="-3" y="-14" width="6" height="14" fill="#2e5a42"/><path d="M-4 -14 L0 -22 L4 -14Z" fill="#2e5a42"/></g>`;
  const haydarpasa = `<g transform="translate(80 62)"><rect x="-30" y="-10" width="60" height="10" fill="#2e5a42"/><rect x="-28" y="-18" width="6" height="8" fill="#2e5a42"/><path d="M-29 -18 L-25 -24 L-21 -18Z" fill="#2e5a42"/><rect x="22" y="-18" width="6" height="8" fill="#2e5a42"/><path d="M21 -18 L25 -24 L29 -18Z" fill="#2e5a42"/></g>`;
  const lights = `${[...Array(10)].map((_, i) => `<rect x="${8 + i * 15}" y="${58 - (i % 3) * 2}" width="2" height="2" fill="#6aa88a"/>`).join('')}`;
  const scan = `<g opacity=".18">${[...Array(30)].map((_, i) => `<rect y="${i * 4}" width="160" height="1" fill="#000"/>`).join('')}</g>`;
  const wrap = inner =>
    `<svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice">${sky}${inner}${scan}</svg>`;
  const frames = [
    {
      time: '23:46',
      svg: wrap(
        `${lights}${galata(1.4)}${rail}<rect x="20" y="96" width="50" height="4" fill="#5a8a6a"/>${fig(40, 96, 0.9, true)}`
      ),
    },
    {
      time: '23:52',
      svg: wrap(
        `${lights}${galata(0.6)}${rail}${fig(70, 100, 1, true)}${fig(92, 100, 1.05)}<path d="M80 78 l4 -3 M84 80 l4 -2" stroke="#8ab89a" stroke-width="1"/>`
      ),
    },
    {
      time: '23:57',
      svg: wrap(`${kiz(80, 1.2)}${rail}${fig(110, 100, 1, true)}`),
    },
    {
      time: '00:00',
      flag: 'Kameraya uzanan el',
      svg: wrap(
        `${kiz(50, 0.8)}${rail}${fig(118, 100, 0.8, true)}<g opacity=".85"><path d="M30 120 Q34 70 70 58 Q96 52 104 64 L94 120Z" fill="#9aa8a0"/><path d="M58 60 L52 30 L64 26 L70 56Z" fill="#b0beb6"/><path d="M40 70 L18 40 Q30 30 44 36Z" fill="#203a2c"/><rect x="22" y="44" width="18" height="4" fill="#c9b06a" transform="rotate(-34 31 46)"/></g><rect width="160" height="120" fill="#c8d8cc" opacity=".12"/>`
      ),
    },
    {
      time: '00:06',
      flag: '00:01–00:05 kayıt yok',
      svg: wrap(
        `${haydarpasa}${rail}<path d="M100 80 Q97 88 101 94 L104 94 Q101 88 104 80Z" fill="#d06a5a"/>`
      ),
    },
  ];
  return { frames, shuffled: [2, 4, 0, 3, 1] };
})();
