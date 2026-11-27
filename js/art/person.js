// Karakter portrelerini SVG olarak çizer.

function person(o, x = 'neutral') {
  const sk = o.skin,
    hr = o.hair;
  let back = '',
    front = '',
    extra = '';
  if (o.style === 'long')
    back = `<path d="M46 96 Q44 34 100 32 Q158 34 154 96 L160 196 Q132 206 122 170 L78 170 Q68 206 40 196Z" fill="${hr}"/>`;
  if (o.style === 'hijab')
    back = `<path d="M40 112 Q36 34 100 30 Q164 34 160 112 Q168 168 190 210 L190 240 L10 240 L10 210 Q32 168 40 112Z" fill="${hr}"/>`;
  if (o.style === 'short')
    front = `<path d="M53 102 Q50 44 100 40 Q152 42 148 102 Q142 72 112 66 Q86 74 60 78 Q55 88 53 102Z" fill="${hr}"/>`;
  if (o.style === 'messy')
    front = `<path d="M52 104 Q46 46 98 38 Q120 30 138 44 Q156 54 150 104 Q146 78 128 70 L118 82 L108 66 L94 80 L84 66 L70 82 Q58 86 52 104Z" fill="${hr}"/>`;
  if (o.style === 'bun')
    front = `<circle cx="100" cy="34" r="19" fill="${hr}"/>
<path d="M53 104 Q50 46 100 44 Q150 46 147 104 Q140 70 100 64 Q60 70 53 104Z" fill="${hr}"/>`;
  if (o.style === 'long')
    front = `<path d="M52 104 Q50 44 100 40 Q150 44 148 104 Q138 66 104 60 Q90 84 52 104Z" fill="${hr}"/>`;
  if (o.style === 'curly')
    front = [...Array(11)]
      .map((_, i) => {
        const a = Math.PI * (1.02 + i * 0.096);
        return `<circle cx="${100 + Math.cos(a) * 48}" cy="${100 + Math.sin(a) * 54}" r="16" fill="${hr}"/>`;
      })
      .join('');
  if (o.style === 'hijab')
    front = `<path d="M52 118 Q50 54 100 50 Q150 54 148 118 Q144 80 100 74 Q56 80 52 118Z" fill="${hr}"/>
<path d="M50 118 Q60 170 100 178 Q140 170 150 118 L156 150 Q130 196 100 198 Q70 196 44 150Z" fill="${hr}"/>`;
  if (o.cap)
    extra += `<path d="M48 62 L100 40 L152 62 L100 82Z" fill="#141c30"/>
<rect x="74" y="58" width="52" height="16" fill="#141c30"/>
<path d="M146 62 L150 92" stroke="#e8c45a" stroke-width="3"/>
<circle cx="150" cy="94" r="4" fill="#e8c45a"/>`;
  if (o.must)
    extra += `<path d="M80 136 Q100 126 120 136 Q110 142 100 138 Q90 142 80 136Z" fill="${o.must}"/>`;
  if (o.stub)
    extra += `<path d="M58 118 Q62 164 100 168 Q138 164 142 118 Q134 150 100 154 Q66 150 58 118Z" fill="#000" opacity=".14"/>`;
  if (o.glasses)
    extra += `<g fill="none" stroke="#2a2a2a" stroke-width="3">
<rect x="68" y="98" width="27" height="20" rx="6"/>
<rect x="105" y="98" width="27" height="20" rx="6"/>
<path d="M95 106 L105 106"/>
</g>`;
  if (o.sweat)
    extra += `<path class="sweat" d="M142 84 Q146 92 142 96 Q138 92 142 84Z" fill="#9fd0f0"/>`;
  if (o.ct === 'trench')
    extra += `<path d="M76 170 L56 240 L80 240 L98 204Z M124 170 L144 240 L120 240 L102 204Z" fill="#000" opacity=".16"/>
<path d="M78 170 L64 200 L84 196Z M122 170 L136 200 L116 196Z" fill="#a38556"/>
<rect x="16" y="226" width="168" height="7" fill="#7d6238"/>
<rect x="92" y="224" width="16" height="11" rx="1.5" fill="none" stroke="#c9a24a" stroke-width="2"/>
<circle cx="70" cy="214" r="2.6" fill="#5a4426"/>
<circle cx="130" cy="214" r="2.6" fill="#5a4426"/>`;
  if (o.ct === 'leather')
    extra += `<path d="M100 192 L100 240" stroke="#9aa3ad" stroke-width="2"/>
<path d="M74 168 L62 196 L86 188Z M126 168 L138 196 L114 188Z" fill="#2c2c31"/>
<path d="M40 200 Q52 190 60 210" stroke="#fff" stroke-opacity=".12" stroke-width="5" fill="none"/>`;
  if (o.ct === 'turtle')
    extra += `<path d="M78 164 Q100 174 122 164 L124 186 Q100 196 76 186Z" fill="${o.coat}"/>
<path d="M78 172 Q100 182 122 172 M78 179 Q100 189 122 179" stroke="#000" stroke-opacity=".18" stroke-width="1.6" fill="none"/>`;
  if (o.ct === 'vest')
    extra += `<path d="M82 176 L100 222 L118 176 L126 240 L74 240Z" fill="#2f333a"/>
<circle cx="100" cy="228" r="1.8" fill="#c9a24a"/>
<circle cx="100" cy="236" r="1.8" fill="#c9a24a"/>`;
  if (o.scarf)
    extra += `<path d="M72 164 Q100 184 128 164 L132 182 Q100 202 68 182Z" fill="${o.scarf}"/>
<path d="M108 184 L118 232 L104 234 L98 190Z" fill="${o.scarf}"/>
<path d="M108 184 L118 232 L104 234 L98 190Z" fill="#000" opacity=".2"/>
<path d="M104 226 L118 228 M105 230 L118 232" stroke="#fff" stroke-opacity=".3"/>`;
  if (o.rg)
    extra += `<g fill="rgba(200,230,255,.12)" stroke="#b08a3e" stroke-width="2.4">
<circle cx="82" cy="108" r="11"/>
<circle cx="118" cy="108" r="11"/>
</g>
<path d="M93 106 Q100 102 107 106" stroke="#b08a3e" stroke-width="2.2" fill="none"/>`;
  if (o.pin)
    extra += `<path d="M62 196 l3 6 6 .8 -4.4 4.2 1 6 -5.6 -3 -5.6 3 1 -6 -4.4 -4.2 6 -.8z" fill="#e3c26a" stroke="#8a6a24" stroke-width="1"/>`;
  if (o.hat === 'fedora' && o.style !== 'hijab')
    extra += `<path d="M62 68 Q58 22 100 20 Q142 22 138 68 Q100 60 62 68Z" fill="${o.hc}"/>
<path d="M84 26 Q100 34 116 26" stroke="#000" stroke-opacity=".25" stroke-width="3" fill="none"/>
<path d="M62 60 Q100 52 138 60 L138 68 Q100 60 62 68Z" fill="#1a1512"/>
<path d="M38 70 Q100 52 162 70 Q166 78 150 78 Q100 64 50 78 Q34 78 38 70Z" fill="${o.hc}"/>
<path d="M38 70 Q100 52 162 70" stroke="#fff" stroke-opacity=".12" stroke-width="2" fill="none"/>`;
  if (o.hat === 'cap' && o.style !== 'hijab')
    extra += `<path d="M52 80 Q48 36 100 34 Q150 36 150 74 Q100 62 52 80Z" fill="${o.hc}"/>
<path d="M58 78 Q100 62 148 72 Q154 86 122 84 Q90 80 58 86Z" fill="${o.hc}"/>
<path d="M58 78 Q100 62 148 72 Q154 86 122 84 Q90 80 58 86Z" fill="#000" opacity=".25"/>
<circle cx="100" cy="36" r="3" fill="#000" opacity=".3"/>`;
  if (o.age)
    extra += `<path d="M72 124 Q78 128 84 124 M116 124 Q122 128 128 124" stroke="#a87c5a" stroke-width="1.6" fill="none"/>`;
  const tie = o.tie
    ? `<path d="M96 176 L104 176 L108 214 L100 226 L92 214Z" fill="${o.tie}"/>`
    : '';
  const eye = x => `<g class="eye">
<ellipse cx="${x}" cy="108" rx="7.5" ry="5.5" fill="#fbf8f2"/>
<circle cx="${x}" cy="108.5" r="3.6" fill="#1b1612"/>
<circle cx="${x + 1.3}" cy="107" r="1.1" fill="#fff"/>
</g>`;
  return `<svg viewBox="0 0 200 240" data-x="${x}">${back}
   <path d="M14 240 Q16 178 100 168 Q184 178 186 240Z" fill="${o.coat}"/>
   <path d="M76 170 L100 206 L124 170 Q112 164 100 164 Q88 164 76 170Z" fill="${o.shirt}"/>${tie}
   <path d="M60 176 L84 240 M140 176 L116 240" stroke="rgba(0,0,0,.25)" stroke-width="3"/>
   <path d="M86 140 L86 172 Q100 182 114 172 L114 140Z" fill="${sk}" filter="brightness(.88)"/>
   <circle cx="53" cy="112" r="9" fill="${sk}"/>
<circle cx="147" cy="112" r="9" fill="${sk}"/>
   <ellipse cx="100" cy="108" rx="47" ry="57" fill="${sk}"/>
   <ellipse cx="100" cy="150" rx="30" ry="12" fill="#000" opacity=".05"/>
   ${front}${eye(82)}${eye(118)}
   <path class="brow bl" d="M71 95 Q82 90 92 94" stroke="${o.style === 'hijab' ? '#3a2a20' : hr}" stroke-width="4" fill="none" stroke-linecap="round"/>
   <path class="brow br" d="M108 94 Q118 90 129 95" stroke="${o.style === 'hijab' ? '#3a2a20' : hr}" stroke-width="4" fill="none" stroke-linecap="round"/>
   <path d="M100 112 Q96 124 99 128 Q102 129 104 127" stroke="#000" stroke-opacity=".22" stroke-width="2.4" fill="none" stroke-linecap="round"/>
   <path class="mc" d="M88 142 Q100 146 112 142" stroke="#6b3a30" stroke-width="3.2" fill="none" stroke-linecap="round"/>
   <path class="sm" d="M86 140 Q100 152 114 140" stroke="#6b3a30" stroke-width="3.2" fill="none" stroke-linecap="round"/>
   <ellipse class="mo" cx="100" cy="143" rx="8" ry="5.5" fill="#5a2a24"/>${extra}</svg>`;
}
