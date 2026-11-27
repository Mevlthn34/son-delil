// Kıyafetler ve kalıcı yetenekler.

const WARDROBE = [
  { id: 'lacivert', slot: 'coat', n: 'Lacivert ceket', p: 0, o: { coat: '#1f2a44' } },
  { id: 'balikci', slot: 'coat', n: 'Balıkçı yaka', p: 150, o: { coat: '#3e4a3c', ct: 'turtle' } },
  { id: 'trenc', slot: 'coat', n: 'Bej trençkot', p: 250, o: { coat: '#b89a6a', ct: 'trench' } },
  { id: 'deri', slot: 'coat', n: 'Deri ceket', p: 300, o: { coat: '#1c1c1f', ct: 'leather' } },
  {
    id: 'takim',
    slot: 'coat',
    n: 'Yelekli takım',
    p: 400,
    r: 2,
    o: { coat: '#4a4f58', ct: 'vest', tie: '#8a1f1f' },
  },
  { id: 'hat0', slot: 'hat', n: 'Şapkasız', p: 0, o: {} },
  { id: 'kasket', slot: 'hat', n: 'Kasket', p: 200, o: { hat: 'cap', hc: '#5b5f66' } },
  { id: 'fotr', slot: 'hat', n: 'Fötr şapka', p: 350, o: { hat: 'fedora', hc: '#3a3128' } },
  { id: 'acc0', slot: 'acc', n: 'Aksesuarsız', p: 0, o: {} },
  { id: 'gozluk', slot: 'acc', n: 'Yuvarlak gözlük', p: 120, o: { rg: 1 } },
  { id: 'atki', slot: 'acc', n: 'Kırmızı atkı', p: 180, o: { scarf: '#9e2b25' } },
  { id: 'rozet', slot: 'acc', n: 'Altın rozet', p: 0, r: 3, o: { pin: 1 } },
];
const PERKS = [
  {
    id: 'goz',
    n: 'Keskin Göz',
    d: 'Olay yerine girdiğinde deliller 2 saniye parlar.',
    p: 400,
    ic: 'lens',
  },
  {
    id: 'ikna',
    n: 'Soğukkanlılık',
    d: 'Her sorguda ilk yanlış delil can götürmez.',
    p: 600,
    ic: 'eye',
  },
  { id: 'can', n: 'Yedek Can', d: 'Vakalara 3 yerine 4 canla başlarsın.', p: 900, ic: 'heart' },
  { id: 'enerji', n: 'Enerji Deposu', d: "En fazla enerji 5'ten 7'ye çıkar.", p: 500, ic: 'bolt' },
];
const hasPerk = k => (state.perks || []).includes(k);
const maxHearts = () => (hasPerk('can') ? 4 : 3);
function playerLook(w = state.wear) {
  const o = { ...AVATARS[state.av] };
  ['coat', 'hat', 'acc'].forEach(sl => {
    const it = WARDROBE.find(x => x.id === w[sl]);
    if (it) Object.assign(o, it.o);
  });
  return o;
}
