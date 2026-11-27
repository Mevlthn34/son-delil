// Delil metinleri ve zaman çizelgesi olayları.

const EVIDENCE = {
  canta: {
    t: "Deniz'in çantası",
    d: 'Arka güvertedeki bankta kalmış. İçinde dizüstü bilgisayar, bir dosya ve vapur bileti var.',
    i: 'canta',
  },
  rapor: {
    t: 'Beton test raporu',
    d: 'Ataşehir\'deki bir site inşaatı. Projede C35 beton yazıyor, numunelerde C20 çıkmış. Kenarda el yazısı: "Pazartesi belediyeye. — G."',
    i: 'rapor',
  },
  atki: {
    t: 'Korkuluktaki atkı',
    d: "Deniz'in kırmızı atkısı, korkuluğun dış tarafına takılı kalmış.",
    i: 'atki',
  },
  korkuluk: {
    t: 'Kazınmış korkuluk',
    d: 'Korkuluğun beyaz boyası taze kazınmış. Burada bir boğuşma olmuş.',
    i: 'korkuluk',
  },
  kamera: {
    t: 'Arka güverte kamerası',
    d: 'Lensinde silinmeye çalışılmış bir el izi var. Kayıtlar merkeze gönderildi.',
    i: 'kamera',
  },
  elizi: {
    t: 'Gizli delil: Eldiven izi',
    d: 'UV ışığında kamera kutusunda deri eldiven izi görünüyor. Kamerayı kapatan kişi eldiven takıyormuş.',
    i: 'elizi',
  },
  kayit: {
    t: 'Kamera kaydı',
    d: '23:46 Deniz bankta. 23:52 Kaan ile tartışıyor. 23:57 korkulukta yalnız. 00:00 gri paltolu, logolu şemsiyeli biri kameraya uzanıyor. 00:01–00:05 kayıt yok. 00:06 güverte boş.',
    i: 'kayit',
  },
  adli: {
    t: 'Adli tıp raporu',
    d: 'Ölüm boğulma. İki kolunda da parmak izi biçiminde morluklar var: biri onu kollarından tutup zorlamış.',
    i: 'adli',
  },
  kantin: {
    t: 'Kantin fişi',
    d: "Vapur kantini, iç salon. 23:58, 1 çay. Kaan'ın cüzdanından çıktı.",
    i: 'kantin',
  },
  arama: {
    t: "Gizem'in arama kaydı",
    d: "23:30'da Emre Kaya aramış, 2 dakika konuşmuşlar.",
    i: 'arama',
  },
  semsiye: {
    t: 'Logolu şemsiye',
    d: 'Vapurun kayıp eşya dolabından. Üzerinde "ARAL & KAYA MİMARLIK" yazıyor. Sapındaki parmak izleri Emre Kaya\'ya ait.',
    i: 'semsiye',
  },
  turnike: {
    t: 'İstanbulkart kaydı',
    d: "Emre Kaya'nın kartı: Karaköy iskelesi giriş 23:41, Kadıköy iskelesi çıkış 00:09.",
    i: 'turnike',
  },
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
  v_found: ['07:30', 'Deniz Aral Haydarpaşa açıklarında bulundu.'],
  v_board: ['23:46', "Vapur Karaköy'den kalktı. Deniz arka güvertede."],
  v_kaan: ['23:52', 'Kaan ile Deniz arka güvertede tartıştı.'],
  v_tea: ['23:58', 'Kaan iç salondaki kantinden çay aldı.'],
  v_cam: ['00:00', 'Gri paltolu biri kameraya uzandı. Kayıt beş dakika kesildi.'],
  v_call: ['23:30', "Emre Kaya, Gizem'i arayıp Deniz'in nerede olduğunu sordu."],
  v_exit: ['00:09', 'Emre Kaya Kadıköy iskelesinden çıktı.'],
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
