// Delil metinleri ve zaman çizelgesi olayları.

const EVIDENCE = {
  tel: {
    t: 'Kilitli telefon',
    d: 'Ekranı çatlak ama çalışıyor. 4 haneli şifreyle korunuyor.',
    i: 'tel',
  },
  termos: {
    t: 'Termos',
    d: 'İçinde biraz çay kalmış. Kapağında kurbanın parmak izleri var.',
    i: 'termos',
  },
  iz: {
    t: 'Islak ayak izleri',
    d: 'Erkek ayakkabısı, 44 numara. Sokağın çıkışına doğru gidiyor.',
    i: 'iz',
  },
  fis: {
    t: 'Kafe fişi',
    d: '"Kahve Durağı, Galata. Saat 00:40. Termos doldurma: 1 adet."',
    i: 'fis',
  },
  lab: {
    t: 'Laboratuvar raporu',
    d: 'Termostaki çayda yüksük otu zehri bulundu. Etkisi 30–40 dakikada başlar.',
    i: 'lab',
  },
  not: {
    t: 'Telefondaki not',
    d: '"Kahve Durağı dosyası. Cuma günü Selma\'ya teslim. Kaynakla gece buluşacağım."',
    i: 'not',
  },
  mesaj: {
    t: "Selma'nın mesajı",
    d: '"Bu haberi yayınlarsan ikimiz de mahkemelik oluruz. Daha fazla kanıt getir."',
    i: 'mesaj',
  },
  defter: {
    t: 'Borç defteri',
    d: 'Yüksek faizle para verilen onlarca isim. Son sayfada: "L.D. — soru soruyor. Halledilecek."',
    i: 'defter',
  },
  bitki: {
    t: 'Saksıdaki çiçekler',
    d: 'Mor, çan biçimli çiçekler. Yüksük otu. Kafenin arka bahçesinde, yaprakları koparılmış.',
    i: 'bitki',
  },
  anahtar: {
    t: 'Gizli delil: Anahtarlık',
    d: 'UV ışığında görünen bir anahtarlık: "KAHVE DURAĞI · ARKA KAPI". Üzerinde kurbanın değil, başka birinin parmak izleri var.',
    i: 'anahtar',
  },
  saat: {
    t: 'Kırık kol saati',
    d: "Kurbanın bileğinden fırlamış. Camı kırık, akrep ve yelkovan 23:20'de durmuş.",
    i: 'saat',
  },
  skor: {
    t: 'Skor kâğıdı',
    d: "23:05'te başlamış bir oyun. Beyaz: T. Ersoy. Siyahın adı yazılmamış. 14. hamlede yarım kalmış, siyahın hamleleri başka bir el yazısıyla.",
    i: 'skor',
  },
  kilit: {
    t: 'Kapı kilidi',
    d: 'Yaylı kilit. Kapı kapanınca kendiliğinden kilitleniyor. Odanın kilitli kalması için kimsenin içeride olması gerekmez.',
    i: 'kilit',
  },
  raf: {
    t: 'Kupa rafındaki boşluk',
    d: 'Raftaki tozda bir kupanın izi var. Kupa yerinde yok.',
    i: 'raf',
  },
  ozannot: {
    t: "Ozan'ın notu",
    d: '"Dayı, akşam uğrayacağım. Son kez yardım et. Lütfen. — Ozan"',
    i: 'ozannot',
  },
  kol: {
    t: 'Gizli delil: Kapı kolu',
    d: 'UV ışığında kapının iç kolunda silinmiş kan izleri görünüyor. Katil çıkarken kapıyı kendi eliyle açmış.',
    i: 'kol',
  },
  otopsi: {
    t: 'Otopsi raporu',
    d: 'Başın arkasına ağır, köşeli bir cisimle darbe. Yarada bronz zerrecikleri var. Ölüm 23:00–23:30 arası.',
    i: 'otopsi',
  },
  taksi: {
    t: 'Taksi fişi',
    d: "Moda → Ayrılık Çeşmesi. Biniş saati 22:52. Ozan'ın cebinden çıktı.",
    i: 'taksi',
  },
  cizelge: {
    t: 'Temizlik çizelgesi',
    d: 'Koridordaki çizelge. Dün gece: "Üst kat — 23:30 — N.A."',
    i: 'cizelge',
  },
  tanik: {
    t: "Nermin Hanım'ın ifadesi",
    d: '23:15 civarı bir tartışma duydu: "Genel kurulda her şeyi anlatacağım." 23:30\'da çıkarken Hakan Sezer\'in arabası kapıdaydı.',
    i: 'tanik',
  },
  dokum: {
    t: 'Banka dökümü',
    d: 'Kulüp hesabından son altı ayda 240.000 TL çekilmiş. Turgut Bey\'in el yazısıyla: "H.S. — genel kurulda açıklanacak."',
    i: 'dokum',
  },
  kupa: {
    t: 'Bronz kupa',
    d: "Hakan Sezer'in kulüpteki dolabında, havluya sarılı bulundu. Köşesinde kan izi var.",
    i: 'kupa',
  },
  kasa: {
    t: 'Kasa kaydı',
    d: "Dün gece 00:40'ta termos doldurma işlemi. Kasayı açan: Burak T.",
    i: 'kasa',
  },
};
const PHONE_UNLOCKED = {
  t: 'Kurbanın telefonu',
  d: 'Son gelen arama: Can Erdem, 01:12, 23 saniye. Yarım kalmış bir mesaj: "Ona güvenme, o"',
};
const TIMELINE = {
  k_found: ['08:10', 'Temizlikçi kapıyı çilingire açtırdı, Turgut Bey ölü bulundu.'],
  k_game: ['23:05', 'Turgut Bey biriyle satranç oynamaya başladı.'],
  k_watch: ['23:20', "Turgut Bey'in saati kırıldı."],
  k_ozan: ['22:30', "Ozan kulübe geldi, para istedi. 22:52'de taksiyle ayrıldı."],
  k_nermin: ['23:15', 'Nermin Hanım üst kattan bir tartışma duydu.'],
  k_car: ['23:30', "Hakan Sezer'in arabası kulübün önündeydi."],
  find: ['01:30', 'Leyla Demir ara sokakta ölü bulundu.'],
  fis: ['00:40', "Kahve Durağı'nda termosu dolduruldu."],
  call: ['01:12', 'Can Erdem kurbanı aradı. 23 saniye konuştular.'],
  lab: ['00:40 – 01:20', 'Çaydaki zehir yaklaşık 30–40 dakikada etkisini gösterdi.'],
  can: ['01:25', 'Can olay yerine geldi, kurbanı yerde buldu ve kaçtı.'],
  selma: ['Son haftalar', "Leyla, Kahve Durağı'nın sahibini araştırıyordu."],
  kasa: ['00:40', 'Termosu dolduran kişi: Burak T. (kasa kaydı)'],
};
