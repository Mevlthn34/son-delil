// Delil çizimleri.

let iconSeq = 0;
const icon = k => {
  const u = 'u' + ++iconSeq;
  return (EVIDENCE_ART[k] || '').replace(/(id="|url\(#)(t\d)/g, `$1$2${u}`);
};
const EVIDENCE_ART = {
  tel: `<svg viewBox="0 0 100 100">
<defs>
<linearGradient id="t1" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#1c2a4a"/>
<stop offset=".6" stop-color="#3d2d5a"/>
<stop offset="1" stop-color="#0e1424"/>
</linearGradient>
</defs>
  <g transform="rotate(-10 50 50)">
<rect x="29" y="8" width="42" height="84" rx="8" fill="#0b0c10"/>
<rect x="30.5" y="9.5" width="39" height="81" rx="7" fill="none" stroke="#4a4e57" stroke-width="1"/>
  <rect x="32.5" y="13" width="35" height="74" rx="4" fill="url(#t1)"/>
<rect x="44" y="15" width="12" height="3" rx="1.5" fill="#000"/>
  <text x="50" y="36" text-anchor="middle" font-family="Source Sans 3,sans-serif" font-weight="300" font-size="12" fill="#e9eef8">01:12</text>
<text x="50" y="42" text-anchor="middle" font-size="3.6" fill="#c9d1e6" font-family="Source Sans 3,sans-serif">Cuma, 14 Mart</text>
  <rect x="36" y="50" width="28" height="9" rx="2.4" fill="#fff" opacity=".18"/>
<rect x="38" y="52" width="12" height="1.6" fill="#fff" opacity=".7"/>
<rect x="38" y="55" width="20" height="1.4" fill="#fff" opacity=".45"/>
  <path d="M60 72 L52 62 M60 72 L66 60 M60 72 L44 78 M60 72 L66 84 M52 62 L46 58 M44 78 L36 76 M60 72 L57 86" stroke="#eef3ff" stroke-width=".7" opacity=".85"/>
<circle cx="60" cy="72" r="2" fill="none" stroke="#fff" stroke-width=".6"/>
  <path d="M34 16 L46 16 L34 40Z" fill="#fff" opacity=".07"/>
<rect x="45" y="83" width="10" height="1.4" rx=".7" fill="#fff" opacity=".6"/>
</g>
</svg>`,
  termos: `<svg viewBox="0 0 100 100">
<defs>
<linearGradient id="t2" x1="0" y1="0" x2="1" y2="0">
<stop offset="0" stop-color="#4a1612"/>
<stop offset=".3" stop-color="#a5372f"/>
<stop offset=".45" stop-color="#c85a4e"/>
<stop offset=".7" stop-color="#8a2a22"/>
<stop offset="1" stop-color="#3a110e"/>
</linearGradient>
<linearGradient id="t3" x1="0" y1="0" x2="1" y2="0">
<stop offset="0" stop-color="#5d646c"/>
<stop offset=".35" stop-color="#e4e8ec"/>
<stop offset=".6" stop-color="#9aa2aa"/>
<stop offset="1" stop-color="#4a5058"/>
</linearGradient>
</defs>
  <ellipse cx="50" cy="93" rx="20" ry="3.5" fill="#000" opacity=".35"/>
<rect x="34" y="26" width="32" height="66" rx="6" fill="url(#t2)"/>
  <rect x="34" y="32" width="32" height="6" fill="url(#t3)"/>
<rect x="34" y="80" width="32" height="7" fill="url(#t3)"/>
<rect x="36" y="10" width="28" height="18" rx="3" fill="url(#t3)"/>
  <rect x="36" y="14" width="28" height="1.2" fill="#000" opacity=".25"/>
<rect x="36" y="18" width="28" height="1.2" fill="#000" opacity=".25"/>
<rect x="36" y="22" width="28" height="1.2" fill="#000" opacity=".25"/>
  <rect x="40" y="46" width="20" height="16" rx="1.5" fill="#efe6cf"/>
<text x="50" y="52" font-family="Oswald" font-size="3.6" text-anchor="middle" fill="#5a2a1a">L.D.</text>
<path d="M43 56 L57 56 M44 59 L56 59" stroke="#8a7a5a" stroke-width=".7"/>
  <path d="M41 70 q3 3 0 6" stroke="#2a0b08" stroke-width="1.4" fill="none" opacity=".6"/>
<rect x="43" y="28" width="3" height="60" rx="1.5" fill="#fff" opacity=".18"/>
</svg>`,
  iz: `<svg viewBox="0 0 100 100">
<defs>
<radialGradient id="t4" cx=".5" cy=".5" r=".5">
<stop offset="0" stop-color="#3a4656"/>
<stop offset="1" stop-color="#3a4656" stop-opacity="0"/>
</radialGradient>
</defs>
  <ellipse cx="50" cy="52" rx="46" ry="40" fill="url(#t4)"/>
  ${[
    [34, 62, 8],
    [62, 32, 12],
  ]
    .map(
      ([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})">
<path d="M-8 -18 Q-9 -26 0 -27 Q9 -26 8 -18 L7 -2 Q6 3 0 3 Q-6 3 -7 -2Z" fill="#0f141c" opacity=".85"/>
<path d="M-6 6 Q0 4 6 6 L6 16 Q0 20 -6 16Z" fill="#0f141c" opacity=".85"/>${[-22, -17, -12, -7].map(yy => `<path d="M-6 ${yy} L6 ${yy}" stroke="#3a4656" stroke-width="1.4"/>`).join('')}<path d="M-4 9 L4 9 M-4 13 L4 13" stroke="#3a4656" stroke-width="1.4"/>
<path d="M-7 -20 Q-8 -24 -3 -25" stroke="#9fc0d8" stroke-width=".8" fill="none" opacity=".7"/>
</g>`
    )
    .join('')}
  <g transform="rotate(-8 74 80)">
<rect x="56" y="76" width="38" height="8" fill="#f2d04a"/>${[...Array(10)].map((_, i) => `<path d="M${58 + i * 3.8} 76 l0 ${i % 5 ? 2.4 : 4}" stroke="#111" stroke-width=".7"/>`).join('')}<text x="90" y="83" font-size="3" fill="#111" font-family="Oswald">cm</text>
</g>
</svg>`,
  fis: `<svg viewBox="0 0 100 100">
<ellipse cx="52" cy="94" rx="24" ry="3" fill="#000" opacity=".3"/>
<g transform="rotate(4 50 50)">
<path d="M30 6 L70 6 L70 88 L66 92 L62 88 L58 92 L54 88 L50 92 L46 88 L42 92 L38 88 L34 92 L30 88Z" fill="#f7f4ec"/>
<path d="M30 6 L70 6 L70 18 Q50 22 30 18Z" fill="#000" opacity=".04"/>
  <g font-family="'Courier Prime',monospace" fill="#2a2a2a">
<text x="50" y="16" font-size="5.4" text-anchor="middle" font-weight="700">KAHVE DURAĞI</text>
<text x="50" y="22" font-size="3.4" text-anchor="middle">Galata / İstanbul</text>
  <text x="34" y="32" font-size="3.2">14.03  00:40</text>
<text x="66" y="32" font-size="3.2" text-anchor="end">#418</text>
<path d="M34 35 H66" stroke="#555" stroke-width=".5" stroke-dasharray="1 1"/>
  <text x="34" y="42" font-size="3.4">TERMOS DOLD.</text>
<text x="66" y="42" font-size="3.4" text-anchor="end">40,00</text>
<text x="34" y="48" font-size="3.4">1 ADET</text>
  <path d="M34 52 H66" stroke="#555" stroke-width=".5" stroke-dasharray="1 1"/>
<text x="34" y="59" font-size="4.2" font-weight="700">TOPLAM</text>
<text x="66" y="59" font-size="4.2" text-anchor="end" font-weight="700">40,00</text>
  <text x="50" y="67" font-size="3.4" text-anchor="middle">KASİYER: BURAK T.</text>
</g>
  ${[...Array(22)].map((_, i) => `<rect x="${36 + i * 1.3}" y="72" width="${i % 3 ? 0.6 : 1}" height="9" fill="#2a2a2a"/>`).join('')}
  <path d="M30 6 L70 6" stroke="#ddd8cc"/>
<path d="M62 6 Q68 30 64 60" stroke="#000" stroke-opacity=".05" stroke-width="6" fill="none"/>
</g>
</svg>`,
  lab: `<svg viewBox="0 0 100 100">
<ellipse cx="50" cy="94" rx="34" ry="3" fill="#000" opacity=".3"/>
<rect x="18" y="10" width="56" height="82" rx="3" fill="#7a5a3a"/>
<rect x="22" y="16" width="48" height="72" fill="#fbf9f3"/>
  <rect x="34" y="6" width="24" height="10" rx="2" fill="#a9b0b8"/>
<rect x="34" y="6" width="24" height="3" rx="1.5" fill="#e4e8ec"/>
<rect x="40" y="9" width="12" height="3" rx="1" fill="#333"/>
  <rect x="22" y="16" width="48" height="8" fill="#2c4a6e"/>
<text x="46" y="21.6" font-family="Oswald" font-size="4" fill="#fff" text-anchor="middle" letter-spacing=".5">ADLİ TIP · TOKSİKOLOJİ</text>
  <g font-family="'Courier Prime',monospace" font-size="3.4" fill="#333">
<text x="25" y="31">Numune: Termos içeriği</text>
<text x="25" y="36">Yöntem: LC-MS/MS</text>
</g>
  ${[0, 1, 2, 3]
    .map(
      i => `<rect x="25" y="${41 + i * 6}" width="42" height="4.4" fill="${i === 2 ? '#f6d9d4' : '#eef0f2'}"/>
<rect x="26" y="${42.2 + i * 6}" width="${[14, 10, 26, 8][i]}" height="2" fill="${i === 2 ? '#c0392b' : '#8a96a6'}"/>`
    )
    .join('')}
  <g transform="rotate(-14 52 76)">
<rect x="34" y="70" width="34" height="12" rx="1.5" fill="none" stroke="#c0392b" stroke-width="1.6"/>
<text x="51" y="78.6" font-family="Oswald" font-weight="700" font-size="6" fill="#c0392b" text-anchor="middle" opacity=".85">POZİTİF</text>
</g>
  <g transform="rotate(16 82 60)">
<rect x="77" y="36" width="10" height="46" rx="5" fill="rgba(220,235,245,.5)" stroke="#cdd6de" stroke-width="1"/>
<rect x="78" y="58" width="8" height="23" rx="4" fill="#5fae7d"/>
<rect x="76" y="32" width="12" height="6" rx="1" fill="#c0392b"/>
</g>
</svg>`,
  not: `<svg viewBox="0 0 100 100">
<g transform="rotate(-7 50 50)">
<rect x="27" y="6" width="46" height="88" rx="8" fill="#0b0c10"/>
<rect x="30" y="10" width="40" height="80" rx="5" fill="#fbf7ea"/>
  <rect x="30" y="10" width="40" height="12" fill="#f4efe0"/>
<text x="33" y="18.5" font-family="Source Sans 3,sans-serif" font-size="3.8" fill="#d9a21a" font-weight="700">‹ Notlar</text>
  <text x="33" y="29" font-family="Source Sans 3,sans-serif" font-size="5" font-weight="700" fill="#1d1d1d">Kahve Durağı</text>
<text x="33" y="34" font-family="Source Sans 3,sans-serif" font-size="3" fill="#999">13 Mart 23:58</text>
  <g font-family="Source Sans 3,sans-serif" font-size="3.6" fill="#333">
<text x="33" y="42">– Dosya hazır</text>
<text x="33" y="47.5">– Cuma Selma'ya teslim</text>
<text x="33" y="53">– Borç defteri lazım!</text>
<text x="33" y="58.5">– Kaynakla gece</text>
<text x="36" y="63.5">buluşacağım</text>
</g>
  <rect x="33" y="44.6" width="30" height="3.6" fill="#f2d04a" opacity=".35"/>
<rect x="31" y="68" width="1" height="5" fill="#d9a21a" class="blink"/>
  <path d="M30 10 L46 10 L30 32Z" fill="#fff" opacity=".25"/>
<rect x="45" y="85" width="10" height="1.4" rx=".7" fill="#000" opacity=".5"/>
</g>
</svg>`,
  mesaj: `<svg viewBox="0 0 100 100">
<g transform="rotate(6 50 50)">
<rect x="27" y="6" width="46" height="88" rx="8" fill="#0b0c10"/>
<rect x="30" y="10" width="40" height="80" rx="5" fill="#eef1f5"/>
<rect x="30" y="10" width="40" height="11" fill="#dfe4ea"/>
  <circle cx="36" cy="15.5" r="3" fill="#8a96a6"/>
<text x="41" y="17" font-family="Source Sans 3,sans-serif" font-size="4" font-weight="700" fill="#333">Selma A.</text>
  <rect x="33" y="26" width="26" height="9" rx="3" fill="#fff"/>
<path d="M35 29 H55 M35 32 H50" stroke="#777" stroke-width="1"/>
  <rect x="41" y="39" width="26" height="12" rx="3" fill="#3478f6"/>
<path d="M43 42.5 H64 M43 45.5 H62 M43 48.5 H55" stroke="#fff" stroke-width="1"/>
  <rect x="33" y="55" width="22" height="9" rx="3" fill="#fff"/>
<path d="M35 58 H52 M35 61 H47" stroke="#777" stroke-width="1"/>
  <rect x="45" y="68" width="22" height="6" rx="3" fill="#3478f6"/>
<path d="M47 71 H62" stroke="#fff" stroke-width="1"/>
  <rect x="32" y="80" width="36" height="7" rx="3.5" fill="#fff" stroke="#d0d6dd"/>
<path d="M30 10 L46 10 L30 30Z" fill="#fff" opacity=".2"/>
</g>
</svg>`,
  defter: `<svg viewBox="0 0 100 100">
<ellipse cx="50" cy="90" rx="44" ry="4" fill="#000" opacity=".35"/>
<path d="M6 24 L50 28 L94 24 L94 86 L50 90 L6 86Z" fill="#4a2418"/>
<path d="M9 22 L49 26 L49 86 L9 82Z" fill="#f1e8d0"/>
<path d="M51 26 L91 22 L91 82 L51 86Z" fill="#f6efdc"/>
  <path d="M49 26 L51 26 L51 86 L49 86Z" fill="#000" opacity=".2"/>
  ${[...Array(9)]
    .map(
      (
        _,
        i
      ) => `<path d="M12 ${33 + i * 5.6} L47 ${36 + i * 5.6}" stroke="#9fb0c6" stroke-width=".4"/>
<path d="M53 ${36 + i * 5.6} L88 ${33 + i * 5.6}" stroke="#9fb0c6" stroke-width=".4"/>`
    )
    .join('')}
  <path d="M34 26 L34 85 M76 24 L76 84" stroke="#c0392b" stroke-width=".5"/>
  <g font-family="'Courier Prime',monospace" font-size="3.6" fill="#2a2a2a">${[
    ['A.K.', '12.000'],
    ['S.Y.', '8.500'],
    ['M.Ö.', '20.000'],
    ['K.T.', '6.000'],
  ]
    .map(
      (
        [n, v],
        i
      ) => `<text x="13" y="${38 + i * 5.6}" transform="rotate(5 13 ${38 + i * 5.6})">${n}</text>
<text x="45" y="${41 + i * 5.6}" text-anchor="end" fill="#a32a20" transform="rotate(5 45 ${41 + i * 5.6})">${v}</text>`
    )
    .join('')}
  <text x="55" y="40" transform="rotate(-5 55 40)" font-size="4" fill="#7a1f1a" font-weight="700">L.D. —</text>
<text x="55" y="46" transform="rotate(-5 55 46)">soru soruyor.</text>
<text x="55" y="53" transform="rotate(-5 55 53)" fill="#a32a20">Halledilecek.</text>
</g>
  <path d="M54 55 Q66 52 80 51" stroke="#a32a20" stroke-width=".8" fill="none"/>
<path d="M70 22 L70 98 L73 94 L76 98 L76 22Z" fill="#8a1f1a"/>
</svg>`,
  bitki: `<svg viewBox="0 0 100 100">
<defs>
<linearGradient id="t5" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#d48fd0"/>
<stop offset="1" stop-color="#7d3286"/>
</linearGradient>
</defs>
  <path d="M48 96 Q52 60 50 6" stroke="#4f7a3a" stroke-width="2.4" fill="none"/>
  <path d="M48 92 Q24 84 20 70 Q36 72 48 86Z" fill="#3f6b33"/>
<path d="M50 90 Q74 86 80 72 Q64 72 50 84Z" fill="#355e2b"/>
<path d="M48 92 Q30 80 22 72" stroke="#2a4a22" stroke-width=".6" fill="none"/>
  ${[0, 1, 2, 3, 4, 5]
    .map(i => {
      const y = 74 - i * 11,
        w = 10 - i * 1.1,
        d = i % 2 ? 1 : -1;
      return `<g transform="translate(${50 + d * 2} ${y}) rotate(${d * -30 + (d > 0 ? -8 : 8)})">
<path d="M0 0 Q${-w * 0.55} ${w * 0.9} ${-w * 0.62} ${w * 1.9} Q0 ${w * 2.3} ${w * 0.62} ${w * 1.9} Q${w * 0.55} ${w * 0.9} 0 0Z" fill="url(#t5)"/>
<ellipse cx="0" cy="${w * 1.95}" rx="${w * 0.6}" ry="${w * 0.28}" fill="#4e1556"/>${[0, 1, 2].map(j => `<circle cx="${-w * 0.2 + j * w * 0.2}" cy="${w * (1.5 + (j % 2) * 0.2)}" r="${w * 0.07}" fill="#fbe6f8"/>`).join('')}</g>`;
    })
    .join('')}
  <ellipse cx="51" cy="9" rx="2.4" ry="4" fill="#8c5a8a"/>
<ellipse cx="49" cy="15" rx="2.6" ry="4.2" fill="#9a6a98"/>
</svg>`,
  kasa: `<svg viewBox="0 0 100 100">
<ellipse cx="50" cy="92" rx="38" ry="4" fill="#000" opacity=".35"/>
<path d="M14 88 L20 52 L80 52 L86 88Z" fill="#30353d"/>
<rect x="10" y="84" width="80" height="8" rx="1" fill="#1d2025"/>
  ${[...Array(12)]
    .map((_, i) => {
      const r = Math.floor(i / 4),
        c = i % 4;
      return `<rect x="${24 - r * 1.5 + c * (13 + r)}" y="${58 + r * 9}" width="${10 + r * 0.6}" height="6" rx="1.4" fill="${i === 11 ? '#c0392b' : i === 3 ? '#3f8f5b' : '#d9d4c7'}"/>`;
    })
    .join('')}
  <rect x="44" y="38" width="12" height="16" fill="#24282e"/>
<rect x="26" y="14" width="48" height="26" rx="3" fill="#15181c" stroke="#4d535c" stroke-width="1.4"/>
<rect x="30" y="18" width="40" height="18" rx="1.5" fill="#06140c"/>
  <text x="50" y="32" text-anchor="middle" font-family="'Courier Prime',monospace" font-weight="700" font-size="12" fill="#8dffbc">00:40</text>
  <path d="M18 52 Q10 40 16 28 Q22 18 14 6" fill="none" stroke="#f7f4ec" stroke-width="8"/>
<path d="M14 40 h6 M15 32 h5 M16 24 h4" stroke="#888" stroke-width=".6"/>
</svg>`,
  saat: `<svg viewBox="0 0 100 100">
<ellipse cx="50" cy="88" rx="34" ry="4" fill="#000" opacity=".3"/>
<path d="M38 8 L62 8 L60 30 L40 30Z M40 70 L60 70 L62 92 L38 92Z" fill="#5a3a24"/>
<path d="M42 12 h16 M42 18 h16 M42 24 h16 M42 76 h16 M42 82 h16" stroke="#3a2416" stroke-width="1"/>
<circle cx="50" cy="50" r="24" fill="url(#t3)"/>
<circle cx="50" cy="50" r="20" fill="#f3efe4"/>${[...Array(12)].map((_, i) => `<path d="M${50 + Math.sin((i * Math.PI) / 6) * 18} ${50 - Math.cos((i * Math.PI) / 6) * 18} L${50 + Math.sin((i * Math.PI) / 6) * 15.5} ${50 - Math.cos((i * Math.PI) / 6) * 15.5}" stroke="#333" stroke-width="${i % 3 ? 0.8 : 1.6}"/>`).join('')}<path d="M50 50 L59 37" stroke="#111" stroke-width="2.2" stroke-linecap="round"/>
<path d="M50 50 L66 59" stroke="#111" stroke-width="1.4" stroke-linecap="round"/>
<circle cx="50" cy="50" r="1.6" fill="#111"/>
<path d="M36 40 L48 46 L44 58 L54 52 L64 66 M48 46 L60 34 M44 58 L34 62" stroke="#8a96a6" stroke-width=".7" fill="none"/>
<path d="M34 36 A20 20 0 0 1 50 30" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/>
<rect x="73" y="47" width="5" height="6" rx="1" fill="#9aa2aa"/>
<defs>
<linearGradient id="t3" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#e4e8ec"/>
<stop offset="1" stop-color="#6a7078"/>
</linearGradient>
</defs>
</svg>`,
  skor: `<svg viewBox="0 0 100 100">
<ellipse cx="50" cy="94" rx="30" ry="3" fill="#000" opacity=".3"/>
<g transform="rotate(-4 50 50)">
<rect x="20" y="6" width="60" height="86" fill="#fbf8ee"/>
<rect x="20" y="6" width="60" height="10" fill="#2a4a3a"/>
<text x="50" y="13.4" font-family="Oswald" font-size="5.4" fill="#fff" text-anchor="middle" letter-spacing=".8">MODA SATRANÇ KULÜBÜ</text>
  <g font-family="'Courier Prime',monospace" font-size="3.6" fill="#333">
<text x="23" y="22">Beyaz: T. Ersoy</text>
<text x="23" y="27">Siyah: ________</text>
<text x="56" y="22">Saat: 23:05</text>
</g>
  <path d="M50 30 V88" stroke="#c9c2b0" stroke-width=".6"/>${[...Array(14)]
    .map(
      (_, i) => `<path d="M20 ${33 + i * 4} H80" stroke="#e0d9c6" stroke-width=".4"/>
<text x="22" y="${36 + i * 4}" font-size="2.8" fill="#999" font-family="'Courier Prime',monospace">${i + 1}</text>`
    )
    .join('')}
  <g font-family="'Segoe Script','Bradley Hand','Comic Sans MS',cursive" font-size="3.4">${['e4', 'Af3', 'Fb5', 'O-O', 'Ke1', 'Fxc6', 'd4', 'dxe5', 'Vxd8', 'Ac3', 'Fe3', 'Kd1', 'Ad5', 'Fc4'].map((m, i) => `<text x="29" y="${36 + i * 4}" fill="#1d3a6a">${m}</text>`).join('')}${['e5', 'Ac6', 'a6', 'Af6', 'b5', 'dxc6', 'exd4', 'Axe4', 'Kxd8', 'Ff5', 'h6', 'Rc8', 'Fd6'].map((m, i) => `<text x="56" y="${36 + i * 4}" fill="#5a1f1a" transform="rotate(-3 56 ${36 + i * 4})">${m}</text>`).join('')}</g>
  <circle cx="62" cy="88" r="8" fill="none" stroke="#c0392b" stroke-width="1.4" opacity=".8"/>
</g>
</svg>`,
  kilit: `<svg viewBox="0 0 100 100">
<defs>
<linearGradient id="t8" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#f2d27a"/>
<stop offset=".5" stop-color="#b8892e"/>
<stop offset="1" stop-color="#7a5a1a"/>
</linearGradient>
</defs>
<rect x="8" y="8" width="84" height="84" rx="4" fill="#4a2e1c"/>
<rect x="8" y="8" width="84" height="84" rx="4" fill="#000" opacity=".15"/>
<rect x="26" y="20" width="40" height="60" rx="3" fill="url(#t8)"/>
<rect x="30" y="24" width="32" height="52" rx="2" fill="none" stroke="#6a4a14" stroke-width="1"/>
<circle cx="46" cy="40" r="5" fill="#2a1a08"/>
<path d="M44 42 L42 54 L50 54 L48 42Z" fill="#2a1a08"/>
<rect x="66" y="56" width="22" height="10" rx="5" fill="url(#t8)"/>
<path d="M66 56 L66 66" stroke="#6a4a14"/>
<path d="M78 48 q8 8 0 16" stroke="#f2c14a" stroke-width="1.6" fill="none"/>
<path d="M82 44 q12 12 0 24" stroke="#f2c14a" stroke-width="1.2" fill="none" opacity=".6"/>
<circle cx="31" cy="27" r="1.6" fill="#6a4a14"/>
<circle cx="61" cy="73" r="1.6" fill="#6a4a14"/>
<rect x="28" y="22" width="3" height="56" fill="#fff" opacity=".3"/>
</svg>`,
  raf: `<svg viewBox="0 0 100 100">
<rect x="4" y="66" width="92" height="8" fill="#6a4a30"/>
<rect x="4" y="74" width="92" height="3" fill="#2a1a10"/>
<rect x="4" y="10" width="92" height="56" fill="#22382e" opacity=".5"/>
<g>
<path d="M14 66 L18 58 L28 58 L32 66Z" fill="#8a6a2a"/>
<path d="M16 58 Q14 36 23 36 Q32 36 30 58Z" fill="#d9b04a"/>
<path d="M14 40 q-6 4 2 10 M32 40 q6 4 -2 10" stroke="#d9b04a" stroke-width="2" fill="none"/>
<rect x="18" y="40" width="3" height="16" fill="#fff" opacity=".35"/>
</g>
  <ellipse cx="54" cy="65" rx="12" ry="2.6" fill="#d6cbb0" opacity=".25"/>
<rect x="44" y="40" width="20" height="25" fill="none" stroke="#e8dfc6" stroke-width="1" stroke-dasharray="2 2" opacity=".7"/>
<text x="54" y="34" font-family="Oswald" font-size="8" fill="#f2c14a" text-anchor="middle">?</text>
  <g>
<rect x="70" y="58" width="16" height="8" fill="#6a5a4a"/>
<path d="M72 58 Q70 44 76 40 Q80 34 84 40 Q86 48 84 58Z" fill="#b87a3a"/>
<circle cx="80" cy="36" r="3" fill="#b87a3a"/>
</g>${[...Array(14)].map((_, i) => `<circle cx="${8 + i * 6.4}" cy="${64 + (i % 2)}" r=".7" fill="#e8dfc6" opacity=".4"/>`).join('')}</svg>`,
  ozannot: `<svg viewBox="0 0 100 100">
<ellipse cx="50" cy="92" rx="34" ry="3" fill="#000" opacity=".3"/>
<g transform="rotate(5 50 50)">
<path d="M16 14 L84 12 L86 86 L18 88Z" fill="#f2ecdc"/>
<path d="M16 14 L84 12 L84 20 L16 22Z" fill="#000" opacity=".04"/>
<path d="M50 13 L52 87" stroke="#d6ceb8" stroke-width=".8"/>
  <g font-family="'Segoe Script','Bradley Hand','Comic Sans MS',cursive" fill="#1d2a5a" font-size="6.4">
<text x="22" y="32">Dayı,</text>
<text x="22" y="44">akşam uğrayacağım.</text>
<text x="22" y="56">Son kez yardım et.</text>
<text x="22" y="68">Lütfen.</text>
<text x="58" y="80">— Ozan</text>
</g>
<path d="M22 58 Q40 61 70 57" stroke="#1d2a5a" stroke-width=".8" fill="none"/>
</g>
</svg>`,
  kol: `<svg viewBox="0 0 100 100">
<defs>
<radialGradient id="t9">
<stop offset="0" stop-color="#b48cff" stop-opacity=".5"/>
<stop offset="1" stop-color="#b48cff" stop-opacity="0"/>
</radialGradient>
<linearGradient id="t10" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#f2d27a"/>
<stop offset="1" stop-color="#8a6a24"/>
</linearGradient>
</defs>
<rect x="0" y="0" width="100" height="100" fill="#3a2416"/>
<circle cx="50" cy="50" r="46" fill="url(#t9)"/>
<rect x="40" y="20" width="18" height="62" rx="4" fill="url(#t10)"/>
<circle cx="49" cy="66" r="3.2" fill="#2a1a08"/>
<path d="M46 34 Q84 30 90 38 Q90 44 84 44 L52 42Z" fill="url(#t10)"/>
<g fill="#d9b8ff" opacity=".85">
<ellipse cx="70" cy="38" rx="9" ry="3.2"/>
<ellipse cx="60" cy="40" rx="5" ry="2.4"/>
<circle cx="48" cy="48" r="2.2"/>
<circle cx="52" cy="54" r="1.4"/>
</g>
<path d="M58 33 Q72 30 82 34" stroke="#fff" stroke-width="1.2" opacity=".5" fill="none"/>
</svg>`,
  otopsi: `<svg viewBox="0 0 100 100">
<ellipse cx="50" cy="94" rx="34" ry="3" fill="#000" opacity=".3"/>
<rect x="18" y="10" width="56" height="82" rx="3" fill="#7a5a3a"/>
<rect x="22" y="16" width="48" height="72" fill="#fbf9f3"/>
<rect x="34" y="6" width="24" height="10" rx="2" fill="#a9b0b8"/>
<rect x="22" y="16" width="48" height="8" fill="#2c4a6e"/>
<text x="46" y="21.6" font-family="Oswald" font-size="4.2" fill="#fff" text-anchor="middle" letter-spacing=".5">ADLİ TIP · OTOPSİ</text>
  <g transform="translate(46 44)">
<ellipse cx="0" cy="0" rx="11" ry="13" fill="none" stroke="#6a7a8a" stroke-width="1.2"/>
<path d="M-6 13 Q0 18 6 13" stroke="#6a7a8a" stroke-width="1.2" fill="none"/>
<path d="M4 -9 l5 -2 l-2 5 l4 1" stroke="#c0392b" stroke-width="1.6" fill="none"/>
</g>
  <g font-family="'Courier Prime',monospace" font-size="3.4" fill="#333">
<text x="25" y="68">Darbe: ağır, köşeli cisim</text>
<text x="25" y="73">Yarada: bronz zerre</text>
<text x="25" y="78" fill="#c0392b">Ölüm: 23:00 – 23:30</text>
</g>
</svg>`,
  taksi: `<svg viewBox="0 0 100 100">
<ellipse cx="52" cy="92" rx="22" ry="3" fill="#000" opacity=".3"/>
<g transform="rotate(-6 50 50)">
<path d="M32 8 L68 8 L68 86 L64 90 L60 86 L56 90 L52 86 L48 90 L44 86 L40 90 L36 86 L32 90Z" fill="#f7f4ec"/>
<rect x="32" y="8" width="36" height="12" fill="#f2c600"/>
<text x="50" y="16.6" font-family="Oswald" font-size="6.4" text-anchor="middle" fill="#111" font-weight="700">TAKSİ</text>
  <g font-family="'Courier Prime',monospace" fill="#2a2a2a" font-size="3.6">
<text x="35" y="28">Plaka 34 T 1907</text>
<text x="35" y="36">Biniş : 22:52</text>
<text x="35" y="42">İniş  : 23:14</text>
<path d="M35 46 H65" stroke="#555" stroke-width=".5" stroke-dasharray="1 1"/>
<text x="35" y="53">Moda →</text>
<text x="35" y="59">Ayrılık Ç.</text>
<text x="35" y="70" font-size="4.6" font-weight="700">185,00 TL</text>
</g>
</g>
</svg>`,
  cizelge: `<svg viewBox="0 0 100 100">
<ellipse cx="50" cy="94" rx="32" ry="3" fill="#000" opacity=".3"/>
<rect x="20" y="8" width="60" height="84" rx="3" fill="#5a6470"/>
<rect x="24" y="16" width="52" height="72" fill="#fbf9f3"/>
<rect x="38" y="4" width="24" height="10" rx="2" fill="#a9b0b8"/>
<text x="50" y="24" font-family="Oswald" font-size="5" text-anchor="middle" fill="#2a2a2a" letter-spacing=".6">TEMİZLİK ÇİZELGESİ</text>
  ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M24 ${30 + i * 9} H76" stroke="#d6ceb8" stroke-width=".6"/>`).join('')}<path d="M48 28 V84 M64 28 V84" stroke="#d6ceb8" stroke-width=".6"/>
  <g font-family="'Courier Prime',monospace" font-size="3.6" fill="#333">${[
    ['Salon', '21:00'],
    ['Mutfak', '21:40'],
    ['Koridor', '22:00'],
    ['Üst kat', '23:30'],
  ]
    .map(
      ([a, t], i) => `<text x="26" y="${36 + i * 9}">${a}</text>
<text x="50" y="${36 + i * 9}" ${i === 3 ? 'fill="#c0392b" font-weight="700"' : ''}>${t}</text>
<text x="66" y="${36 + i * 9}" font-family="'Segoe Script','Comic Sans MS',cursive" fill="#1d2a5a">N.A.</text>`
    )
    .join('')}</g>
<ellipse cx="56" cy="62" rx="12" ry="6" fill="none" stroke="#c0392b" stroke-width="1.2"/>
</svg>`,
  tanik: `<svg viewBox="0 0 100 100">
<ellipse cx="50" cy="94" rx="32" ry="3" fill="#000" opacity=".3"/>
<g transform="rotate(3 50 50)">
<rect x="18" y="8" width="64" height="84" fill="#fbf9f3"/>
<rect x="18" y="8" width="64" height="9" fill="#3a2f4a"/>
<text x="50" y="14.4" font-family="Oswald" font-size="4.8" fill="#fff" text-anchor="middle" letter-spacing=".8">TANIK İFADESİ</text>
  ${[...Array(9)].map((_, i) => `<rect x="22" y="${24 + i * 6}" width="${[52, 48, 54, 40, 50, 46, 30, 52, 38][i]}" height="2" fill="${i === 2 || i === 5 ? '#c0392b' : '#8a8478'}" opacity="${i === 2 || i === 5 ? 0.75 : 0.55}"/>`).join('')}
  <text x="22" y="86" font-family="'Courier Prime',monospace" font-size="3.4" fill="#333">İmza:</text>
<path d="M34 85 q4 -6 7 0 q3 5 6 -2 q3 -4 8 1" stroke="#1d2a5a" stroke-width="1" fill="none"/>
</g>
</svg>`,
  dokum: `<svg viewBox="0 0 100 100">
<ellipse cx="50" cy="94" rx="34" ry="3" fill="#000" opacity=".3"/>
<g transform="rotate(-3 50 50)">
<rect x="14" y="8" width="72" height="84" fill="#fbf9f3"/>
<rect x="14" y="8" width="72" height="10" fill="#1d4a7a"/>
<text x="20" y="15" font-family="Oswald" font-size="5" fill="#fff" letter-spacing=".6">HESAP DÖKÜMÜ</text>
  <g font-family="'Courier Prime',monospace" font-size="3.4" fill="#333">${[
    ['03.06', 'Nakit çekim', '-40.000'],
    ['17.07', 'Havale H.S.', '-60.000'],
    ['02.08', 'Nakit çekim', '-35.000'],
    ['21.09', 'Havale H.S.', '-55.000'],
    ['30.10', 'Nakit çekim', '-50.000'],
  ]
    .map(
      ([d, t, v], i) => `<text x="17" y="${28 + i * 8}">${d}</text>
<text x="31" y="${28 + i * 8}">${t}</text>
<text x="83" y="${28 + i * 8}" text-anchor="end" fill="#a32a20">${v}</text>`
    )
    .join('')}</g>
  <ellipse cx="46" cy="35.6" rx="16" ry="4" fill="none" stroke="#c0392b" stroke-width="1"/>
<ellipse cx="46" cy="51.6" rx="16" ry="4" fill="none" stroke="#c0392b" stroke-width="1"/>
  <text x="20" y="80" font-family="'Segoe Script','Bradley Hand','Comic Sans MS',cursive" font-size="5.4" fill="#a32a20">H.S. — genel kurulda!</text>
<path d="M20 83 Q50 86 80 82" stroke="#a32a20" stroke-width=".9" fill="none"/>
</g>
</svg>`,
  kupa: `<svg viewBox="0 0 100 100">
<defs>
<linearGradient id="t11" x1="0" y1="0" x2="1" y2="0">
<stop offset="0" stop-color="#5a3a1a"/>
<stop offset=".35" stop-color="#d09a5a"/>
<stop offset=".6" stop-color="#9a6a3a"/>
<stop offset="1" stop-color="#4a2e14"/>
</linearGradient>
</defs>
<path d="M20 92 L24 18 L76 18 L80 92Z" fill="rgba(230,240,250,.25)" stroke="rgba(255,255,255,.5)" stroke-width="1"/>
<rect x="22" y="18" width="56" height="7" fill="#c0392b" opacity=".9"/>
<text x="50" y="23.6" font-family="Oswald" font-size="4.6" fill="#fff" text-anchor="middle" letter-spacing=".6">DELİL · 07</text>
  <rect x="36" y="76" width="28" height="10" fill="#3a2a1a"/>
<rect x="40" y="70" width="20" height="7" fill="url(#t11)"/>
<path d="M44 70 L46 58 L54 58 L56 70Z" fill="url(#t11)"/>
<path d="M36 58 Q34 34 50 32 Q66 34 64 58Z" fill="url(#t11)"/>
<path d="M36 38 q-9 4 0 14 M64 38 q9 4 0 14" stroke="#9a6a3a" stroke-width="2.6" fill="none"/>
<rect x="40" y="36" width="3" height="18" fill="#fff" opacity=".3"/>
  <path d="M60 74 q3 2 2 6 q-2 2 -4 0Z" fill="#7a1a14"/>
<circle cx="62" cy="82" r="1.2" fill="#7a1a14"/>
<rect x="56" y="84" width="20" height="9" rx="1" fill="#efe6cf" transform="rotate(-8 66 88)"/>
</svg>`,
  anahtar: `<svg viewBox="0 0 100 100">
<defs>
<linearGradient id="t6" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#f2d27a"/>
<stop offset=".5" stop-color="#b8892e"/>
<stop offset="1" stop-color="#7a5a1a"/>
</linearGradient>
<radialGradient id="t7">
<stop offset="0" stop-color="#b48cff" stop-opacity=".55"/>
<stop offset="1" stop-color="#b48cff" stop-opacity="0"/>
</radialGradient>
</defs>
  <circle cx="44" cy="50" r="40" fill="url(#t7)"/>
<ellipse cx="54" cy="88" rx="30" ry="3" fill="#000" opacity=".3"/>
  <g transform="rotate(35 50 50)">
<circle cx="50" cy="20" r="12" fill="none" stroke="url(#t6)" stroke-width="5"/>
<rect x="47" y="31" width="6" height="52" rx="2" fill="url(#t6)"/>
<path d="M53 66 h8 v5 h-4 v4 h5 v6 h-9Z" fill="url(#t6)"/>
<rect x="48" y="34" width="1.4" height="46" fill="#fff" opacity=".4"/>
</g>
  <path d="M38 22 Q24 26 20 40" stroke="#c9b48a" stroke-width="1" fill="none"/>
<g transform="rotate(-18 18 52)">
<rect x="8" y="40" width="22" height="30" rx="2" fill="#efe6cf"/>
<circle cx="19" cy="44" r="1.8" fill="#fff" stroke="#999"/>
<text x="19" y="56" font-family="'Courier Prime',monospace" font-size="4.4" text-anchor="middle" fill="#7a1f1a" font-weight="700">ARKA</text>
<text x="19" y="62" font-family="'Courier Prime',monospace" font-size="4.4" text-anchor="middle" fill="#7a1f1a" font-weight="700">KAPI</text>
</g>
  <g fill="#d9c8ff" opacity=".7">
<ellipse cx="52" cy="58" rx="6" ry="8" fill="none" stroke="#d9c8ff" stroke-width=".6"/>
<ellipse cx="52" cy="58" rx="4" ry="5.6" fill="none" stroke="#d9c8ff" stroke-width=".6"/>
<ellipse cx="52" cy="58" rx="2" ry="3" fill="none" stroke="#d9c8ff" stroke-width=".6"/>
</g>
</svg>`,
  canta: `<svg viewBox="0 0 100 100">
<defs><linearGradient id="t1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4a5a"/><stop offset="1" stop-color="#1e2a36"/></linearGradient></defs>
<ellipse cx="50" cy="90" rx="38" ry="4" fill="#000" opacity=".35"/>
<path d="M32 30 Q32 14 50 14 Q68 14 68 30" stroke="#1e2a36" stroke-width="4" fill="none"/>
<rect x="14" y="28" width="72" height="60" rx="6" fill="url(#t1)"/>
<rect x="14" y="28" width="72" height="14" rx="6" fill="#2a3a4a"/>
<rect x="44" y="38" width="12" height="8" rx="1.5" fill="#c9a24a"/>
<rect x="22" y="22" width="40" height="10" fill="#d9d4c7" transform="rotate(-6 42 27)"/>
<path d="M26 26 h28" stroke="#9a948a" stroke-width=".8" transform="rotate(-6 42 27)"/>
<rect x="18" y="50" width="4" height="34" fill="#fff" opacity=".12"/>
<text x="64" y="80" font-family="Oswald" font-size="5" fill="#8a9aaa">A&amp;K</text>
</svg>`,
  rapor: `<svg viewBox="0 0 100 100">
<ellipse cx="50" cy="94" rx="34" ry="3" fill="#000" opacity=".3"/>
<g transform="rotate(-3 50 50)">
<rect x="16" y="8" width="68" height="84" fill="#fbf9f3"/>
<rect x="16" y="8" width="68" height="10" fill="#4a5a3a"/>
<text x="20" y="15" font-family="Oswald" font-size="4.6" fill="#fff" letter-spacing=".6">BETON NUMUNE TESTİ</text>
<g font-family="'Courier Prime',monospace" font-size="3.4" fill="#333">
<text x="20" y="26">Proje: Ataşehir Konutları</text>
<text x="20" y="32">Blok: C · Kat: 1-6</text>
<text x="20" y="42">Projede:</text><text x="58" y="42" font-weight="700">C35</text>
<text x="20" y="49">Numune:</text><text x="58" y="49" font-weight="700" fill="#a32a20">C20</text>
</g>
<rect x="20" y="54" width="60" height="12" fill="#f6d9d4"/>
<rect x="22" y="57" width="34" height="2.4" fill="#c0392b"/>
<rect x="22" y="61" width="24" height="2.4" fill="#c0392b" opacity=".6"/>
<ellipse cx="66" cy="45.6" rx="9" ry="4.4" fill="none" stroke="#c0392b" stroke-width="1.2"/>
<text x="22" y="78" font-family="'Segoe Script','Bradley Hand','Comic Sans MS',cursive" font-size="5" fill="#1d2a5a">Pazartesi belediyeye!</text>
<text x="66" y="86" font-family="'Segoe Script','Bradley Hand','Comic Sans MS',cursive" font-size="5" fill="#1d2a5a">— G.</text>
</g>
</svg>`,
  atki: `<svg viewBox="0 0 100 100">
<rect x="0" y="40" width="100" height="5" rx="2.5" fill="#e9ecef"/>
<rect x="0" y="62" width="100" height="4" rx="2" fill="#d9dde2"/>
<rect x="18" y="36" width="5" height="54" fill="#e9ecef"/><rect x="76" y="36" width="5" height="54" fill="#e9ecef"/>
<path d="M36 44 Q30 58 40 70 Q46 80 38 94 L50 94 Q58 80 52 68 Q46 56 50 44Z" fill="#b8302a"/>
<path d="M48 42 Q60 40 66 46 Q60 50 50 48Z" fill="#9a241f"/>
<path d="M38 88 l-2 6 M42 89 l0 6 M46 89 l2 5" stroke="#b8302a" stroke-width="1.4"/>
<path d="M40 52 Q44 62 42 72" stroke="#fff" stroke-opacity=".2" stroke-width="2" fill="none"/>
<path d="M0 41 h100" stroke="#fff" stroke-opacity=".5" stroke-width=".8"/>
</svg>`,
  korkuluk: `<svg viewBox="0 0 100 100">
<rect x="0" y="0" width="100" height="100" fill="#2a3a4a"/>
<rect x="0" y="34" width="100" height="14" rx="3" fill="#e9ecef"/>
<rect x="0" y="34" width="100" height="3" fill="#fff"/>
<path d="M30 38 L44 37 L52 42 L64 39 L70 44 L58 46 L46 45 L34 44Z" fill="#7a6a5a"/>
<path d="M32 40 L66 41 M36 43 L62 43" stroke="#4a3a2a" stroke-width=".8"/>
<rect x="44" y="48" width="8" height="52" fill="#d9dde2"/>
<circle cx="48" cy="40" r="20" fill="none" stroke="#f2c14a" stroke-width="1.6" stroke-dasharray="3 2"/>
</svg>`,
  kamera: `<svg viewBox="0 0 100 100">
<rect x="70" y="10" width="10" height="20" fill="#5a636e"/>
<path d="M16 34 L72 26 L80 46 L22 56Z" fill="#e9ecef"/>
<path d="M16 34 L22 56 L14 58 L8 38Z" fill="#c9ced4"/>
<ellipse cx="13" cy="47" rx="6" ry="9" fill="#1a1d22"/>
<ellipse cx="13" cy="47" rx="3.6" ry="5.4" fill="#2a3a5a"/>
<ellipse cx="12" cy="45" rx="1.6" ry="2" fill="#fff" opacity=".5"/>
<path d="M8 40 q6 4 3 10 q-2 4 3 8" stroke="#c8bba8" stroke-width="2.2" fill="none" opacity=".75"/>
<circle cx="66" cy="34" r="1.8" fill="#e0483e"/>
<rect x="30" y="58" width="40" height="22" rx="2" fill="#0c1016"/>
<text x="50" y="72" font-family="'Courier Prime',monospace" font-size="6" fill="#5aff9a" text-anchor="middle">KAM 2</text>
</svg>`,
  elizi: `<svg viewBox="0 0 100 100">
<defs><radialGradient id="t1"><stop offset="0" stop-color="#b48cff" stop-opacity=".5"/><stop offset="1" stop-color="#b48cff" stop-opacity="0"/></radialGradient></defs>
<rect width="100" height="100" fill="#141820"/>
<circle cx="50" cy="50" r="46" fill="url(#t1)"/>
<path d="M14 30 L80 22 L86 70 L20 78Z" fill="#c9ced4" opacity=".25"/>
<g fill="none" stroke="#d9b8ff" stroke-width="1.4" opacity=".9">
<path d="M38 74 Q30 60 32 46 L34 30 M42 72 L42 26 M50 70 L52 24 M58 70 L62 30 M64 66 Q70 56 76 52"/>
<path d="M36 74 Q50 82 62 70"/>
</g>
<g stroke="#d9b8ff" stroke-width=".6" opacity=".6">
<path d="M34 50 h6 M34 56 h6 M44 44 h6 M44 50 h6 M54 46 h6 M54 52 h6"/>
</g>
</svg>`,
  kayit: `<svg viewBox="0 0 100 100">
<rect x="8" y="12" width="84" height="64" rx="4" fill="#15181e"/>
<rect x="12" y="16" width="76" height="56" fill="#0b1a14"/>
<g fill="#16301f" stroke="#2a5a3a" stroke-width=".6">
<rect x="14" y="18" width="23" height="16"/><rect x="39" y="18" width="23" height="16"/><rect x="64" y="18" width="22" height="16"/>
<rect x="14" y="36" width="23" height="16"/><rect x="39" y="36" width="23" height="16"/><rect x="64" y="36" width="22" height="16"/>
</g>
<rect x="64" y="36" width="22" height="16" fill="#000"/>
<text x="75" y="46" font-family="'Courier Prime',monospace" font-size="4" fill="#e0483e" text-anchor="middle">YOK</text>
<path d="M14 62 H86" stroke="#2a5a3a" stroke-width="2"/><rect x="40" y="59" width="4" height="6" fill="#5aff9a"/>
<text x="16" y="70" font-family="'Courier Prime',monospace" font-size="4" fill="#5aff9a">KAM 2 · 23:46 – 00:06</text>
<rect x="40" y="76" width="20" height="8" fill="#2a2e34"/><rect x="30" y="84" width="40" height="4" rx="2" fill="#2a2e34"/>
<circle cx="84" cy="20" r="1.6" fill="#e0483e"/>
</svg>`,
  adli: `<svg viewBox="0 0 100 100">
<ellipse cx="50" cy="94" rx="34" ry="3" fill="#000" opacity=".3"/>
<rect x="18" y="10" width="56" height="82" rx="3" fill="#7a5a3a"/>
<rect x="22" y="16" width="48" height="72" fill="#fbf9f3"/>
<rect x="34" y="6" width="24" height="10" rx="2" fill="#a9b0b8"/>
<rect x="22" y="16" width="48" height="8" fill="#2c4a6e"/>
<text x="46" y="21.6" font-family="Oswald" font-size="4.2" fill="#fff" text-anchor="middle" letter-spacing=".5">ADLİ TIP RAPORU</text>
<g fill="none" stroke="#6a7a8a" stroke-width="1"><path d="M30 34 Q28 50 32 66"/><path d="M62 34 Q64 50 60 66"/></g>
<g fill="#7a4a8a" opacity=".55"><ellipse cx="30" cy="44" rx="3" ry="2"/><ellipse cx="31" cy="49" rx="2.6" ry="1.8"/><ellipse cx="62" cy="45" rx="3" ry="2"/><ellipse cx="61" cy="50" rx="2.6" ry="1.8"/></g>
<g font-family="'Courier Prime',monospace" font-size="3.4" fill="#333">
<text x="25" y="74">Sebep: boğulma</text>
<text x="25" y="80" fill="#c0392b">Kollarda tutulma izi</text>
</g>
</svg>`,
  kantin: `<svg viewBox="0 0 100 100">
<ellipse cx="52" cy="92" rx="22" ry="3" fill="#000" opacity=".3"/>
<g transform="rotate(5 50 50)">
<path d="M32 10 L68 10 L68 84 L64 88 L60 84 L56 88 L52 84 L48 88 L44 84 L40 88 L36 84 L32 88Z" fill="#f7f4ec"/>
<g font-family="'Courier Prime',monospace" fill="#2a2a2a">
<text x="50" y="20" font-size="5" text-anchor="middle" font-weight="700">VAPUR KANTİNİ</text>
<text x="50" y="26" font-size="3.2" text-anchor="middle">İç salon</text>
<text x="35" y="38" font-size="3.6">23:58</text>
<path d="M35 42 H65" stroke="#555" stroke-width=".5" stroke-dasharray="1 1"/>
<text x="35" y="50" font-size="3.8">1 ÇAY</text><text x="65" y="50" font-size="3.8" text-anchor="end">20,00</text>
<text x="35" y="62" font-size="4.4" font-weight="700">TOPLAM</text><text x="65" y="62" font-size="4.4" text-anchor="end" font-weight="700">20,00</text>
</g>
<ellipse cx="44" cy="38" rx="9" ry="4" fill="none" stroke="#c0392b" stroke-width="1"/>
</g>
</svg>`,
  arama: `<svg viewBox="0 0 100 100">
<g transform="rotate(-5 50 50)">
<rect x="27" y="6" width="46" height="88" rx="8" fill="#0b0c10"/>
<rect x="30" y="10" width="40" height="80" rx="5" fill="#eef1f5"/>
<text x="33" y="20" font-family="Source Sans 3,sans-serif" font-size="5" font-weight="700" fill="#1d1d1d">Son aramalar</text>
<g font-family="Source Sans 3,sans-serif" font-size="3.6">
<rect x="31" y="26" width="38" height="11" fill="#fde8e6"/>
<text x="34" y="31" font-weight="700" fill="#1d1d1d">Emre Bey</text><text x="34" y="35" fill="#777">Gelen · 2 dk</text><text x="67" y="31" fill="#c0392b" text-anchor="end">23:30</text>
<text x="34" y="44" fill="#1d1d1d">Deniz Hanım</text><text x="34" y="48" fill="#777">Giden · 1 dk</text><text x="67" y="44" fill="#999" text-anchor="end">21:12</text>
<text x="34" y="57" fill="#1d1d1d">Annem</text><text x="34" y="61" fill="#777">Gelen · 6 dk</text><text x="67" y="57" fill="#999" text-anchor="end">19:40</text>
</g>
<path d="M31 39 H69 M31 52 H69" stroke="#d6dbe1" stroke-width=".6"/>
</g>
</svg>`,
  semsiye: `<svg viewBox="0 0 100 100">
<ellipse cx="54" cy="92" rx="30" ry="3" fill="#000" opacity=".3"/>
<path d="M50 18 L50 80 Q50 90 42 90 Q36 90 36 84" stroke="#3a2a1a" stroke-width="3.4" fill="none" stroke-linecap="round"/>
<path d="M50 18 L20 70 Q34 64 42 72 Q48 62 58 70 Q66 62 80 68Z" fill="#20242c"/>
<path d="M50 18 L42 72 M50 18 L58 70" stroke="#3a3f48" stroke-width="1"/>
<path d="M28 58 L34 52" stroke="#9aa2aa" stroke-width="1.4"/>
<rect x="34" y="40" width="30" height="7" rx="1" fill="#c9a24a" transform="rotate(-6 49 43)"/>
<text x="49" y="45.6" font-family="Oswald" font-size="3.6" fill="#20242c" text-anchor="middle" transform="rotate(-6 49 43)">ARAL &amp; KAYA</text>
<path d="M50 18 L46 12 L54 12Z" fill="#9aa2aa"/>
</svg>`,
  turnike: `<svg viewBox="0 0 100 100">
<rect x="12" y="20" width="76" height="50" rx="5" fill="#d6333a"/>
<rect x="12" y="20" width="76" height="50" rx="5" fill="url(#t1)"/>
<defs><linearGradient id="t1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient></defs>
<text x="20" y="34" font-family="Oswald" font-size="8" fill="#fff" font-weight="700">İSTANBULKART</text>
<rect x="20" y="42" width="14" height="10" rx="1.5" fill="#e2c26a"/>
<g transform="rotate(4 60 70)">
<rect x="42" y="50" width="48" height="40" fill="#fbf9f3"/>
<g font-family="'Courier Prime',monospace" font-size="3.6" fill="#333">
<text x="45" y="58" font-weight="700">KART: E. KAYA</text>
<text x="45" y="66">23:41 Karaköy</text><text x="88" y="66" text-anchor="end">GİRİŞ</text>
<text x="45" y="74" fill="#c0392b" font-weight="700">00:09 Kadıköy</text><text x="88" y="74" text-anchor="end" fill="#c0392b">ÇIKIŞ</text>
</g>
</g>
</svg>`,
};
