// Arayüz ikonları.

const ICONS = {
  coin: '<svg class="ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#e8b84a"/><circle cx="12" cy="12" r="10" fill="none" stroke="#b78624" stroke-width="1.2"/><circle cx="12" cy="12" r="7" fill="none" stroke="#b78624" stroke-width="1.4"/><path d="M12 7.6l1.3 2.6 2.9.4-2.1 2 .5 2.9-2.6-1.4-2.6 1.4.5-2.9-2.1-2 2.9-.4z" fill="#b78624"/></svg>',
  bolt: '<svg class="ic" viewBox="0 0 24 24"><path d="M13.6 1.8L4.6 13.6h6.3L9.8 22.2l9.5-12.4h-6.5z" fill="#f2c14a" stroke="#b78624" stroke-width=".8" stroke-linejoin="round"/></svg>',
  lens: '<svg class="ic" viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.4" fill="rgba(159,208,240,.22)" stroke="currentColor" stroke-width="2.3"/><path d="M7 8a3.6 3.6 0 0 1 3-2" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round" opacity=".7"/><path d="M14.8 14.8L21 21" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg>',
  hint: '<svg class="ic" viewBox="0 0 24 24"><path d="M12 2.3a6.6 6.6 0 0 0-3.9 11.9c.7.5 1.1 1.2 1.1 2V17h5.6v-.8c0-.8.4-1.5 1.1-2A6.6 6.6 0 0 0 12 2.3z" fill="#f2c14a" stroke="#b78624" stroke-width=".8"/><rect x="9.2" y="18" width="5.6" height="1.8" rx=".7" fill="currentColor"/><rect x="10" y="20.6" width="4" height="1.6" rx=".7" fill="currentColor"/><path d="M10 6.5a3.5 3.5 0 0 1 2-1" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" opacity=".8"/></svg>',
  eye: '<svg class="ic" viewBox="0 0 24 24"><path d="M1.8 12S5.4 5.4 12 5.4 22.2 12 22.2 12 18.6 18.6 12 18.6 1.8 12 1.8 12z" fill="rgba(255,255,255,.1)" stroke="currentColor" stroke-width="1.9"/><circle cx="12" cy="12" r="3.6" fill="currentColor"/><circle cx="13.3" cy="10.7" r="1.1" fill="#fff"/></svg>',
  uv: '<svg class="ic" viewBox="0 0 24 24"><path d="M3 3l8.2 4.8-3.4 3.4z" fill="#b48cff" opacity=".85"/><g transform="rotate(45 14 14)"><rect x="11.5" y="9" width="5" height="13" rx="1.4" fill="currentColor"/><path d="M10.6 5.6h6.8l-1 3.6h-4.8z" fill="currentColor"/><rect x="12.8" y="13" width="2.4" height="3" rx=".6" fill="#b48cff"/></g></svg>',
  heart:
    '<svg class="ic" viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.8 1.3 5.3 3 1.5-1.7 3.1-3 5.3-3 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" fill="currentColor"/></svg>',
  heartbreak:
    '<svg class="ic" viewBox="0 0 24 24"><path d="M11 6.6C9.6 5.3 8.3 4.5 6.7 4.5 3 4.5.9 8.4 2.4 11.8 4.5 16.4 11 20.6 11 20.6l-1.6-6 2.4-2.6-1.9-3.2z" fill="#e0483e"/><path d="M13 6.6c1.4-1.3 2.7-2.1 4.3-2.1 3.7 0 5.8 3.9 4.3 7.3-2.1 4.6-8.6 8.8-8.6 8.8l.6-6.4-2.3-2.4 2.3-3.4z" fill="#e0483e" opacity=".75"/></svg>',
  lock: '<svg class="ic" viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10.5" rx="2" fill="currentColor"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="12" cy="15.3" r="1.5" fill="#000" opacity=".35"/></svg>',
  star: '<svg class="ic" viewBox="0 0 24 24"><path d="M12 2.6l2.8 5.8 6.4.8-4.7 4.4 1.2 6.3L12 16.8l-5.7 3.1 1.2-6.3L2.8 9.2l6.4-.8z" fill="currentColor"/></svg>',
  tv: '<svg class="ic" viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="13" rx="2.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 8.8l5.2 2.7L10 14.2z" fill="currentColor"/><path d="M8 21h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  bag: '<svg class="ic" viewBox="0 0 24 24"><path d="M4.8 8h14.4l-1.3 12.1a1.2 1.2 0 0 1-1.2 1H7.3a1.2 1.2 0 0 1-1.2-1z" fill="currentColor"/><path d="M8.8 10V6.6a3.2 3.2 0 0 1 6.4 0V10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  folder:
    '<svg class="ic" viewBox="0 0 24 24"><path d="M2.5 6.2c0-.7.5-1.2 1.2-1.2h5.2l2.1 2.1h9.3c.7 0 1.2.5 1.2 1.2v10.5c0 .7-.5 1.2-1.2 1.2H3.7c-.7 0-1.2-.5-1.2-1.2z" fill="currentColor"/></svg>',
  noad: '<svg class="ic" viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="13" rx="2.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 20L20 3" stroke="#e0483e" stroke-width="2.4" stroke-linecap="round"/></svg>',
};
const BADGE =
  '<svg class="badge" viewBox="0 0 60 70"><path d="M30 2l6 6 8-2 3 8 8 3-2 8 6 6-6 6 2 8-8 3-3 8-8-2-6 6-6-6-8 2-3-8-8-3 2-8-6-6 6-6-2-8 8-3 3-8 8 2z" fill="#c9a24a" stroke="#8a6a24" stroke-width="1.5"/><circle cx="30" cy="31" r="14" fill="#e3c26a" stroke="#8a6a24" stroke-width="1.5"/><path d="M30 22l2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z" fill="#8a6a24"/><path d="M18 58h24l-3 10H21z" fill="#7a1f1a"/></svg>';
const heartIcons = (n, m = maxHearts()) =>
  [...Array(m).keys()]
    .map(i => ICONS.heart.replace('class="ic"', `class="ic${i < n ? '' : ' off'}"`))
    .join('');
const starIcons = (n, cls = '') =>
  [0, 1, 2]
    .map(i =>
      ICONS.star.replace(
        'class="ic"',
        `class="ic${i < n ? '' : ' off'}" style="animation-delay:${0.15 + i * 0.18}s"`
      )
    )
    .join('');
