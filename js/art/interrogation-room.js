// Sorgu odasının ön planı: masa, şüphelinin elleri, oyuncunun sırtı.

function interrogationRoom(who) {
  const o = playerLook(),
    c = who ? CHARACTERS[who] : null,
    dk = (h, f) => `color-mix(in srgb,${h} ${f}%,#000)`;
  const hand = c
    ? `<g>
<path d="M128 398 Q150 388 176 396 L178 414 Q150 420 130 416Z" fill="${c.coat}"/>
<path d="M232 398 Q210 388 184 396 L182 414 Q210 420 230 416Z" fill="${c.coat}"/>
    <path d="M128 398 Q150 388 176 396 L178 414 Q150 420 130 416Z" fill="#000" opacity=".25"/>
<ellipse cx="172" cy="408" rx="14" ry="9" fill="${c.skin}"/>
<ellipse cx="190" cy="405" rx="14" ry="9.5" fill="${c.skin}"/>
<path d="M182 400 Q186 404 182 410 M188 398 Q194 403 190 410 M196 400 Q200 404 197 410" stroke="#000" stroke-opacity=".18" stroke-width="1.2" fill="none"/>
<ellipse cx="181" cy="414" rx="26" ry="3" fill="#000" opacity=".25"/>
</g>`
    : '';
  const hij = o.style === 'hijab',
    hairLong = o.style === 'long';
  let head = '';
  if (hij)
    head = `<path d="M24 640 Q20 560 34 520 Q36 446 82 440 Q128 446 130 520 Q146 560 142 640Z" fill="${o.hair}"/>
<path d="M40 470 Q80 452 122 470" stroke="#000" stroke-opacity=".2" stroke-width="3" fill="none"/>`;
  else {
    head = `<rect x="62" y="530" width="34" height="40" fill="${o.skin}"/>
<rect x="62" y="530" width="34" height="40" fill="#000" opacity=".25"/>
    <ellipse cx="32" cy="502" rx="7" ry="12" fill="${o.skin}"/>
<ellipse cx="126" cy="502" rx="7" ry="12" fill="${o.skin}"/>`;
    if (hairLong)
      head += `<path d="M28 500 Q26 444 79 440 Q132 444 130 500 L138 600 Q80 616 20 600Z" fill="${o.hair}"/>`;
    else if (o.style === 'curly')
      head +=
        [...Array(14)]
          .map((_, i) => {
            const a = (Math.PI * 2 * i) / 14;
            return `<circle cx="${79 + Math.cos(a) * 40}" cy="${494 + Math.sin(a) * 44}" r="17" fill="${o.hair}"/>`;
          })
          .join('') + `<ellipse cx="79" cy="494" rx="44" ry="50" fill="${o.hair}"/>`;
    else
      head += `<path d="M32 506 Q28 444 79 440 Q130 444 126 506 Q124 540 102 548 Q79 552 56 548 Q34 540 32 506Z" fill="${o.hair}"/>${o.style === 'messy' ? '<path d="M40 470 l-8 -8 M60 452 l-4 -10 M98 452 l4 -10 M118 470 l8 -8" stroke="' + o.hair + '" stroke-width="6" stroke-linecap="round"/>' : ''}`;
    if (o.style === 'bun') head += `<circle cx="79" cy="452" r="19" fill="${o.hair}"/>`;
  }
  let top = '';
  if (o.hat === 'fedora' && !hij)
    top = `<path d="M44 470 Q40 430 79 426 Q118 430 114 470Z" fill="${o.hc}"/>
<rect x="42" y="460" width="74" height="9" fill="#141210"/>
<ellipse cx="79" cy="472" rx="72" ry="14" fill="${o.hc}"/>
<ellipse cx="79" cy="469" rx="72" ry="12" fill="none" stroke="#ffcf8a" stroke-opacity=".25" stroke-width="2"/>`;
  if (o.hat === 'cap' && !hij)
    top = `<path d="M30 492 Q28 438 79 434 Q130 438 128 492 Q79 476 30 492Z" fill="${o.hc}"/>
<circle cx="79" cy="436" r="4" fill="#000" opacity=".3"/>`;
  const coat = `<path d="M-50 640 L-46 606 Q-28 566 36 558 Q79 552 122 558 Q186 566 204 606 L208 640Z" fill="${o.coat}"/>
    <path d="M40 558 Q79 572 118 558 L114 576 Q79 588 44 576Z" fill="${o.ct === 'turtle' || o.ct === 'leather' ? dk(o.coat, 70) : o.ct === 'trench' ? '#a38556' : o.shirt}"/>
    ${o.ct === 'trench' ? '<rect x="-50" y="626" width="260" height="8" fill="#7d6238"/>' : ''}${o.ct === 'leather' ? '<path d="M-20 590 Q20 576 60 600" stroke="#fff" stroke-opacity=".1" stroke-width="6" fill="none"/>' : ''}
    ${o.scarf ? `<path d="M38 552 Q79 568 120 552 L122 572 Q79 590 36 572Z" fill="${o.scarf}"/>` : ''}`;
  return `<svg viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice">
<defs>
   <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#4b525c"/>
<stop offset="1" stop-color="#2b3037"/>
</linearGradient>
   <radialGradient id="tsp" cx=".5" cy=".2" r=".5">
<stop offset="0" stop-color="#ffe9c4" stop-opacity=".35"/>
<stop offset="1" stop-color="#ffe9c4" stop-opacity="0"/>
</radialGradient>
   <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#ffe2b0" stop-opacity=".2"/>
<stop offset="1" stop-color="#ffe2b0" stop-opacity="0"/>
</linearGradient>
   <filter id="fb">
<feGaussianBlur stdDeviation="1.4"/>
</filter>
<filter id="fbd">
<feGaussianBlur stdDeviation="1.4"/>
<feColorMatrix values=".62 0 0 0 0  0 .62 0 0 0  0 0 .66 0 0  0 0 0 1 0"/>
</filter>
</defs>
   <path d="M164 120 L196 120 L300 400 L60 400Z" fill="url(#cone)"/>
   <path d="M36 388 L324 388 L384 498 L-24 498Z" fill="url(#tb)"/>
<path d="M36 388 L324 388 L384 498 L-24 498Z" fill="url(#tsp)"/>
   <path d="M36 388 L324 388" stroke="#7a828c" stroke-width="1.4"/>
<rect x="-24" y="498" width="408" height="14" fill="#1f2329"/>
<rect x="-24" y="498" width="408" height="2" fill="#646c76"/>
   ${hand}
   <g>
<path d="M98 404 L120 404 L117 426 L101 426Z" fill="rgba(220,235,245,.35)" stroke="rgba(255,255,255,.45)" stroke-width=".8"/>
<path d="M100 412 L118 412 L116.5 425 L101.5 425Z" fill="rgba(160,200,230,.35)"/>
<ellipse cx="109" cy="427" rx="11" ry="2" fill="#000" opacity=".3"/>
</g>
   <g>
<rect x="236" y="420" width="44" height="18" rx="3" fill="#15181c"/>
<rect x="242" y="424" width="20" height="8" rx="1" fill="#2c4a3a"/>
<circle cx="272" cy="428" r="2.4" fill="#e0483e" class="blink"/>
<rect x="236" y="420" width="44" height="2" fill="#4a5058"/>
<ellipse cx="258" cy="440" rx="24" ry="3" fill="#000" opacity=".35"/>
</g>
   <g transform="rotate(-6 250 474)">
<rect x="196" y="456" width="110" height="36" rx="2" fill="#d9c391"/>
<rect x="200" y="452" width="100" height="8" fill="#f2ecdc"/>
<rect x="196" y="456" width="40" height="6" fill="#c9b07a"/>
<text x="250" y="482" font-family="'Courier Prime',monospace" font-size="9" fill="#7a1f1a" text-anchor="middle" font-weight="700" letter-spacing="1">VAKA 0${state.cid || 1}</text>
</g>
   <path d="M300 468 L340 456" stroke="#111" stroke-width="3.4" stroke-linecap="round"/>
   <g filter="url(#fbd)">${head}${top}${coat}</g>
   <path d="M36 486 Q40 444 79 440 Q118 444 124 486" stroke="#ffcf8a" stroke-opacity="${o.hat ? 0 : 0.35}" stroke-width="2.4" fill="none" filter="url(#fb)"/>
</svg>`;
}
