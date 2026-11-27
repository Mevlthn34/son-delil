// Sahne arka planları (ofis, ara sokak, kafe, kulüp...).

const rand = (
  s => () =>
    (s = (s * 16807) % 2147483647) / 2147483647
)(7);
const seededRandom = seed => {
  let x = seed;
  return () => (x = (x * 16807) % 2147483647) / 2147483647;
};
const polaroid = (
  x,
  y,
  w,
  h,
  label,
  inner,
  rot
) => `<g transform="rotate(${rot} ${x + w / 2} ${y + h / 2})">
<rect x="${x + 2}" y="${y + 3}" width="${w}" height="${h}" fill="#000" opacity=".3"/>
<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f4f0e6"/>
<rect x="${x + 4}" y="${y + 4}" width="${w - 8}" height="${h - 18}" fill="#2a2f38"/>${inner}<text x="${x + w / 2}" y="${y + h - 5}" font-family="'Segoe Script','Bradley Hand','Comic Sans MS',cursive" font-size="8" text-anchor="middle" fill="#222">${label}</text>
<circle cx="${x + w / 2}" cy="${y + 3}" r="3.6" fill="#c0302a"/>
<circle cx="${x + w / 2 - 1}" cy="${y + 2}" r="1.2" fill="#fff" opacity=".6"/>
</g>`;
const nestedIcon = (k, x, y, w, h) =>
  icon(k).replace(
    '<svg viewBox="0 0 100 100">',
    `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 100 100">`
  );
function windows(x, y, w, h, col, n) {
  let s = '';
  for (let i = 0; i < n; i++) {
    if (rand() < 0.55)
      s += `<rect x="${x + rand() * (w - 6)}" y="${y + rand() * (h - 8)}" width="4" height="6" fill="${col}" opacity="${0.4 + rand() * 0.6}"/>`;
  }
  return s;
}
const SCENES = {
  city: () => {
    const r = seededRandom(3);
    const dome = (
        x,
        y,
        w
      ) => `<path d="M${x - w} ${y} Q${x - w} ${y - w * 1.1} ${x} ${y - w * 1.15} Q${x + w} ${y - w * 1.1} ${x + w} ${y}Z"/>
<rect x="${x - 0.8}" y="${y - w * 1.15 - 6}" width="1.6" height="6"/>`,
      min = (x, y, h) => `<rect x="${x - 1.8}" y="${y - h}" width="3.6" height="${h}"/>
<path d="M${x - 2.4} ${y - h} L${x} ${y - h - 9} L${x + 2.4} ${y - h}Z"/>
<rect x="${x - 3}" y="${y - h * 0.7}" width="6" height="1.6"/>`;
    return `<svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
<defs>
 <linearGradient id="ctS" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#04081a"/>
<stop offset=".55" stop-color="#14204a"/>
<stop offset="1" stop-color="#3a3560"/>
</linearGradient>
 <radialGradient id="ctM">
<stop offset="0" stop-color="#fff6dd" stop-opacity=".8"/>
<stop offset="1" stop-color="#fff6dd" stop-opacity="0"/>
</radialGradient>
 <linearGradient id="ctW" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#1a2548"/>
<stop offset="1" stop-color="#050916"/>
</linearGradient>
</defs>
 <rect width="360" height="640" fill="url(#ctS)"/>
 ${[...Array(60)]
   .map(
     () => `<circle cx="${r() * 360}" cy="${r() * 300}" r="${0.4 + r() * 0.9}" fill="#e8eeff">
<animate attributeName="opacity" values="${0.2 + r() * 0.3};${0.7 + r() * 0.3};${0.2 + r() * 0.3}" dur="${2 + r() * 4}s" repeatCount="indefinite"/>
</circle>`
   )
   .join('')}
 <circle cx="282" cy="110" r="70" fill="url(#ctM)" opacity=".4"/>
<circle cx="282" cy="110" r="21" fill="#f6eed6"/>
<circle cx="276" cy="104" r="4" fill="#e2d8bc" opacity=".6"/>
<circle cx="289" cy="116" r="3" fill="#e2d8bc" opacity=".5"/>
 <g fill="#1a2244">
<path d="M0 392 L0 380 L40 376 L60 384 L110 380 L150 386 L200 378 L260 384 L320 376 L360 382 L360 392Z"/>
</g>
 <g>
<path d="M250 388 L360 372" stroke="#2a3460" stroke-width="2"/>
<rect x="276" y="340" width="3" height="46" fill="#2a3460"/>
<rect x="338" y="330" width="3" height="48" fill="#2a3460"/>
<path d="M277 342 Q308 372 339 332 M250 384 Q264 360 277 342" stroke="#2a3460" stroke-width=".8" fill="none"/>${[
      ...Array(14),
    ]
      .map(
        (_, i) => `<circle cx="${252 + i * 8}" cy="${387 - i * 1.1}" r=".9" fill="#ffd27a">
<animate attributeName="opacity" values=".3;1;.3" dur="2s" begin="${i * 0.14}s" repeatCount="indefinite"/>
</circle>`
      )
      .join('')}</g>
 <g fill="#0d142e">${dome(60, 404, 22)}${dome(30, 406, 12)}${dome(92, 406, 12)}${min(26, 404, 52)}${min(96, 404, 52)}${min(14, 406, 38)}${min(108, 406, 38)}<rect x="0" y="400" width="130" height="16"/>${dome(150, 410, 14)}${min(132, 410, 36)}<rect x="130" y="406" width="40" height="12"/>
</g>
 <g fill="#0a1026">
<path d="M170 420 L170 404 L190 404 L190 392 L208 392 L208 398 L222 398 L222 380 L232 380 L232 420Z"/>
<rect x="238" y="338" width="20" height="82"/>
<rect x="234" y="332" width="28" height="8"/>
<path d="M234 332 L248 300 L262 332Z"/>
<rect x="247" y="294" width="2" height="8"/>
<path d="M262 420 L262 396 L284 396 L284 386 L304 386 L304 400 L330 400 L330 392 L360 392 L360 420Z"/>
</g>
 <ellipse cx="248" cy="350" rx="24" ry="40" fill="#ffcf8a" opacity=".07"/>${[0, 1, 2, 3].map(i => `<rect x="${239 + i * 5}" y="335" width="2.4" height="3.4" fill="#ffd27a"/>`).join('')}<rect x="245" y="358" width="6" height="9" rx="3" fill="#ffd27a" opacity=".5"/>
 <g>${windows(170, 382, 190, 36, '#ffcf7a', 50)}${windows(0, 402, 170, 16, '#ffcf7a', 24)}</g>
 <rect y="418" width="360" height="222" fill="url(#ctW)"/>
 ${[...Array(34)]
   .map(() => {
     const x = r() * 360,
       w = 4 + r() * 14;
     return `<rect x="${x}" y="${424 + r() * 110}" width="${w}" height="1.4" fill="#ffcf7a" opacity="0">
<animate attributeName="opacity" values="0;${0.2 + r() * 0.4};0" dur="${1.5 + r() * 2.5}s" begin="${r() * 3}s" repeatCount="indefinite"/>
</rect>`;
   })
   .join('')}
 ${[...Array(10)]
   .map(
     (
       _,
       i
     ) => `<rect x="${272 - i * 1.2}" y="${430 + i * 16}" width="${20 + i * 3}" height="2" fill="#f6eed6" opacity="${0.35 - i * 0.03}">
<animate attributeName="x" values="${272 - i * 1.6};${268 - i * 1.6};${272 - i * 1.6}" dur="${2 + i * 0.3}s" repeatCount="indefinite"/>
</rect>`
   )
   .join('')}
 <g>
<animateTransform attributeName="transform" type="translate" values="-120 0;420 0" dur="40s" repeatCount="indefinite"/>
<path d="M0 470 L64 470 L58 482 L6 482Z" fill="#0c1020"/>
<rect x="10" y="458" width="44" height="12" fill="#e9e4d6"/>
<rect x="20" y="450" width="24" height="8" fill="#e9e4d6"/>
<rect x="28" y="442" width="5" height="9" fill="#c0392b"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${13 + i * 7}" y="462" width="4" height="4" fill="#ffd27a"/>`).join('')}<path d="M0 484 L70 484" stroke="#ffd27a" stroke-opacity=".25" stroke-width="2"/>
</g>
 <path d="M150 300 q4 -3 8 0 q4 -3 8 0" stroke="#c9d2e8" stroke-width="1" fill="none" opacity=".5">
<animateTransform attributeName="transform" type="translate" values="0 0;40 -10;0 0" dur="12s" repeatCount="indefinite"/>
</path>
</svg>`;
  },
  office: () => {
    const r = seededRandom(5);
    return `<svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
<defs>
 <linearGradient id="ofW" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#151c27"/>
<stop offset="1" stop-color="#232c3a"/>
</linearGradient>
 <linearGradient id="ofS" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#050913"/>
<stop offset="1" stop-color="#1c2748"/>
</linearGradient>
 <radialGradient id="ofL" cx=".78" cy=".64" r=".45">
<stop offset="0" stop-color="#ffcf7a" stop-opacity=".42"/>
<stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/>
</radialGradient>
 <linearGradient id="ofD" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#5a3e2a"/>
<stop offset="1" stop-color="#24180f"/>
</linearGradient>
 <radialGradient id="ofV" cx=".5" cy=".45" r=".75">
<stop offset=".55" stop-color="#000" stop-opacity="0"/>
<stop offset="1" stop-color="#000" stop-opacity=".65"/>
</radialGradient>
 <clipPath id="ofC">
<rect x="30" y="70" width="168" height="252"/>
</clipPath>
<filter id="ofB">
<feGaussianBlur stdDeviation="1.6"/>
</filter>
</defs>
 <rect width="360" height="640" fill="url(#ofW)"/>
 <g clip-path="url(#ofC)">
<rect x="30" y="70" width="168" height="252" fill="url(#ofS)"/>
<circle cx="160" cy="110" r="12" fill="#f2ecd6" opacity=".8"/>
<circle cx="160" cy="110" r="30" fill="#f2ecd6" opacity=".08"/>
  <path d="M30 250 L44 240 L44 220 L60 220 L60 236 L78 236 L78 214 L84 206 L90 214 L90 236 L110 232 L110 248 L130 244 L130 226 L148 226 L148 250 L170 246 L170 232 L198 232 L198 322 L30 322Z" fill="#0b1226"/>
  <rect x="120" y="182" width="12" height="60" fill="#0e1630"/>
<path d="M117 184 L126 160 L135 184Z" fill="#0e1630"/>
<rect x="117" y="182" width="18" height="5" fill="#141d3a"/>${[0, 1, 2].map(i => `<rect x="${120 + i * 4}" y="184" width="2" height="2.6" fill="#ffcf7a"/>`).join('')}
  ${windows(30, 236, 168, 86, '#ffcf7a', 70)}
  <path d="M30 286 L198 286" stroke="#ffcf7a" stroke-width=".6" opacity=".3"/>
  ${[...Array(40)]
    .map(() => {
      const x = 32 + r() * 164,
        yy = 72 + r() * 248,
        rr = 0.8 + r() * 1.6;
      return `<ellipse cx="${x}" cy="${yy}" rx="${rr}" ry="${rr * 1.3}" fill="#9fb6d8" opacity=".25"/>
<circle cx="${x - rr * 0.3}" cy="${yy - rr * 0.4}" r="${rr * 0.35}" fill="#fff" opacity=".5"/>`;
    })
    .join('')}
  <g class="rn" style="animation-duration:1.6s">${[...Array(12)].map(() => `<path d="M${32 + r() * 164} ${70 + r() * 240} q-1 10 0 18" stroke="#9fb6d8" stroke-width=".9" opacity=".35" fill="none"/>`).join('')}</g>
  ${[...Array(9)]
    .map(
      (_, i) => `<rect x="30" y="${70 + i * 9.5}" width="168" height="7" fill="#3a4454"/>
<rect x="30" y="${70 + i * 9.5}" width="168" height="1.4" fill="#5a6474"/>`
    )
    .join('')}</g>
 <rect x="24" y="64" width="180" height="264" fill="none" stroke="#2e3644" stroke-width="8"/>
<path d="M114 64 L114 328 M24 196 L204 196" stroke="#2e3644" stroke-width="4"/>
<rect x="18" y="326" width="192" height="8" fill="#3a4454"/>
 <path d="M190 154 L190 214" stroke="#9aa4b2" stroke-width="1"/>
<circle cx="190" cy="216" r="2.4" fill="#9aa4b2"/>
 <g>
<circle cx="300" cy="96" r="22" fill="#e9e4d6" stroke="#2a2f36" stroke-width="3.4"/>${[...Array(12)].map((_, i) => `<path d="M${300 + Math.sin((i * Math.PI) / 6) * 18} ${96 - Math.cos((i * Math.PI) / 6) * 18} L${300 + Math.sin((i * Math.PI) / 6) * 15.5} ${96 - Math.cos((i * Math.PI) / 6) * 15.5}" stroke="#333" stroke-width="${i % 3 ? 1 : 2}"/>`).join('')}<path d="M300 96 L311 89" stroke="#1a1d22" stroke-width="2.6" stroke-linecap="round"/>
<path d="M300 96 L300 79" stroke="#1a1d22" stroke-width="1.8" stroke-linecap="round"/>
<path class="tick" d="M300 96 L290 108" stroke="#c0392b" stroke-width="1" style="transform-origin:300px 96px"/>
</g>
 <g>
<rect x="232" y="138" width="70" height="52" fill="#6a5034"/>
<rect x="236" y="142" width="62" height="44" fill="#f2ecdc"/>
<text x="267" y="156" font-family="Oswald" font-size="5.6" text-anchor="middle" fill="#2a2a2a" letter-spacing="1">ÜSTÜN BAŞARI</text>
<path d="M246 164 H288 M250 170 H284" stroke="#9a8a6a" stroke-width="1"/>
<circle cx="267" cy="179" r="4" fill="#c9a24a"/>
</g>
 <g>
<rect x="236" y="230" width="96" height="190" rx="2" fill="#4a525e"/>${[0, 1, 2]
      .map(
        i => `<rect x="240" y="${236 + i * 60}" width="88" height="54" rx="2" fill="#5a636f"/>
<rect x="270" y="${244 + i * 60}" width="28" height="9" fill="#e9e4d6"/>
<rect x="274" y="${258 + i * 60}" width="20" height="5" rx="2" fill="#2a2f36"/>`
      )
      .join('')}
  <rect x="244" y="212" width="52" height="18" fill="#d9c391"/>
<rect x="248" y="206" width="46" height="8" fill="#e9dcb4"/>
<rect x="250" y="200" width="40" height="7" fill="#d2bb86"/>
  <path d="M312 230 L306 196 M316 230 L318 190 M320 230 L328 200" stroke="#3e7a3a" stroke-width="5" stroke-linecap="round"/>
<rect x="304" y="218" width="22" height="14" rx="2" fill="#7a4a2a"/>
</g>
 <rect width="360" height="640" fill="url(#ofL)"/>
 <path d="M-20 430 L380 430 L380 640 L-20 640Z" fill="url(#ofD)"/>
<rect y="424" width="360" height="10" fill="#6a4a32"/>
<rect y="432" width="360" height="3" fill="#20150c"/>
 <g>
<path d="M30 424 L150 424 L144 404 L36 404Z" fill="#2a2e36"/>
<rect x="40" y="330" width="104" height="76" rx="3" fill="#121418"/>
<rect x="45" y="335" width="94" height="64" fill="#1e3550"/>
<rect x="45" y="335" width="94" height="9" fill="#2c4a6e"/>
<rect x="50" y="350" width="40" height="44" fill="#3a5878"/>
<rect x="94" y="350" width="40" height="5" fill="#a8c4e0" opacity=".6"/>
<rect x="94" y="360" width="34" height="3" fill="#a8c4e0" opacity=".35"/>
<rect x="94" y="367" width="38" height="3" fill="#a8c4e0" opacity=".35"/>
<rect x="86" y="406" width="12" height="18" fill="#1a1c20"/>
<ellipse cx="92" cy="380" rx="70" ry="50" fill="#5a8ad6" opacity=".08" filter="url(#ofB)"/>
</g>
 <g>
<path d="M266 392 Q290 372 314 392Z" fill="#1f5a3a"/>
<path d="M266 392 L314 392" stroke="#c9a24a" stroke-width="2"/>
<ellipse cx="290" cy="394" rx="20" ry="3" fill="#ffe7b0"/>
<path d="M290 372 L290 360 M290 360 L304 356" stroke="#c9a24a" stroke-width="3"/>
<rect x="286" y="392" width="8" height="30" fill="#c9a24a"/>
<ellipse cx="290" cy="424" rx="16" ry="4" fill="#c9a24a"/>
<path d="M266 394 L224 470 L360 470 L314 394Z" fill="#ffe2a0" opacity=".12"/>
</g>
 <g transform="rotate(-5 200 440)">
<rect x="162" y="430" width="78" height="24" fill="#d9c391"/>
<rect x="166" y="426" width="70" height="6" fill="#f2ecdc"/>
<rect x="162" y="430" width="30" height="5" fill="#c9b07a"/>
</g>
 <g>
<path d="M250 428 L266 428 L264 448 L252 448Z" fill="#e9e4d6"/>
<path d="M266 432 q7 2 0 10" stroke="#e9e4d6" stroke-width="2.6" fill="none"/>
<ellipse cx="258" cy="428" rx="8" ry="2" fill="#3b2414"/>
<g class="stm">
<path d="M258 422 q-3 -7 0 -12 q3 -5 0 -10" stroke="#fff" stroke-opacity=".3" stroke-width="1.8" fill="none"/>
</g>
</g>
 <rect width="360" height="640" fill="url(#ofV)"/>
</svg>`;
  },
  alley: () => {
    const r = seededRandom(41);
    let cob = '',
      y = 300,
      h = 5;
    for (let row = 0; row < 30 && y < 640; row++) {
      const t = (y - 300) / 340,
        w = 9 + t * 40;
      let x = (-(row % 2) * w) / 2 - r() * 4;
      while (x < 360) {
        const ww = w * (0.85 + r() * 0.3),
          c = ['#1a2134', '#1f273b', '#232b41', '#1c2438', '#262f47'][Math.floor(r() * 5)];
        cob += `<rect x="${x + 0.8}" y="${y + 0.6}" width="${ww - 1.6}" height="${h - 1.2}" rx="${h * 0.42}" fill="${c}"/>
<path d="M${x + 2.5} ${y + 1.2} h${ww - 5}" stroke="#7d8db0" stroke-opacity="${0.1 + r() * 0.22}" stroke-width="${0.5 + t * 0.9}"/>`;
        x += ww;
      }
      y += h;
      h *= 1.11;
    }
    let blocks = '';
    for (let i = 0; i < 15; i++) {
      const yl = 24 + i * 25,
        yr = 18 + i * 19;
      blocks += `<path d="M0 ${yl} L${120 + i * 0.7} ${yr}" stroke="#1a1620" stroke-width="1.6"/>
<path d="M360 ${yl} L${240 - i * 0.7} ${yr}" stroke="#1a1620" stroke-width="1.6"/>`;
      for (let j = 0; j < 3; j++) {
        const xx = 10 + j * 38 + (i % 2) * 18;
        blocks += `<path d="M${xx} ${yl - ((yl - yr) * xx) / 120 - 24} l0 24" stroke="#1a1620" stroke-width="1.2" opacity=".8"/>
<path d="M${360 - xx} ${yl - ((yl - yr) * xx) / 120 - 24} l0 24" stroke="#1a1620" stroke-width="1.2" opacity=".8"/>`;
      }
    }
    return `<svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
<defs>
 <linearGradient id="alS" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#070b18"/>
<stop offset="1" stop-color="#1f2a4a"/>
</linearGradient>
 <linearGradient id="alL" x1="0" y1="0" x2="1" y2="0">
<stop offset="0" stop-color="#1f1b25"/>
<stop offset="1" stop-color="#3a3240"/>
</linearGradient>
 <linearGradient id="alR" x1="1" y1="0" x2="0" y2="0">
<stop offset="0" stop-color="#1d1a24"/>
<stop offset="1" stop-color="#2e2836"/>
</linearGradient>
 <radialGradient id="alG" cx=".73" cy=".17" r=".55">
<stop offset="0" stop-color="#ffc56b" stop-opacity=".5"/>
<stop offset=".4" stop-color="#ffb04a" stop-opacity=".12"/>
<stop offset="1" stop-color="#ffb04a" stop-opacity="0"/>
</radialGradient>
 <radialGradient id="alP" cx=".5" cy=".5" r=".5">
<stop offset="0" stop-color="#ffc56b" stop-opacity=".35"/>
<stop offset="1" stop-color="#4a5a8a" stop-opacity=".1"/>
</radialGradient>
 <radialGradient id="alV" cx=".5" cy=".55" r=".75">
<stop offset=".5" stop-color="#000" stop-opacity="0"/>
<stop offset="1" stop-color="#000" stop-opacity=".7"/>
</radialGradient>
 <linearGradient id="alC" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#ffd48a" stop-opacity=".22"/>
<stop offset="1" stop-color="#ffd48a" stop-opacity="0"/>
</linearGradient>
 <clipPath id="alF">
<path d="M0 390 L130 300 L230 300 L360 390 L360 640 L0 640Z"/>
</clipPath>
<filter id="alB">
<feGaussianBlur stdDeviation="2"/>
</filter>
</defs>
 <rect width="360" height="640" fill="#0b1020"/>
<path d="M116 0 L244 0 L232 300 L128 300Z" fill="url(#alS)"/>
 ${[...Array(18)].map(() => `<circle cx="${122 + r() * 116}" cy="${r() * 150}" r="${0.4 + r() * 0.7}" fill="#dfe6ff" opacity="${0.3 + r() * 0.5}"/>`).join('')}
 <g>
<ellipse cx="180" cy="200" rx="34" ry="60" fill="#ffcf8a" opacity=".08" filter="url(#alB)"/>
<rect x="171" y="190" width="18" height="110" fill="#2a2a3a"/>
<rect x="166" y="182" width="28" height="10" fill="#33334a"/>
<path d="M166 182 L180 146 L194 182Z" fill="#20202e"/>
<rect x="179" y="140" width="2" height="8" fill="#20202e"/>
  ${[0, 1, 2, 3].map(i => `<rect x="${170 + i * 6}" y="185" width="2.6" height="4" fill="#ffcf7a" opacity=".8"/>`).join('')}<rect x="177" y="214" width="6" height="9" rx="3" fill="#ffcf7a" opacity=".5"/>
<rect x="177" y="244" width="6" height="9" rx="3" fill="#ffcf7a" opacity=".35"/>
  <path d="M128 300 L128 262 L146 262 L146 250 L162 250 L162 300 M198 300 L198 256 L214 256 L214 270 L232 270 L232 300Z" fill="#141a2c"/>${[...Array(10)].map(() => `<rect x="${130 + r() * 100}" y="${258 + r() * 36}" width="2.4" height="3.4" fill="#ffcf7a" opacity="${0.3 + r() * 0.6}"/>`).join('')}</g>
 <g class="lmp" style="transform-origin:180px 40px">
<path d="M112 34 Q180 66 248 44" stroke="#0a0a10" stroke-width="1" fill="none"/>
<path d="M140 48 l10 0 l2 18 l-14 0Z" fill="#3a2a3a"/>
<path d="M170 54 l16 -1 l3 14 l-4 -3 l-3 10 l-6 0 l-3 -10 l-4 3Z" fill="#26334a"/>
<path d="M210 52 l12 -1 l0 14 l-12 0Z" fill="#4a2a2a"/>
</g>
 <path d="M0 0 L120 0 L130 300 L0 390Z" fill="url(#alL)"/>
<path d="M360 0 L240 0 L230 300 L360 390Z" fill="url(#alR)"/>${blocks}
 <path d="M100 0 L104 300" stroke="#15121a" stroke-width="5"/>
<path d="M100 0 L104 300" stroke="#4a4652" stroke-width="1" opacity=".5"/>
<path d="M104 300 Q106 320 118 326" stroke="#15121a" stroke-width="5" fill="none"/>
 <g>
<path d="M24 104 L68 112 L68 168 L24 168Z" fill="#ffcf7a" opacity=".62"/>
<path d="M30 108 Q38 140 34 166 L24 166 L24 104Z M62 112 Q56 140 62 168 L68 168 L68 112Z" fill="#7a2a1a" opacity=".55"/>
<path d="M46 108 L46 168 M24 136 L68 140" stroke="#2a1f1a" stroke-width="2.4"/>
<path d="M20 168 L72 170 L72 174 L20 172Z" fill="#4a4048"/>
  <path d="M8 102 L22 104 L22 170 L8 172Z M70 112 L84 115 L84 172 L70 170Z" fill="#2a3a2e"/>${[0, 1, 2, 3, 4].map(i => `<path d="M9 ${110 + i * 12} L21 ${111 + i * 12} M71 ${120 + i * 10} L83 ${122 + i * 10}" stroke="#1a261e" stroke-width="1.4"/>`).join('')}
  <g transform="translate(52 168)">
<path d="M-7 0 Q-8 -10 -4 -14 L-5 -19 L-2 -16 L2 -16 L5 -19 L4 -14 Q8 -10 7 0Z" fill="#0a0a0f"/>
<circle cx="-2" cy="-14" r=".9" fill="#d8f06a"/>
<circle cx="2" cy="-14" r=".9" fill="#d8f06a"/>
<path class="tail" d="M6 -1 Q14 0 13 -9" stroke="#0a0a0f" stroke-width="2.4" fill="none" stroke-linecap="round"/>
</g>
</g>
 <g>
<path d="M22 206 L64 212 L64 258 L22 260Z" fill="#0c1222"/>
<path d="M22 206 L64 212 L42 236Z" fill="#fff" opacity=".04"/>
<path d="M18 260 L68 258 L68 264 L18 266Z" fill="#4a4048"/>
<rect x="28" y="250" width="12" height="9" fill="#7a4a2a"/>
<circle cx="31" cy="248" r="3.4" fill="#b8302a"/>
<circle cx="36" cy="246" r="3" fill="#d04034"/>
<rect x="46" y="251" width="11" height="8" fill="#7a4a2a"/>
<circle cx="51" cy="248" r="3.4" fill="#c0362e"/>
</g>
 <g>
<path d="M292 90 L328 82 L328 138 L292 140Z" fill="#0c1222"/>${[0, 1, 2, 3].map(i => `<path d="M${297 + i * 8} ${89 - i * 1.8} L${297 + i * 8} ${139}" stroke="#2a2630" stroke-width="2"/>`).join('')}<path d="M288 140 L332 138 L332 144 L288 146Z" fill="#4a4048"/>
</g>
 <g transform="translate(300 198)">
<path d="M-20 -30 L22 -36 L22 28 L-20 30Z" fill="#c9bb98" opacity=".7"/>
<path d="M-16 -24 L18 -29 L18 2 L-16 4Z" fill="#7a2a3a" opacity=".7"/>
<text x="1" y="-6" font-family="Oswald" font-size="7" fill="#f2e6c8" text-anchor="middle" transform="skewY(-8)" opacity=".85">KONSER</text>
<path d="M-14 12 L16 9 M-14 18 L10 16" stroke="#4a3a2a" stroke-width="1.4" opacity=".6"/>
<path d="M8 28 L22 14 L22 28Z" fill="#2e2836"/>
<path d="M-20 30 l6 -8 l4 8" fill="#2e2836"/>
</g>
 <g>
<path d="M300 92 Q280 84 266 96" stroke="#15151c" stroke-width="3" fill="none"/>
<ellipse cx="262" cy="118" rx="40" ry="40" fill="#ffd48a" opacity=".18" filter="url(#alB)"/>
<path d="M252 98 L272 98 L276 104 L248 104Z" fill="#15151c"/>
<path d="M250 104 L274 104 L270 128 L254 128Z" fill="#ffe2a8"/>
<path d="M262 104 L262 128 M250 116 L274 116" stroke="#2a2420" stroke-width="1"/>
<path d="M252 128 L272 128 L268 134 L256 134Z" fill="#15151c"/>
<path d="M262 92 L262 98" stroke="#15151c" stroke-width="2"/>
</g>
 <path d="M252 134 L190 640 L360 640 L360 420 L272 134Z" fill="url(#alC)"/>
 <g clip-path="url(#alF)">
<rect y="290" width="360" height="350" fill="#141a2b"/>${cob}
  <ellipse cx="268" cy="580" rx="70" ry="14" fill="url(#alP)"/>
<rect x="262" y="540" width="10" height="60" fill="#ffd48a" opacity=".12" filter="url(#alB)"/>
<ellipse cx="96" cy="512" rx="44" ry="8" fill="#3a4a72" opacity=".35"/>
<ellipse cx="200" cy="430" rx="30" ry="5" fill="#3a4a72" opacity=".3"/>
  <path d="M120 300 L120 640" stroke="#0e1422" stroke-width="0"/>
</g>
 <path d="M0 390 L130 300 L230 300 L360 390" fill="none" stroke="#0a0d16" stroke-width="3"/>
 <g transform="translate(-16 -14) rotate(-4 160 470)" fill="none" stroke="#e9ecf2" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" opacity=".85">
<circle cx="86" cy="456" r="14"/>
<path d="M100 452 L118 446 L150 440 Q160 424 176 416 L184 424 L168 440 L198 450 L238 444 L242 456 L202 464 L232 484 L224 494 L188 476 L160 482 Q128 490 112 478 L100 464"/>
</g>
 <path d="M-10 300 L370 352" stroke="#000" stroke-width="18" opacity=".25" transform="translate(0 4)"/>
<path d="M-10 300 L370 350" stroke="#f2cd2c" stroke-width="16"/>
<text x="40" y="326" fill="#1a1a1a" font-family="Oswald,sans-serif" font-size="11" font-weight="700" transform="rotate(7.5 180 325)" letter-spacing="2">POLİS · GİRMEYİNİZ · POLİS · GİRMEYİNİZ · POLİS</text>
<path d="M-10 293 L370 343" stroke="#fff" stroke-opacity=".2" stroke-width="1"/>
 <g transform="translate(40 400)">
<ellipse cx="0" cy="16" rx="18" ry="4" fill="#000" opacity=".4"/>
<path d="M-14 -18 L14 -18 L12 16 L-12 16Z" fill="#3a4a44"/>${[-8, -2, 4, 10].map(x => `<path d="M${x} -14 L${x * 0.9} 12" stroke="#2a3632" stroke-width="2"/>`).join('')}<rect x="-16" y="-23" width="32" height="6" rx="2" fill="#4a5a54"/>
<path d="M-8 -24 L-2 -32 L8 -27 L4 -23Z" fill="#c8c2b0"/>
<path d="M-6 -27 h8" stroke="#888" stroke-width=".6"/>
</g>
 <g transform="translate(112 467) rotate(-62)">
<rect x="-4.5" y="-13" width="9" height="24" rx="3.5" fill="rgba(170,200,225,.45)" stroke="rgba(220,235,250,.5)" stroke-width=".6"/>
<rect x="-4.5" y="-4" width="9" height="6" fill="#4a7ab0" opacity=".6"/>
<rect x="-2.4" y="-17" width="4.8" height="5" rx="1" fill="#2a5aa0"/>
</g>
 <g transform="translate(119 602)">
<path d="M-26 -8 L26 -8 L28 9 L-28 9Z" fill="#0c0f17"/>${[-20, -12, -4, 4, 12, 20].map(x => `<path d="M${x} -6 L${x * 1.06} 7" stroke="#30384d" stroke-width="2.4"/>`).join('')}<path d="M-26 -8 L26 -8" stroke="#3d4660" stroke-width="1.4"/>
<g class="rn" style="animation-duration:1.4s">
<path d="M-10 -14 q4 4 0 8 M8 -16 q-3 5 0 9" stroke="#8aa6c8" stroke-width=".8" fill="none" opacity=".5"/>
</g>
</g>
 <g transform="translate(66 518) rotate(-68)">
<ellipse cx="10" cy="4" rx="18" ry="7" fill="#5a3a1a" opacity=".35"/>
<rect x="-6" y="-16" width="12" height="30" rx="3.5" fill="#8a2f2a"/>
<rect x="-6" y="-16" width="3" height="30" rx="1.5" fill="#fff" opacity=".18"/>
<rect x="-6" y="-8" width="12" height="2.6" fill="#b8bec6"/>
<rect x="-5" y="-22" width="10" height="7" rx="1.5" fill="#9aa2aa"/>
<rect x="-4.6" y="-21" width="2" height="5" fill="#fff" opacity=".4"/>
</g>
 <g transform="translate(230 482) rotate(-24)">
<ellipse cx="0" cy="3" rx="16" ry="22" fill="#5a7ad8" opacity=".12" filter="url(#alB)"/>
<rect x="-9.5" y="-16" width="19" height="32" rx="3.4" fill="#0b0c10"/>
<rect x="-8" y="-14" width="16" height="28" rx="2.4" fill="#22304e"/>
<path d="M3 6 L-2 0 M3 6 L6 -3 M3 6 L-5 10 M3 6 L5 12 M-2 0 L-6 -4" stroke="#cfd8ec" stroke-width=".6"/>
<text x="0" y="-5" text-anchor="middle" font-size="4.4" fill="#e9eef8" font-family="Source Sans 3,sans-serif">01:12</text>
</g>
 ${[
   [168, 604, 1.2],
   [188, 578, 1.08],
   [174, 552, 0.96],
   [190, 528, 0.86],
 ]
   .map(
     ([x, yy, k], i) => `<g transform="translate(${x} ${yy}) rotate(${i % 2 ? 14 : 6}) scale(${k})">
<path d="M-5 -9 Q-6 -14 0 -14.5 Q6 -14 5 -9 L4.5 -1 Q4 2 0 2 Q-4 2 -4.5 -1Z" fill="#0a0e18"/>
<path d="M-4 4 Q0 3 4 4 L4 10 Q0 12 -4 10Z" fill="#0a0e18"/>
<path d="M-4 -11 h8 M-4 -7 h8 M-4 -3 h8 M-3 6 h6" stroke="#2a3450" stroke-width="1"/>
<path d="M-4.5 -12 Q-4 -14 -1 -14" stroke="#9fb6d8" stroke-width=".6" fill="none" opacity=".6"/>
</g>`
   )
   .join('')}
 <g transform="translate(300 520) rotate(14)">
<path d="M-13 -9 L-4 -11 L4 -8 L13 -10 L12 2 L14 9 L2 11 L-6 8 L-13 10 L-11 0Z" fill="#e9e3d2"/>
<path d="M-4 -11 L-6 8 M4 -8 L2 11" stroke="#bdb5a0" stroke-width=".8"/>
<path d="M-10 -4 h7 M-10 0 h6 M5 -3 h6 M5 1 h5 M-9 5 h8" stroke="#8a8478" stroke-width=".8"/>
<path d="M-13 10 L14 9" stroke="#000" stroke-opacity=".3" stroke-width="2" transform="translate(0 1)"/>
</g>
 <rect width="360" height="640" fill="url(#alG)"/>
 <rect width="360" height="640" opacity=".07">
<animate attributeName="fill" values="#ff3030;#ff3030;#3060ff;#3060ff;#ff3030" keyTimes="0;.45;.5;.95;1" dur="1.2s" repeatCount="indefinite"/>
</rect>
 <rect width="360" height="640" fill="url(#alV)"/>
</svg>`;
  },
  board: () => {
    const r = seededRandom(77);
    return `<svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
<defs>
 <linearGradient id="bdW" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#1b222e"/>
<stop offset="1" stop-color="#262f3d"/>
</linearGradient>
 <radialGradient id="bdC" cx=".5" cy=".45" r=".7">
<stop offset="0" stop-color="#b48b5c"/>
<stop offset="1" stop-color="#8a6640"/>
</radialGradient>
 <linearGradient id="bdD" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#5a3e2a"/>
<stop offset="1" stop-color="#2e1f14"/>
</linearGradient>
 <radialGradient id="bdV" cx=".5" cy=".45" r=".75">
<stop offset=".55" stop-color="#000" stop-opacity="0"/>
<stop offset="1" stop-color="#000" stop-opacity=".6"/>
</radialGradient>
</defs>
 <rect width="360" height="640" fill="url(#bdW)"/>
 <rect x="16" y="66" width="328" height="366" rx="4" fill="#4a3624"/>
<rect x="24" y="74" width="312" height="350" fill="url(#bdC)"/>
 ${[...Array(260)].map(() => `<circle cx="${26 + r() * 308}" cy="${76 + r() * 346}" r="${0.5 + r() * 1.1}" fill="${r() < 0.5 ? '#7a5a38' : '#c9a070'}" opacity=".5"/>`).join('')}
 <g transform="rotate(-2 80 128)">
<rect x="34" y="88" width="92" height="78" fill="#e9e1c8"/>
<path d="M34 140 Q70 128 126 146 L126 156 Q70 140 34 152Z" fill="#7aa0c0" opacity=".7"/>${[...Array(9)].map(() => `<path d="M${34 + r() * 92} 88 L${34 + r() * 92} 166" stroke="#c9bfa0" stroke-width="1"/>`).join('')}${[...Array(6)].map(() => `<path d="M34 ${88 + r() * 78} L126 ${88 + r() * 78}" stroke="#c9bfa0" stroke-width="1"/>`).join('')}<circle cx="92" cy="120" r="9" fill="none" stroke="#c0302a" stroke-width="2"/>
<text x="92" y="106" font-size="6" font-family="Oswald" fill="#7a1f1a" text-anchor="middle">GALATA</text>
<circle cx="80" cy="91" r="3" fill="#2a6ac0"/>
</g>
 ${polaroid(
   146,
   86,
   78,
   96,
   'Leyla Demir (34)',
   `<rect x="150" y="90" width="70" height="78" fill="#55657a"/>
<path d="M162 168 Q164 140 185 138 Q206 140 208 168Z" fill="#3a2a3a"/>
<path d="M168 126 Q166 98 185 96 Q204 98 202 126 Q206 146 196 150 L174 150 Q164 146 168 126Z" fill="#2a1a14"/>
<ellipse cx="185" cy="122" rx="13" ry="16" fill="#e2b79a"/>
<path d="M172 116 Q180 102 198 112 Q192 104 185 104 Q174 104 172 116Z" fill="#2a1a14"/>
<circle cx="180" cy="122" r="1.4" fill="#222"/>
<circle cx="190" cy="122" r="1.4" fill="#222"/>
<path d="M181 131 Q185 133 189 131" stroke="#8a4a3a" stroke-width="1" fill="none"/>`,
   1.5
 )}
 <g transform="rotate(5 270 108)">
<rect x="244" y="86" width="52" height="46" fill="#f2d65a"/>
<rect x="244" y="86" width="52" height="8" fill="#e6c640"/>
<text x="270" y="110" font-family="'Segoe Script','Bradley Hand','Comic Sans MS',cursive" font-size="10" text-anchor="middle" fill="#2a2a2a">00:40 ?</text>
<path d="M254 118 Q270 122 288 116" stroke="#c0302a" stroke-width="1.2" fill="none"/>
</g>
 <g transform="rotate(-6 296 168)">
<rect x="268" y="146" width="56" height="44" fill="#f4a6b8"/>
<text x="296" y="164" font-family="'Segoe Script','Bradley Hand','Comic Sans MS',cursive" font-size="7.4" text-anchor="middle" fill="#2a2a2a">Termos</text>
<text x="296" y="176" font-family="'Segoe Script','Bradley Hand','Comic Sans MS',cursive" font-size="7.4" text-anchor="middle" fill="#2a2a2a">kimin?</text>
</g>
 <g id="pins">${[
   [52, 236, 'Telefon', 'tel', -4],
   [194, 246, 'Termos', 'termos', 4],
   [84, 326, 'Ayak izi', 'iz', -3],
   [234, 336, 'Fiş', 'fis', 5],
 ]
   .map(([x, yy, t, k, ro]) =>
     polaroid(
       x,
       yy,
       72,
       78,
       t,
       `<rect x="${x + 4}" y="${yy + 4}" width="64" height="60" fill="#3a3f48"/>${nestedIcon(k, x + 8, yy + 6, 56, 56)}`,
       ro
     )
   )
   .join('')}</g>
 <g stroke="#c0302a" stroke-width="1.6" fill="none" stroke-dasharray="300" stroke-dashoffset="300">
<path d="M185 90 Q140 170 88 238">
<animate attributeName="stroke-dashoffset" from="300" to="0" dur="1.2s" begin=".4s" fill="freeze"/>
</path>
<path d="M185 90 Q220 170 230 248">
<animate attributeName="stroke-dashoffset" from="300" to="0" dur="1.2s" begin=".9s" fill="freeze"/>
</path>
<path d="M88 238 Q100 290 120 328">
<animate attributeName="stroke-dashoffset" from="300" to="0" dur="1s" begin="1.4s" fill="freeze"/>
</path>
<path d="M230 248 Q262 290 270 338">
<animate attributeName="stroke-dashoffset" from="300" to="0" dur="1s" begin="1.8s" fill="freeze"/>
</path>
<path d="M230 248 Q270 200 296 150">
<animate attributeName="stroke-dashoffset" from="300" to="0" dur="1s" begin="2.2s" fill="freeze"/>
</path>
</g>
 ${[...Array(5)].map((_, i) => `<path d="M${-60 + i * 70} 0 L${20 + i * 70} 0 L${220 + i * 70} 640 L${140 + i * 70} 640Z" fill="#ffd9a0" opacity=".045" class="cone"/>`).join('')}
 <rect y="440" width="360" height="200" fill="url(#bdD)"/>
<rect y="432" width="360" height="10" fill="#6a4a32"/>
<rect y="440" width="360" height="3" fill="#2a1a10"/>
 <g>
<path d="M40 478 L140 478 L132 500 L48 500Z" fill="#2a2e36"/>
<rect x="50" y="446" width="82" height="34" rx="2" fill="#1a1d22"/>
<rect x="54" y="450" width="74" height="26" fill="#2c4a6e"/>
<rect x="58" y="454" width="30" height="3" fill="#cfe0f0" opacity=".7"/>
<rect x="58" y="460" width="50" height="2" fill="#cfe0f0" opacity=".4"/>
<rect x="58" y="465" width="40" height="2" fill="#cfe0f0" opacity=".4"/>
</g>
 <g transform="rotate(-8 220 478)">
<rect x="180" y="462" width="80" height="28" fill="#d9c391"/>
<rect x="184" y="458" width="70" height="6" fill="#f2ecdc"/>
</g>
 <g>
<path d="M286 476 L304 476 L302 498 L288 498Z" fill="#f2ecdc"/>
<path d="M304 480 q8 2 0 12" stroke="#f2ecdc" stroke-width="3" fill="none"/>
<ellipse cx="295" cy="476" rx="9" ry="2.4" fill="#3b2414"/>
<g class="stm">
<path d="M295 470 q-4 -8 0 -14 q4 -6 0 -12" stroke="#fff" stroke-opacity=".3" stroke-width="2" fill="none"/>
</g>
</g>
 <rect width="360" height="640" fill="url(#bdV)"/>
</svg>`;
  },
  lab: () => {
    const r = seededRandom(19);
    return `<svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
<defs>
 <linearGradient id="lbW" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#2a3644"/>
<stop offset="1" stop-color="#1a222c"/>
</linearGradient>
 <linearGradient id="lbB" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#d8dee4"/>
<stop offset="1" stop-color="#a8b2bc"/>
</linearGradient>
 <linearGradient id="lbL" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#d8ecff" stop-opacity=".25"/>
<stop offset="1" stop-color="#d8ecff" stop-opacity="0"/>
</linearGradient>
 <radialGradient id="lbV" cx=".5" cy=".45" r=".75">
<stop offset=".55" stop-color="#000" stop-opacity="0"/>
<stop offset="1" stop-color="#000" stop-opacity=".6"/>
</radialGradient>
 <filter id="lbG">
<feGaussianBlur stdDeviation="2"/>
</filter>
</defs>
 <rect width="360" height="640" fill="url(#lbW)"/>
<rect y="0" width="360" height="24" fill="#141a22"/>
 ${[60, 180, 300]
   .map(
     (
       x,
       i
     ) => `<rect x="${x - 44}" y="22" width="88" height="8" rx="2" fill="#eaf4ff" ${i === 2 ? 'class="flk"' : ''}/>
<rect x="${x - 50}" y="20" width="100" height="14" fill="#cfe6ff" opacity=".35" filter="url(#lbG)"/>
<path d="M${x - 44} 30 L${x + 44} 30 L${x + 90} 420 L${x - 90} 420Z" fill="url(#lbL)"/>`
   )
   .join('')}
 <rect x="16" y="86" width="190" height="6" fill="#8a96a4"/>
<rect x="16" y="150" width="190" height="6" fill="#8a96a4"/>
 ${[0, 1]
   .map(row =>
     [...Array(10)]
       .map((_, i) => {
         const x = 22 + i * 18.4,
           yb = row ? 150 : 86,
           hh = 22 + r() * 14,
           c = ['#8a4a12', '#a8c4d8', '#6a3a10', '#d8e0e6', '#3a6a9a'][Math.floor(r() * 5)];
         return `<rect x="${x}" y="${yb - hh}" width="13" height="${hh}" rx="2" fill="${c}" opacity=".9"/>
<rect x="${x + 2}" y="${yb - hh - 5}" width="9" height="6" rx="1" fill="${['#1a1a1a', '#2a5aa0', '#c0392b'][Math.floor(r() * 3)]}"/>
<rect x="${x + 1.5}" y="${yb - hh * 0.6}" width="10" height="8" fill="#f2f2ea" opacity=".85"/>
<rect x="${x + 2}" y="${yb - hh + 3}" width="2" height="${hh - 6}" fill="#fff" opacity=".25"/>`;
       })
       .join('')
   )
   .join('')}
 <g>
<rect x="18" y="200" width="150" height="104" rx="4" fill="#0f1418"/>
<rect x="24" y="206" width="138" height="88" fill="#06120c"/>
  ${[...Array(6)].map((_, i) => `<path d="M24 ${214 + i * 15} H162" stroke="#123a24" stroke-width=".6"/>`).join('')}${[...Array(8)].map((_, i) => `<path d="M${30 + i * 17} 206 V294" stroke="#123a24" stroke-width=".6"/>`).join('')}
  <path d="M26 286 L44 285 L52 284 L56 262 L60 285 L80 284 L86 280 L92 228 L98 282 L116 284 L122 270 L128 284 L160 285" stroke="#5aff9a" stroke-width="1.4" fill="none"/>
<text x="92" y="222" font-family="'Courier Prime',monospace" font-size="6" fill="#c0392b" text-anchor="middle">DİGİTOKSİN</text>
  <text x="28" y="215" font-family="'Courier Prime',monospace" font-size="5" fill="#5aff9a">NUMUNE 04 · TERMOS</text>
<rect class="scan" x="26" y="208" width="2" height="84" fill="#5aff9a" opacity=".5"/>
<rect x="84" y="304" width="18" height="16" fill="#0f1418"/>
</g>
 <g>
<rect x="222" y="104" width="124" height="230" fill="#9aa6b2"/>
<rect x="230" y="112" width="108" height="150" fill="#1c2a34"/>
<rect x="230" y="112" width="108" height="150" fill="#bfe0ff" opacity=".07"/>
<path d="M230 112 L290 112 L230 200Z" fill="#fff" opacity=".07"/>
<rect x="226" y="196" width="116" height="6" fill="#c9d2da"/>
  <path d="M260 254 L262 226 L256 220 L272 220 L266 226 L268 254Z" fill="rgba(200,230,255,.4)"/>
<path d="M258 254 L270 254 L268 242 L260 242Z" fill="#6ac08a" opacity=".8"/>
<rect x="290" y="232" width="34" height="22" rx="2" fill="#d8dee4"/>
<circle cx="307" cy="243" r="6" fill="#4a5662"/>
<text x="284" y="150" font-family="Oswald" font-size="7" fill="#f2c14a" letter-spacing="1">ÇEKER OCAK</text>
</g>
 <rect x="0" y="352" width="360" height="16" fill="url(#lbB)"/>
<rect x="0" y="368" width="360" height="272" fill="#3c4855"/>${[0, 1, 2, 3]
      .map(
        i => `<rect x="${6 + i * 90}" y="378" width="82" height="110" rx="3" fill="#48566a"/>
<rect x="${40 + i * 90}" y="384" width="14" height="3" rx="1.5" fill="#a8b2bc"/>`
      )
      .join('')}
 <g>
<path d="M226 352 L262 352 L258 344 L230 344Z" fill="#2a3038"/>
<path d="M240 344 L244 300 L256 300 L252 344Z" fill="#e8ecf0"/>
<path d="M244 300 Q262 286 270 300 L262 312 Q256 304 250 310Z" fill="#e8ecf0"/>
<rect x="262" y="290" width="10" height="26" rx="2" fill="#2a3038" transform="rotate(-24 267 303)"/>
<rect x="234" y="322" width="30" height="5" fill="#2a3038"/>
<circle cx="252" cy="334" r="4" fill="#9aa6b2"/>
</g>
 <g>
<rect x="40" y="336" width="70" height="16" rx="2" fill="#c9d2da"/>${[
      '#c0392b',
      '#5aae7a',
      '#e2b765',
      '#5a8ad6',
      '#d8e0e6',
    ]
      .map(
        (
          c,
          i
        ) => `<rect x="${46 + i * 12}" y="304" width="7" height="40" rx="3.5" fill="rgba(220,235,245,.45)" stroke="#cfd8e0" stroke-width=".6"/>
<rect x="${46.6 + i * 12}" y="${318 + (i % 2) * 6}" width="5.8" height="${24 - (i % 2) * 6}" rx="2.6" fill="${c}"/>`
      )
      .join('')}</g>
 <g transform="rotate(-6 170 330)">
<path d="M146 352 L150 300 L196 300 L200 352Z" fill="rgba(230,240,250,.35)" stroke="rgba(255,255,255,.5)" stroke-width="1"/>
<rect x="148" y="300" width="50" height="6" fill="#c0392b" opacity=".85"/>
<text x="173" y="305" font-family="Oswald" font-size="4.6" fill="#fff" text-anchor="middle" letter-spacing=".6">DELİL · 01</text>
<rect x="164" y="312" width="16" height="36" rx="4" fill="#8a2f2a"/>
<rect x="164" y="318" width="16" height="3" fill="#b8bec6"/>
<rect x="165" y="308" width="14" height="6" rx="1.5" fill="#9aa2aa"/>
</g>
 <g>
<path d="M300 352 L304 324 L298 316 L322 316 L316 324 L320 352Z" fill="rgba(200,230,255,.35)" stroke="rgba(255,255,255,.5)"/>
<path d="M302 352 L304 336 L316 336 L318 352Z" fill="#8a5aa8" opacity=".7"/>
</g>
 <rect width="360" height="640" fill="url(#lbV)"/>
</svg>`;
  },
  interro: () => `<svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="iw" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#1a1f26"/>
<stop offset=".55" stop-color="#2a3139"/>
<stop offset="1" stop-color="#1d2228"/>
</linearGradient>
  <linearGradient id="mir" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#0d1218"/>
<stop offset=".5" stop-color="#18212b"/>
<stop offset="1" stop-color="#0a0e13"/>
</linearGradient>
  <radialGradient id="ilt" cx=".5" cy=".3" r=".6">
<stop offset="0" stop-color="#ffe2b0" stop-opacity=".42"/>
<stop offset=".55" stop-color="#ffcf8a" stop-opacity=".08"/>
<stop offset="1" stop-color="#000" stop-opacity="0"/>
</radialGradient>
  <radialGradient id="ivg" cx=".5" cy=".42" r=".72">
<stop offset=".5" stop-color="#000" stop-opacity="0"/>
<stop offset="1" stop-color="#000" stop-opacity=".75"/>
</radialGradient>
  <pattern id="tile" width="30" height="20" patternUnits="userSpaceOnUse">
<rect width="30" height="20" fill="#2c333b"/>
<path d="M0 19.5 H30 M29.5 0 V20" stroke="#20262c" stroke-width="1"/>
</pattern>
  <filter id="ib">
<feGaussianBlur stdDeviation="1.2"/>
</filter>
</defs>
  <rect width="360" height="640" fill="url(#iw)"/>
  <rect x="0" y="250" width="360" height="190" fill="url(#tile)" opacity=".85"/>
<rect x="0" y="248" width="360" height="4" fill="#3a424b"/>
  ${[30, 120, 205, 300].map((x, i) => `<path d="M${x} ${262 + i * 13} q${4 + i} ${30 + i * 6} ${-2} ${70}" stroke="#141a1f" stroke-width="${2 + (i % 2)}" fill="none" opacity=".35"/>`).join('')}
  <rect x="0" y="430" width="360" height="210" fill="#15191e"/>
  <!-- one-way mirror -->
  <rect x="218" y="96" width="136" height="150" fill="#3a424b"/>
<rect x="224" y="102" width="124" height="138" fill="url(#mir)"/>
  <path d="M232 106 L282 106 L236 196Z" fill="#fff" opacity=".05"/>
<path d="M300 236 L344 150 L344 236Z" fill="#fff" opacity=".03"/>
  <g opacity=".14" filter="url(#ib)">
<ellipse cx="300" cy="170" rx="13" ry="16" fill="#9aa7b6"/>
<path d="M280 240 Q282 196 300 192 Q318 196 320 240Z" fill="#9aa7b6"/>
</g>
  <!-- door -->
  <rect x="10" y="110" width="86" height="330" fill="#2c3036"/>
<rect x="16" y="116" width="74" height="324" fill="#3b4048"/>
<rect x="34" y="140" width="38" height="46" fill="#0d1116" stroke="#22262c" stroke-width="3"/>
  <path d="M34 152 L72 152 M34 164 L72 164 M34 176 L72 176 M46 140 L46 186 M60 140 L60 186" stroke="#4a525c" stroke-width="1.2"/>
  <rect x="78" y="282" width="8" height="22" rx="2" fill="#8a929b"/>
<rect x="74" y="288" width="14" height="5" rx="2" fill="#a6aeb6"/>
  <!-- camera -->
  <g>
<rect x="320" y="30" width="22" height="12" rx="2" fill="#20252b"/>
<path d="M322 36 L304 44 L306 52 L326 42Z" fill="#2c3238"/>
<circle cx="306" cy="48" r="3.4" fill="#0a0d10"/>
<circle cx="336" cy="36" r="1.8" fill="#e0483e" class="blink"/>
</g>
  <!-- clock -->
  <circle cx="140" cy="80" r="17" fill="#e9e4d6" stroke="#2a2f36" stroke-width="3"/>
<path d="M140 80 L140 68 M140 80 L148 84" stroke="#1a1d22" stroke-width="2" stroke-linecap="round"/>
<path class="tick" d="M140 80 L132 92" stroke="#c0392b" stroke-width="1" style="transform-origin:140px 80px"/>
  <!-- lamp -->
  <path d="M180 0 L180 92" stroke="#0a0a0a" stroke-width="2"/>
<g class="lmp" style="transform-origin:180px 0px">
<path d="M150 118 Q152 96 180 92 Q208 96 210 118Z" fill="#2a2f36"/>
<path d="M150 118 L210 118" stroke="#15181c" stroke-width="2"/>
<ellipse cx="180" cy="119" rx="16" ry="4" fill="#fff3d6"/>
<ellipse cx="180" cy="121" rx="26" ry="7" fill="#ffd690" opacity=".5" filter="url(#ib)"/>
</g>
  <rect width="360" height="640" fill="url(#ilt)"/>
<rect width="360" height="640" fill="url(#ivg)"/>
</svg>`,
  cafe: () => {
    const fox = (x, base, h, dir) => {
      const n = 7;
      let g = `<path d="M${x} ${base} Q${x + dir * 3} ${base - h * 0.5} ${x + dir * 1} ${base - h}" stroke="#4f7a3a" stroke-width="2" fill="none"/>`;
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1),
          y = base - 14 - t * (h - 20),
          w = 7.5 - t * 4,
          sx = x + dir * (1 + t * 0.5);
        g +=
          i > n - 3
            ? `<ellipse cx="${sx + dir * 2}" cy="${y}" rx="${w * 0.45}" ry="${w * 0.7}" fill="#8c5a8a"/>`
            : `<g transform="translate(${sx + dir * 1.5} ${y}) rotate(${dir * 28})">
<path d="M0 0 Q${-w * 0.55} ${w * 0.9} ${-w * 0.62} ${w * 1.9} Q0 ${w * 2.25} ${w * 0.62} ${w * 1.9} Q${w * 0.55} ${w * 0.9} 0 0Z" fill="url(#fx)"/>
<ellipse cx="0" cy="${w * 1.95}" rx="${w * 0.6}" ry="${w * 0.26}" fill="#5a1f5e"/>
<circle cx="-1" cy="${w * 1.7}" r=".7" fill="#f3d6ef"/>
<circle cx="1.4" cy="${w * 1.5}" r=".6" fill="#f3d6ef"/>
</g>`;
      }
      return (
        g +
        `<ellipse cx="${x - 8}" cy="${base - 3}" rx="11" ry="4" fill="#3f6b33" transform="rotate(-18 ${x - 8} ${base - 3})"/>
<ellipse cx="${x + 9}" cy="${base - 4}" rx="12" ry="4" fill="#355e2b" transform="rotate(20 ${x + 9} ${base - 4})"/>`
      );
    };
    return `<svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
<defs>
  <linearGradient id="cw" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#2c2019"/>
<stop offset=".6" stop-color="#3b2a1f"/>
<stop offset="1" stop-color="#2a1d15"/>
</linearGradient>
  <linearGradient id="fx" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#c27bc0"/>
<stop offset="1" stop-color="#7d3286"/>
</linearGradient>
  <linearGradient id="ngt" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#0d1622"/>
<stop offset="1" stop-color="#1b2a2a"/>
</linearGradient>
  <linearGradient id="chr" x1="0" y1="0" x2="1" y2="0">
<stop offset="0" stop-color="#6d747c"/>
<stop offset=".35" stop-color="#e2e7ec"/>
<stop offset=".6" stop-color="#9aa2aa"/>
<stop offset="1" stop-color="#5a6068"/>
</linearGradient>
  <linearGradient id="reg" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#4a505a"/>
<stop offset="1" stop-color="#262a31"/>
</linearGradient>
  <linearGradient id="wd" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#6e4a30"/>
<stop offset="1" stop-color="#3a2618"/>
</linearGradient>
  <linearGradient id="ctop" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#9c7350"/>
<stop offset="1" stop-color="#7a5536"/>
</linearGradient>
  <radialGradient id="lg" cx=".5" cy="0" r="1">
<stop offset="0" stop-color="#ffd9a0" stop-opacity=".5"/>
<stop offset=".6" stop-color="#ffb860" stop-opacity=".08"/>
<stop offset="1" stop-color="#ffb860" stop-opacity="0"/>
</radialGradient>
  <radialGradient id="vg" cx=".5" cy=".45" r=".75">
<stop offset=".55" stop-color="#000" stop-opacity="0"/>
<stop offset="1" stop-color="#000" stop-opacity=".65"/>
</radialGradient>
  <filter id="gl">
<feGaussianBlur stdDeviation="1.6"/>
</filter>
  <clipPath id="wcl">
<rect x="214" y="174" width="112" height="142"/>
</clipPath>
</defs>
  <rect width="360" height="640" fill="url(#cw)"/>
  ${[...Array(14)].map((_, i) => `<rect x="${i * 26}" y="330" width="1.5" height="120" fill="#24170f" opacity=".7"/>`).join('')}
  <rect x="0" y="328" width="360" height="5" fill="#57391f"/>
<rect x="0" y="330" width="360" height="120" fill="#3a2618" opacity=".55"/>
  <!-- shelf -->
  <rect x="8" y="78" width="344" height="7" fill="#6e4a30"/>
<rect x="8" y="85" width="344" height="3" fill="#2a1a10"/>
  <path d="M30 88 L30 100 L44 88Z M316 88 L316 100 L330 88Z" fill="#4a3220"/>
  ${[24, 58, 92, 126]
    .map(
      (
        x,
        i
      ) => `<rect x="${x}" y="46" width="24" height="32" rx="4" fill="rgba(210,225,230,.16)" stroke="rgba(230,240,245,.35)" stroke-width="1"/>
<rect x="${x + 2}" y="${56 + (i % 2) * 4}" width="20" height="${20 - (i % 2) * 4}" rx="2" fill="${['#3b2414', '#4a2c18', '#2e1c10', '#5a3a22'][i]}"/>${[...Array(8)].map((_, j) => `<ellipse cx="${x + 5 + (j % 4) * 5}" cy="${60 + (i % 2) * 4 + Math.floor(j / 4) * 7}" rx="1.8" ry="1.2" fill="#1c0f07" opacity=".7"/>`).join('')}<rect x="${x - 1}" y="42" width="26" height="6" rx="2" fill="#8a6a44"/>
<rect x="${x + 3}" y="49" width="3" height="26" rx="1.5" fill="#fff" opacity=".18"/>`
    )
    .join('')}
  ${[206, 236]
    .map(x =>
      [0, 1, 2]
        .map(
          k => `<path d="M${x} ${74 - k * 8} L${x + 20} ${74 - k * 8} L${x + 17} ${66 - k * 8} L${x + 3} ${66 - k * 8}Z" fill="#ece6da"/>
<path d="M${x} ${74 - k * 8} L${x + 20} ${74 - k * 8}" stroke="#bdb3a3" stroke-width="1"/>`
        )
        .join('')
    )
    .join('')}
  <g>
<path d="M272 76 Q270 56 290 54 Q310 56 308 76Z" fill="#b8b0a2"/>
<path d="M308 62 Q320 60 318 70" stroke="#b8b0a2" stroke-width="3" fill="none"/>
<path d="M272 62 L262 56" stroke="#b8b0a2" stroke-width="3"/>
<rect x="284" y="48" width="12" height="7" rx="3" fill="#9a9284"/>
<path d="M276 60 Q290 58 304 60" stroke="#fff" stroke-opacity=".3" stroke-width="2" fill="none"/>
</g>
  <g>
<rect x="322" y="52" width="16" height="24" rx="3" fill="#2f5a34"/>
<path d="M330 52 Q322 36 314 40 M330 52 Q332 34 340 36 M330 52 Q338 44 346 48" stroke="#4f8a46" stroke-width="3" fill="none" stroke-linecap="round"/>
</g>
  <!-- chalkboard -->
  <rect x="18" y="166" width="154" height="118" rx="3" fill="#5a3c24"/>
<rect x="26" y="174" width="138" height="102" fill="#1d2620"/>
  <rect x="26" y="174" width="138" height="102" fill="#fff" opacity=".03"/>
  <g font-family="'Courier Prime',monospace" fill="#e9e4d4" opacity=".88">
<text x="95" y="194" font-family="Oswald" font-size="13" letter-spacing="2" text-anchor="middle">KAHVE DURAĞI</text>
  <path d="M50 200 Q95 205 140 200" stroke="#e9e4d4" stroke-width="1" fill="none" opacity=".6"/>
  ${[
    ['Türk kahvesi', '60'],
    ['Filtre kahve', '70'],
    ['Demleme çay', '25'],
    ['Termos doldurma', '40'],
  ]
    .map(
      ([t, p], i) => `<text x="34" y="${218 + i * 15}" font-size="8.5">${t}</text>
<text x="156" y="${218 + i * 15}" font-size="8.5" text-anchor="end">${p}₺</text>`
    )
    .join('')}</g>
  <path d="M140 262 q4 -8 8 0 q-4 6 -8 0z M138 262 h12" stroke="#e9e4d4" stroke-width="1" fill="none" opacity=".5"/>
  <!-- window -->
  <rect x="206" y="166" width="128" height="158" fill="#4a3220"/>
<rect x="214" y="174" width="112" height="142" fill="url(#ngt)"/>
  <g clip-path="url(#wcl)">
<circle cx="300" cy="196" r="22" fill="#ffd27a" opacity=".05"/>
<rect x="214" y="290" width="112" height="30" fill="#132016"/>
   ${fox(236, 316, 72, 1)}${fox(262, 318, 96, -1)}${fox(298, 316, 80, 1)}${fox(318, 318, 54, -1)}
   <g class="rn">${[...Array(16)].map((_, i) => `<path d="M${216 + ((i * 37) % 110)} ${170 + ((i * 53) % 140)} l-2 9" stroke="#9fc0d8" stroke-width=".8" opacity=".5"/>`).join('')}</g>
   <path d="M214 174 L262 174 L214 236Z" fill="#fff" opacity=".05"/>
<path d="M290 316 L326 270 L326 316Z" fill="#fff" opacity=".03"/>
</g>
  <path d="M270 174 L270 316 M214 245 L326 245" stroke="#4a3220" stroke-width="5"/>
  <rect x="202" y="318" width="136" height="8" fill="#6b4a30"/>
  <g>
<ellipse cx="263" cy="210" rx="44" ry="70" fill="#d68ad0" opacity=".08"/>
   <g transform="translate(263 300) scale(1.55) translate(-263 -300)">${fox(252, 300, 78, -1)}${fox(264, 300, 96, 1)}${fox(276, 300, 70, 1)}</g>
   <path d="M238 300 Q250 284 262 298 Q274 284 290 298" fill="#3f6b33"/>
<path d="M236 302 Q226 290 232 280 Q244 288 248 300Z M290 302 Q302 290 296 280 Q284 288 280 300Z" fill="#4a7a3a"/>
   <path d="M244 298 L282 298 L278 320 L248 320Z" fill="#b5653a"/>
<rect x="242" y="296" width="40" height="6" rx="1.5" fill="#c97a48"/>
<path d="M247 302 L250 318" stroke="#fff" stroke-opacity=".15" stroke-width="2"/>
<ellipse cx="263" cy="320" rx="18" ry="2" fill="#000" opacity=".35"/>
</g>
  <!-- lamps -->
  ${[95, 275]
    .map(
      (x, i) => `<g class="lmp" style="transform-origin:${x}px 0px;animation-delay:${-i * 1.7}s">
<path d="M${x} 0 L${x} 118" stroke="#111" stroke-width="1.4"/>
<path d="M${x - 20} 142 Q${x - 18} 120 ${x} 118 Q${x + 18} 120 ${x + 20} 142Z" fill="#1d2a24"/>
<path d="M${x - 20} 142 L${x + 20} 142" stroke="#0f1612" stroke-width="2"/>
<ellipse cx="${x}" cy="143" rx="9" ry="4" fill="#fff3d0"/>
<ellipse cx="${x}" cy="144" rx="14" ry="6" fill="#ffd68a" opacity=".5" filter="url(#gl)"/>
</g>
   <path d="M${x - 20} 144 L${x - 86} 460 L${x + 86} 460 L${x + 20} 144Z" fill="url(#lg)" class="cone"/>`
    )
    .join('')}
  <!-- espresso machine -->
  <g>
<rect x="250" y="384" width="90" height="10" rx="2" fill="#8a9199"/>${[262, 280, 298].map(x => `<path d="M${x} 384 L${x + 12} 384 L${x + 10} 374 L${x + 2} 374Z" fill="#ece6da"/>`).join('')}
   <rect x="252" y="394" width="86" height="58" rx="4" fill="url(#chr)"/>
<rect x="258" y="400" width="74" height="16" rx="2" fill="#1f2328"/>
<circle cx="295" cy="408" r="5.5" fill="#f4f1e8" stroke="#888" stroke-width="1"/>
<path d="M295 408 l2.5 -3" stroke="#c0392b" stroke-width="1"/>
   ${[272, 318]
     .map(
       x => `<rect x="${x - 7}" y="418" width="14" height="8" rx="2" fill="#5f666e"/>
<rect x="${x - 5}" y="426" width="10" height="5" fill="#2a2e33"/>
<path d="M${x} 429 L${x + (x < 300 ? -20 : 20)} 432" stroke="#151515" stroke-width="4" stroke-linecap="round"/>`
     )
     .join('')}
   <path d="M336 412 Q346 418 344 440" stroke="#a8b0b8" stroke-width="2.4" fill="none"/>
<rect x="254" y="444" width="82" height="7" fill="#3a3f45"/>
   <g class="stm" style="animation-delay:-1s">
<path d="M268 372 q-4 -8 0 -14 q4 -6 0 -12" stroke="#fff" stroke-opacity=".35" stroke-width="2.2" fill="none" stroke-linecap="round"/>
</g>
<g class="stm">
<path d="M287 372 q4 -8 0 -14 q-4 -6 0 -12" stroke="#fff" stroke-opacity=".3" stroke-width="2" fill="none" stroke-linecap="round"/>
</g>
</g>
  <!-- cash register -->
  <ellipse cx="186" cy="456" rx="54" ry="6" fill="#000" opacity=".35"/>
  <rect x="138" y="432" width="96" height="22" rx="2" fill="#23272d"/>
<rect x="176" y="440" width="20" height="4" rx="2" fill="#8c939b"/>
  <path d="M144 432 L152 386 L222 386 L230 432Z" fill="url(#reg)"/>
<path d="M152 386 L222 386" stroke="#6a717b" stroke-width="1.4"/>
  ${[...Array(16)]
    .map((_, i) => {
      const r = Math.floor(i / 4),
        c = i % 4,
        y = 393 + r * 9.5,
        x0 = 155 - r * 1.6 + c * (16 + r * 0.8);
      return `<rect x="${x0}" y="${y}" width="${12 + r * 0.6}" height="6.6" rx="1.6" fill="${i === 15 ? '#c0392b' : i === 3 ? '#3f8f5b' : '#d9d4c7'}"/>
<rect x="${x0}" y="${y + 5.4}" width="${12 + r * 0.6}" height="1.3" fill="#000" opacity=".25"/>`;
    })
    .join('')}
  <rect x="178" y="372" width="16" height="16" fill="#2c3036"/>
<rect x="160" y="346" width="52" height="28" rx="3" fill="#1a1d22" stroke="#4d535c" stroke-width="1.5"/>
  <rect x="165" y="351" width="42" height="18" rx="1.5" fill="#06140c"/>
<text x="186" y="365" text-anchor="middle" font-family="'Courier Prime',monospace" font-weight="700" font-size="13" fill="#7dffb0" filter="url(#gl)" opacity=".7">00:40</text>
<text x="186" y="365" text-anchor="middle" font-family="'Courier Prime',monospace" font-weight="700" font-size="13" fill="#c8ffdf" class="blink">00:40</text>
  <path d="M150 388 Q140 380 146 370 Q152 362 147 352" fill="none" stroke="#f3efe4" stroke-width="7"/>
<path d="M146 380 h6 M146 372 h5" stroke="#999" stroke-width=".6"/>
  <!-- counter -->
  <rect x="0" y="452" width="360" height="18" fill="url(#ctop)"/>
<rect x="0" y="452" width="360" height="1.5" fill="#c49a70" opacity=".7"/>
<rect x="0" y="470" width="360" height="4" fill="#2a1a10"/>
  <rect x="0" y="474" width="360" height="166" fill="url(#wd)"/>${[...Array(9)].map((_, i) => `<rect x="${i * 40 + 20}" y="474" width="1.6" height="150" fill="#2a1a10" opacity=".7"/>`).join('')}
  <rect x="0" y="622" width="360" height="18" fill="#1a110a"/>
  ${[70, 290]
    .map(
      x => `<ellipse cx="${x}" cy="604" rx="40" ry="12" fill="#1b1410"/>
<ellipse cx="${x}" cy="600" rx="40" ry="11" fill="#5a2a22"/>
<ellipse cx="${x - 8}" cy="597" rx="20" ry="4" fill="#fff" opacity=".07"/>`
    )
    .join('')}
  <!-- ledger on counter -->
  <ellipse cx="78" cy="463" rx="50" ry="5" fill="#000" opacity=".3"/>
  <path d="M30 462 L42 440 L80 442 L78 465Z" fill="#efe6cf"/>
<path d="M78 465 L80 442 L118 440 L128 462Z" fill="#f6efdc"/>
<path d="M28 464 L30 462 L78 465 L128 462 L130 464 L78 468Z" fill="#5a2a1f"/>
  ${[0, 1, 2, 3, 4]
    .map(
      i => `<path d="M${38 + i * 0.6} ${446 + i * 3.4} L74 ${447 + i * 3.4}" stroke="#7c8aa0" stroke-width=".7"/>
<path d="M${84} ${447 + i * 3.4} L${118 + i * 0.8} ${445 + i * 3.4}" stroke="#7c8aa0" stroke-width=".7"/>`
    )
    .join('')}
  <path d="M92 450 l20 -1" stroke="#a32a20" stroke-width="1.2"/>
<path d="M96 444 L134 434" stroke="#1d1d1d" stroke-width="2.6" stroke-linecap="round"/>
<path d="M132 434.5 L136 433.4" stroke="#c9a24a" stroke-width="2.6"/>
  <g>
<path d="M214 450 L216 436 L230 436 L232 450Z" fill="#ece6da"/>
<ellipse cx="223" cy="436" rx="7" ry="2" fill="#3b2414"/>
<g class="stm" style="animation-delay:-2s">
<path d="M223 432 q-3 -6 0 -11 q3 -5 0 -9" stroke="#fff" stroke-opacity=".3" stroke-width="1.6" fill="none"/>
</g>
</g>
  <rect width="360" height="640" fill="#ffae5c" opacity=".04"/>
<rect width="360" height="640" fill="url(#vg)"/>
</svg>`;
  },
  club: () => {
    const r = seededRandom(23);
    const bx = (u, v) => {
      const xl = 140 + (130 - 140) * v,
        xr = 250 + (260 - 250) * v;
      return [xl + (xr - xl) * u, 424 + 38 * v];
    };
    let board = '';
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 8; j++) {
        const a = bx(i / 8, j / 8),
          b = bx((i + 1) / 8, j / 8),
          c = bx((i + 1) / 8, (j + 1) / 8),
          d = bx(i / 8, (j + 1) / 8);
        board += `<path d="M${a} L${b} L${c} L${d}Z" fill="${(i + j) % 2 ? '#5a3a24' : '#e2cfa6'}"/>`;
      }
    const pcs = [
      [1, 0, 'w', 'r'],
      [4, 0, 'w', 'k'],
      [5, 1, 'w', 'p'],
      [6, 1, 'w', 'p'],
      [3, 3, 'w', 'p'],
      [2, 2, 'w', 'n'],
      [4, 4, 'b', 'p'],
      [2, 6, 'b', 'p'],
      [5, 5, 'b', 'n'],
      [6, 6, 'b', 'p'],
      [3, 7, 'b', 'k'],
      [7, 7, 'b', 'r'],
      [0, 5, 'b', 'b'],
      [5, 3, 'w', 'b'],
    ];
    const pieces = pcs
      .sort((x, y) => y[1] - x[1])
      .map(([i, j, c, t]) => {
        const [x, y] = bx((i + 0.5) / 8, 1 - (j + 0.5) / 8),
          k = 0.75 + 0.25 * (1 - j / 8),
          f = c === 'w' ? '#f3ecdc' : '#1d1a18',
          st = c === 'w' ? '#9a8a70' : '#000';
        const h = { p: 7, n: 9, b: 10, r: 8, k: 12 }[t] * k;
        return `<g>
<ellipse cx="${x}" cy="${y}" rx="${3.6 * k}" ry="${1.3 * k}" fill="${f}" stroke="${st}" stroke-width=".4"/>
<path d="M${x - 2.4 * k} ${y} L${x - 1.4 * k} ${y - h * 0.7} L${x + 1.4 * k} ${y - h * 0.7} L${x + 2.4 * k} ${y}Z" fill="${f}" stroke="${st}" stroke-width=".4"/>
<circle cx="${x}" cy="${y - h * 0.8}" r="${(t === 'p' ? 1.8 : 2.1) * k}" fill="${f}" stroke="${st}" stroke-width=".4"/>${t === 'k' ? `<path d="M${x} ${y - h - 1} v-3 M${x - 1.2} ${y - h - 2.4} h2.4" stroke="${f}" stroke-width="1"/>` : ''}${t === 'n' ? `<path d="M${x - 1} ${y - h * 0.8} l3 -2 l0 3Z" fill="${f}"/>` : ''}</g>`;
      })
      .join('');
    let herr = '';
    for (let i = 0; i < 26; i++)
      for (let j = 0; j < 10; j++) {
        const x = -20 + i * 16,
          y = 420 + j * 24;
        herr += `<path d="M${x} ${y} l8 6 l0 10 l-8 -6Z" fill="${['#6a4428', '#7a5030', '#5e3a22'][(i + j) % 3]}"/>
<path d="M${x + 8} ${y + 6} l8 -6 l0 10 l-8 6Z" fill="${['#5a3820', '#6e472a', '#7a5232'][(i * 2 + j) % 3]}"/>`;
      }
    return `<svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
<defs>
 <pattern id="clP" width="18" height="18" patternUnits="userSpaceOnUse">
<rect width="18" height="18" fill="#1f3a2e"/>
<path d="M9 2 L14 9 L9 16 L4 9Z" fill="#244436"/>
<circle cx="9" cy="9" r="1.2" fill="#2c5040"/>
</pattern>
 <linearGradient id="clS" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#9cc4e4"/>
<stop offset="1" stop-color="#eef2f0"/>
</linearGradient>
 <linearGradient id="clSea" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#5a8ab8"/>
<stop offset="1" stop-color="#2a5a88"/>
</linearGradient>
 <linearGradient id="clLt" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#fff4d6" stop-opacity=".28"/>
<stop offset="1" stop-color="#fff4d6" stop-opacity="0"/>
</linearGradient>
 <linearGradient id="clB" x1="0" y1="0" x2="1" y2="0">
<stop offset="0" stop-color="#8a6a2a"/>
<stop offset=".4" stop-color="#f2d27a"/>
<stop offset="1" stop-color="#7a5a1a"/>
</linearGradient>
 <radialGradient id="clV" cx=".5" cy=".5" r=".75">
<stop offset=".55" stop-color="#000" stop-opacity="0"/>
<stop offset="1" stop-color="#000" stop-opacity=".55"/>
</radialGradient>
</defs>
 <rect width="360" height="420" fill="url(#clP)"/>
<rect width="360" height="420" fill="#000" opacity=".18"/>
<rect y="0" width="360" height="12" fill="#3a2416"/>
 <rect y="330" width="360" height="92" fill="#4a2e1c"/>
<rect y="326" width="360" height="6" fill="#6a4630"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${6 + i * 60}" y="340" width="50" height="72" rx="2" fill="none" stroke="#3a2214" stroke-width="2"/>`).join('')}
 ${herr}<rect y="418" width="360" height="5" fill="#2a1a10"/>
 <path d="M44 474 L316 474 L372 640 L-12 640Z" fill="#6a1f22"/>
<path d="M54 480 L306 480 L356 634 L4 634Z" fill="none" stroke="#c9a24a" stroke-width="2" opacity=".6"/>
<path d="M66 488 L294 488 L338 626 L22 626Z" fill="none" stroke="#2a1a3a" stroke-width="5" opacity=".5"/>
<ellipse cx="180" cy="556" rx="70" ry="30" fill="none" stroke="#c9a24a" stroke-width="1.6" opacity=".45"/>
<ellipse cx="180" cy="556" rx="40" ry="16" fill="#4a1418" opacity=".6"/>
 <g>
<rect x="10" y="80" width="106" height="216" fill="#e9e4d6"/>
<rect x="16" y="86" width="94" height="204" fill="url(#clS)"/>
<path d="M16 196 L40 190 L58 194 L74 186 L92 192 L110 188 L110 206 L16 206Z" fill="#6a7a8a" opacity=".6"/>
<rect x="16" y="204" width="94" height="86" fill="url(#clSea)"/>
  ${[...Array(14)]
    .map(
      () => `<rect x="${18 + r() * 88}" y="${210 + r() * 76}" width="${4 + r() * 8}" height="1" fill="#fff" opacity="0">
<animate attributeName="opacity" values="0;.7;0" dur="${1.5 + r() * 2}s" begin="${r() * 2}s" repeatCount="indefinite"/>
</rect>`
    )
    .join('')}
  <g>
<animateTransform attributeName="transform" type="translate" values="-20 0;30 0;-20 0" dur="60s" repeatCount="indefinite"/>
<path d="M60 226 L84 226 L80 232 L64 232Z" fill="#e9e4d6"/>
<rect x="68" y="220" width="10" height="6" fill="#e9e4d6"/>
</g>
  <path d="M62 86 V290 M16 154 H110 M16 222 H110" stroke="#e9e4d6" stroke-width="4"/>
<rect x="6" y="292" width="114" height="8" fill="#d9d2c0"/>
  <path d="M0 70 Q14 180 4 306 L26 306 Q18 180 28 70Z" fill="#7a1f24"/>
<path d="M98 70 Q108 180 100 306 L124 306 Q114 180 126 70Z" fill="#7a1f24"/>
<path d="M8 80 Q14 190 10 300 M108 80 Q114 190 110 300" stroke="#4a1014" stroke-width="2" fill="none"/>
<rect x="0" y="64" width="130" height="8" rx="3" fill="#8a6a2a"/>
</g>
 <path d="M16 90 L110 90 L230 470 L120 470Z" fill="url(#clLt)"/>
 <g>
<rect x="160" y="34" width="52" height="64" fill="#3a2416"/>
<rect x="165" y="39" width="42" height="54" fill="#cfc8b8"/>
<rect x="168" y="42" width="36" height="40" fill="#5a5650"/>
<circle cx="186" cy="56" r="7" fill="#8a8478"/>
<path d="M174 82 Q176 66 186 64 Q196 66 198 82Z" fill="#3a3632"/>
<text x="186" y="90" font-family="'Courier Prime',monospace" font-size="4.4" fill="#3a3632" text-anchor="middle">R. ERSOY · 1968</text>
</g>
 <g>
<rect x="134" y="146" width="104" height="6" fill="#6a4630"/>
<rect x="134" y="152" width="104" height="2" fill="#2a1a10"/>
<rect x="134" y="204" width="104" height="6" fill="#6a4630"/>
<rect x="134" y="210" width="104" height="2" fill="#2a1a10"/>
  <g>
<rect x="142" y="140" width="14" height="6" fill="#5a3a1a"/>
<path d="M144 140 Q140 118 149 116 Q158 118 154 140Z" fill="url(#clB)"/>
<path d="M143 122 q-5 3 1 8 M155 122 q5 3 -1 8" stroke="#d9b04a" stroke-width="1.4" fill="none"/>
</g>
  <g>
<rect x="166" y="138" width="16" height="8" fill="#3a2a1a"/>
<path d="M168 138 Q166 122 172 118 Q176 110 181 116 Q183 126 180 138Z" fill="#b87a3a"/>
<circle cx="177" cy="112" r="3" fill="#b87a3a"/>
</g>
  <ellipse cx="203" cy="145.6" rx="9" ry="1.6" fill="#d6cbb0" opacity=".35"/>
<rect x="195" y="122" width="16" height="23" fill="none" stroke="#e8dfc6" stroke-width=".8" stroke-dasharray="2 2" opacity=".35"/>
  <g>
<rect x="220" y="140" width="12" height="6" fill="#5a3a1a"/>
<path d="M221 140 Q219 124 226 122 Q233 124 231 140Z" fill="#c9ccd0"/>
</g>
  ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<rect x="${140 + i * 7.6}" y="${178 + (i % 3) * 3}" width="6" height="${26 - (i % 3) * 3}" fill="${['#7a2a24', '#2a4a3a', '#3a3a5a', '#8a6a2a', '#4a2a3a'][i % 5]}"/>`).join('')}<path d="M218 186 L234 186 L232 204 L220 204Z" fill="#d9b04a"/>
</g>
 <g>
<rect x="140" y="226" width="92" height="38" rx="2" fill="#3a2416"/>
<rect x="144" y="230" width="84" height="30" fill="url(#clB)"/>
<rect x="146" y="232" width="80" height="26" fill="none" stroke="#6a4a14" stroke-width=".8"/>
<text x="186" y="243" font-family="Oswald" font-size="5.6" fill="#3a2a0a" text-anchor="middle" letter-spacing=".3">MODA SATRANÇ KULÜBÜ</text>
<text x="186" y="254" font-family="Oswald" font-size="8.4" font-weight="700" fill="#3a2a0a" text-anchor="middle" letter-spacing="1.4">KURULUŞ 1968</text>
</g>
 <g>
<rect x="246" y="112" width="100" height="310" fill="#3a2214"/>
<rect x="252" y="118" width="88" height="302" fill="#5a3620"/>
<rect x="252" y="118" width="88" height="26" fill="#a8c4d8" opacity=".35"/>
<path d="M252 144 H340" stroke="#3a2214" stroke-width="4"/>
  <rect x="262" y="156" width="68" height="90" rx="2" fill="none" stroke="#3a2214" stroke-width="3"/>
<rect x="262" y="290" width="68" height="110" rx="2" fill="none" stroke="#3a2214" stroke-width="3"/>
  <rect x="256" y="252" width="14" height="28" rx="2" fill="url(#clB)"/>
<circle cx="263" cy="262" r="2.4" fill="#2a1a08"/>
<path d="M262 264 l-1 6 h2.4Z" fill="#2a1a08"/>
  <circle cx="264" cy="318" r="4" fill="url(#clB)"/>
<path d="M264 316 Q282 314 288 320 Q284 324 266 322Z" fill="url(#clB)"/>
<rect x="336" y="160" width="4" height="22" fill="#b8892e"/>
<rect x="336" y="350" width="4" height="22" fill="#b8892e"/>
</g>
 <g>
<rect x="4" y="390" width="104" height="10" fill="#6a4630"/>
<rect x="8" y="400" width="96" height="62" fill="#4a2e1c"/>
<rect x="14" y="408" width="84" height="22" rx="2" fill="none" stroke="#2a1a10" stroke-width="2"/>
<rect x="48" y="416" width="16" height="4" rx="2" fill="url(#clB)"/>
<rect x="70" y="413" width="10" height="12" rx="1" fill="#2a2e34"/>
<circle cx="75" cy="419" r="1.4" fill="#5fdc8a" class="blink"/>
  <path d="M74 390 L80 360 M80 360 L96 356" stroke="#b8892e" stroke-width="2.6"/>
<path d="M84 362 Q96 346 108 362Z" fill="#1f5a3a"/>
<ellipse cx="96" cy="362" rx="11" ry="2" fill="#fff3d0"/>
<rect x="72" y="386" width="14" height="4" rx="1" fill="#b8892e"/>
  <g transform="rotate(-8 40 394)">
<rect x="26" y="386" width="32" height="10" fill="#f2ecdc"/>
<path d="M30 389 h20 M30 392 h16" stroke="#1d2a5a" stroke-width=".7"/>
</g>
</g>
 <g>
<path d="M186 344 L210 344 L212 420 L184 420Z" fill="#3a2214"/>
<path d="M182 338 Q198 328 214 338 L212 350 L184 350Z" fill="#4a2e1c"/>
</g>
 <path d="M120 420 L270 420 L286 472 L104 472Z" fill="#5a3620"/>
<path d="M104 472 L286 472 L286 480 L104 480Z" fill="#3a2214"/>
<rect x="112" y="480" width="8" height="40" fill="#3a2214"/>
<rect x="270" y="480" width="8" height="40" fill="#3a2214"/>
 <path d="M${bx(0, 0)} L${bx(1, 0)} L${bx(1, 1)} L${bx(0, 1)}Z" fill="#3a2214" transform="translate(0 1)"/>${board}${pieces}
 <g>
<rect x="252" y="408" width="22" height="12" rx="2" fill="#2a1a10"/>
<circle cx="258" cy="414" r="3.6" fill="#f3efe4"/>
<circle cx="268" cy="414" r="3.6" fill="#f3efe4"/>
<path d="M258 414 l0 -2.6 M268 414 l2 -1" stroke="#111" stroke-width=".7"/>
<rect x="256" y="405" width="4" height="3" fill="#c0392b"/>
</g>
 <g transform="rotate(10 232 462)">
<rect x="218" y="452" width="30" height="22" fill="#fbf8ee"/>
<rect x="218" y="452" width="30" height="4" fill="#2a4a3a"/>${[0, 1, 2, 3].map(i => `<path d="M221 ${460 + i * 3.4} h10 M235 ${460 + i * 3.4} h10" stroke="#555" stroke-width=".6"/>`).join('')}</g>
 <g transform="translate(90 490) rotate(-72)">
<rect x="-22" y="-4" width="44" height="8" fill="#3a2214"/>
<rect x="-22" y="4" width="6" height="26" fill="#3a2214"/>
<rect x="16" y="4" width="6" height="26" fill="#3a2214"/>
<rect x="-20" y="-30" width="4" height="26" fill="#3a2214"/>
<rect x="16" y="-30" width="4" height="26" fill="#3a2214"/>
<rect x="-20" y="-32" width="40" height="8" fill="#4a2e1c"/>
</g>
 <g fill="none" stroke="#eef0f4" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" opacity=".85">
<circle cx="138" cy="512" r="12"/>
<path d="M150 516 L168 522 L194 524 Q204 512 222 506 L228 514 L210 528 L238 544 L270 548 L272 558 L236 556 L250 580 L240 586 L220 566 L196 564 Q168 562 154 548 L144 524"/>
</g>
 <g transform="translate(296 552) rotate(18)">
<path d="M-12 -2 L-4 -3 M4 -3 L12 -2 M-12 3 L-4 4 M4 4 L12 3" stroke="#4a3020" stroke-width="3"/>
<circle cx="0" cy="0" r="5.4" fill="#c9ccd0"/>
<circle cx="0" cy="0" r="4.4" fill="#f3efe4"/>
<path d="M0 0 l1.6 -2.4 M0 0 l2.6 1.4" stroke="#111" stroke-width=".7"/>
<path d="M-3 -2 L1 0 L-1 3" stroke="#8a96a6" stroke-width=".5" fill="none"/>
</g>
 ${[...Array(16)]
   .map(
     () => `<circle cx="${30 + r() * 170}" cy="${120 + r() * 300}" r="${0.6 + r() * 0.8}" fill="#fff4d6" opacity=".5">
<animateTransform attributeName="transform" type="translate" values="0 0;${(r() - 0.5) * 16} ${-10 - r() * 14};0 0" dur="${6 + r() * 6}s" repeatCount="indefinite"/>
</circle>`
   )
   .join('')}
 <rect width="360" height="640" fill="url(#clV)"/>
</svg>`;
  },
  black: () => `<svg viewBox="0 0 360 640">
<rect width="360" height="640" fill="#000"/>
</svg>`,
};
