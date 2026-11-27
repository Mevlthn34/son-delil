// Vaka listesi ve her vakanın bölüm adları.

const CASES = [
  { id: 1, t: "Galata'da Ölüm", s: 'Bir gazeteci, bir termos çay' },
  { id: 2, t: "Kadıköy'de Mat", s: 'Kilitli bir oda, yarım kalmış bir oyun' },
  { id: 3, t: 'Son Vapur', s: 'Kalkarken 41 yolcu vardı, varınca 40' },
  { id: 4, t: "Balat'ta Sahte İmza", s: 'Bir antikacı, bir sahte belge', soon: 1 },
  { id: 5, t: "Büyükada'da Son Akşam", s: 'Sezon finali', soon: 1 },
];
const PHASE_NAMES = {
  1: ['Olay yeri', 'Son 24 saat', 'Laboratuvar', 'Kafe', 'Son sorgu'],
  2: ['Olay yeri', 'Ozan', 'Nermin', 'Çekmece', 'Son sorgu'],
  3: ['Olay yeri', 'Kamera ve Kaan', 'Gizem', 'Kayıp eşya', 'Son sorgu'],
};

const VICTIMS = {
  1: {
    look: { skin: '#efc7a8', hair: '#2a1d16', style: 'long', coat: '#3a4458', shirt: '#e8e4da' },
    rows: () => [
      ['AD SOYAD', 'Leyla Demir'],
      ['YAŞ · DOĞUM', '34 · 14 Mart 1992'],
      ['MESLEK', 'Araştırmacı gazeteci'],
      [
        'ÖLÜM SEBEBİ',
        state.ev.includes('lab') ? 'Zehirlenme (yüksük otu)' : 'Belirsiz, laboratuvar bekleniyor',
      ],
    ],
    facts: () => [
      "Galata'da yalnız yaşıyordu.",
      'Eski nişanlısı: Can Erdem.',
      state.met.includes('selma') && 'Editörü: Selma Arıkan.',
      state.tl.includes('selma') && 'Kahve Durağı hakkında bir dosya hazırlıyordu.',
    ],
  },
  2: {
    look: {
      skin: '#e2b896',
      hair: '#d8d4cc',
      style: 'short',
      coat: '#4a3a2e',
      shirt: '#e8e4da',
      age: 1,
      glasses: 1,
      must: '#cfcac2',
    },
    rows: () => [
      ['AD SOYAD', 'Turgut Ersoy'],
      ['YAŞ', '67'],
      ['MESLEK', 'Emekli satranç ustası, kulüp başkanı'],
      [
        'ÖLÜM SEBEBİ',
        state.ev.includes('otopsi')
          ? 'Başa darbe (bronz bir cisim)'
          : 'Başa darbe, otopsi bekleniyor',
      ],
    ],
    facts: () => [
      "Moda Satranç Kulübü'nün başkanı.",
      "Kulübü babası Rıza Ersoy 1968'de kurmuş.",
      'Tek akrabası: yeğeni Ozan Ersoy.',
      state.ev.includes('dokum') &&
        "Kulüp hesabındaki 240.000 TL'lik açığı genel kurulda açıklayacaktı.",
    ],
  },
  3: {
    look: { skin: '#f0c9a6', hair: '#3a2418', style: 'long', coat: '#2e4a5a', shirt: '#e8e4da' },
    rows: () => [
      ['AD SOYAD', 'Deniz Aral'],
      ['YAŞ', '31'],
      ['MESLEK', 'Mimar, Aral & Kaya Mimarlık'],
      [
        'ÖLÜM SEBEBİ',
        state.ev.includes('adli')
          ? 'Boğulma. Kollarında tutulma izleri var.'
          : 'Boğulma, adli tıp raporu bekleniyor',
      ],
    ],
    facts: () => [
      "Karaköy'den 23:45'te kalkan son vapura bindi.",
      "Kadıköy'de vapurdan inmedi. Sabah Haydarpaşa açıklarında bulundu.",
      'İş ortağı: Emre Kaya. Asistanı: Gizem Tan.',
      state.ev.includes('rapor') &&
        'Ortağının yürüttüğü bir inşaattaki düşük kaliteli betonu belediyeye bildirecekti.',
    ],
  },
};
