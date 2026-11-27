// Vaka 1: Galata'da Ölüm.

const SCENE1 = [
  { x: 64, y: 75, k: 'tel' },
  { x: 18, y: 81, k: 'termos' },
  { x: 50, y: 87, k: 'iz' },
  { x: 83, y: 81, k: 'fis' },
];
const DEC1 = [
  { x: 11, y: 62, t: 'Çöp kutusu. İçinde sadece ıslak gazeteler var.' },
  { x: 83, y: 31, t: 'Eski bir konser afişi. Yağmurdan ıslanmış.' },
  { x: 31, y: 73, t: 'Boş bir su şişesi. Haftalardır burada gibi.' },
  { x: 33, y: 94, t: 'Mazgal. Yağmur suyu akıyor, başka bir şey yok.' },
];
const CAFE_SPOTS = [
  { x: 21, y: 70, k: 'defter' },
  { x: 73, y: 46, k: 'bitki' },
  { x: 52, y: 61, k: 'kasa' },
];
const CAFE_DECOYS = [
  { x: 21, y: 10, t: 'Kahve çekirdeği kavanozları. Sıradan.' },
  { x: 72, y: 10, t: 'Fincanlar ve bir çaydanlık.' },
  { x: 26, y: 35, t: 'Menü tahtası. Termos doldurma 40 lira.' },
  { x: 82, y: 66, t: 'Espresso makinesi. Hâlâ ılık.' },
];
const CASE1_ACCUSATION = {
  suspects: ['can', 'selma', 'burak'],
  killer: 'burak',
  deny: {
    can: 'Ben onu kurtarmaya gittim! Vardığımda çoktan yerdeydi!',
    selma: 'Ben onun editörüydüm! Haberini korumaya çalışıyordum!',
  },
  proof: [
    {
      ask: "Önce fırsat. Leyla'nın içtiği çaya ulaşabildiğini neyle kanıtlarız?",
      title: 'FIRSAT',
      ok: ['fis', 'kasa', 'termos', 'anahtar'],
      me: {
        kasa: "Kasa kaydı açık: termosu gece 00:40'ta sen doldurdun.",
        fis: "Leyla'nın cebindeki fiş senin kafenden. 00:40, termos doldurma.",
        anahtar:
          'Olay yerinde senin kafenin arka kapı anahtarlığı vardı. Üzerinde senin parmak izlerin. O gece oradaydın.',
        termos:
          "Leyla'yı öldüren çay bu termostaydı. Ve termosu senin kafende, gece 00:40'ta sen doldurdun.",
        def: 'Termosu sen doldurdun.',
      },
      r: 'O... sıradan bir siparişti!',
      hint: "Bu yetmez. Leyla'nın çayına onun ulaşabildiğini göstermeliyiz. Termos nerede ve kim tarafından dolduruldu?",
    },
    {
      ask: 'Şimdi yöntem. Zehir nereden geldi?',
      title: 'YÖNTEM',
      ok: ['bitki', 'lab'],
      me: {
        lab: 'Laboratuvar raporu açık: çaydaki zehir yüksük otu. Senin bahçende de yaprakları koparılmış yüksük otları var.',
        bitki:
          "Bahçendeki çiçekler yüksük otu ve yaprakları koparılmış. Leyla'nın çayındaki zehir de tam olarak bu.",
        def: 'Zehir senin bahçenden geldi.',
      },
      r: 'Bahçeme herkes girebilir!',
      hint: 'Zehrin kaynağını göstermeliyiz. Laboratuvar ne buldu, kafede ne gördük?',
    },
    {
      ask: 'Son olarak motif. Neden öldürsün?',
      title: 'MOTİF',
      ok: ['defter', 'not'],
      me: {
        defter:
          'Leyla senin yasa dışı borç defterini ortaya çıkarmak üzereydi. Defterinde yazıyor: "L.D. soru soruyor. Halledilecek."',
        not: 'Leyla\'nın notu açık: "Kahve Durağı dosyası." Senin kafende dönen yasa dışı borç işini ortaya çıkarmak üzereydi.',
        def: 'Leyla seni ortaya çıkarmak üzereydi.',
      },
      r: '...',
      hint: "Neden öldürsün? Leyla'nın onun hakkında neyi ortaya çıkaracağını gösteren bir şey bul.",
    },
  ],
};
async function case1(resume) {
  state.cid = 1;
  state.ev = [];
  state.hearts = maxHearts();
  state.inCase = true;
  state.tl = [];
  state.notes = {};
  state.met = [];
  state.telOpen = false;
  state.bonus = false;
  EVIDENCE.tel.t = 'Kilitli telefon';
  EVIDENCE.tel.d = 'Ekranı çatlak ama çalışıyor. 4 haneli şifreyle korunuyor.';
  let p = 0;
  const ck = resume ? loadCheckpoint() : null;
  if (ck && ck.cid === 1) {
    p = ck.p;
    state.ev = ck.ev || [];
    state.tl = ck.tl || [];
    state.notes = ck.notes || {};
    state.met = ck.met || [];
    state.hearts = Math.min(maxHearts(), ck.hearts || maxHearts());
    state.telOpen = !!ck.telOpen;
    state.bonus = !!ck.bonus;
    if (state.telOpen) Object.assign(EVIDENCE.tel, PHONE_UNLOCKED);
  } else clearCheckpoint();
  hud();
  // phase list for retries
  const phases = [
    async () => {
      // briefing + scene
      await scene('office', { rain: 1, drone: 1 });
      await chapter('VAKA 1 · 01:50', "GALATA'DA ÖLÜM");
      await say(
        'nevzat',
        "{ad}, gece ikiye geliyor ve Galata'da bir kadın ölü bulundu. Son saatlerini çıkar.",
        'serious'
      );
      await say('nevzat', 'Bir de kuralı unutma: delilsiz suçlama yok.', 'neutral');
      await fade(1);
      hidePor();
      $('dlg').classList.remove('on');
      setBg('city', { rain: 1, siren: 1, drone: 1 });
      await fade(0);
      siren(4);
      await chapter('GALATA · 02:05', 'OLAY YERİ');
      $('siren').classList.remove('on');
      await scene('alley', { rain: 1, drone: 1 });
      await say(
        'selin',
        'Leyla Demir, 34, gazeteci. Yarım saat önce ölmüş, darp izi yok. Zehirlenme olabilir.',
        'serious'
      );
      await say(
        'kerem',
        'Etrafı dikkatlice tara {ad}. Takılırsan büyüteç var. Ben de... kahve bulamadım, onu da yazalım bir kenara.',
        'neutral',
        'l'
      );
      await investigate(SCENE1, 'OLAY YERİ', DEC1, { x: 30, y: 89, k: 'anahtar' });
      addTimeline('find');
      await say('kerem', 'Güzel. Telefonu açarsak son saatlerini öğreniriz.', 'neutral', 'l');
      await say(
        'selin',
        'Termosu laboratuvara götürüyorum. Kerem, içinden bir yudum almayı aklından bile geçirme.',
        'smile'
      );
      await say('kerem', 'Bir kere oldu o...', 'neutral', 'l');
    },
    async () => {
      // timeline + Can
      await scene('board', { drone: 1 });
      await chapter('MERKEZ · 06:30', 'SON 24 SAAT');
      await say(
        'kerem',
        'Telefon hâlâ kilitli. Şifreyi bulmamız lazım. Vaka dosyasına bir bak, belki işe yarar bir şey vardır.',
        'neutral',
        'l'
      );
      $('fileBtn').classList.add('ping');
      $('dlg').classList.remove('on');
      hidePor();
      if (!state.telOpen) {
        await keypad('1992');
        state.telOpen = true;
      }
      Object.assign(EVIDENCE.tel, PHONE_UNLOCKED);
      addTimeline('call');
      await say(
        'kerem',
        "Açıldı! Doğum yılı. Herkes böyle yapıyor, benim şifrem de... neyse. Son arama 01:12'de, Can Erdem'den.",
        'smile',
        'l'
      );
      await gain('tel', true);
      toast('Delil güncellendi: Kurbanın telefonu');
      await narr(
        "Leyla Demir'in son saatleri: 00:40'ta Galata'daki Kahve Durağı'nda termosunu doldurtuyor. 01:12'de Can Erdem onu arıyor. 01:30'da ara sokakta bulunuyor."
      );
      await say(
        'kerem',
        'Can Erdem, kurbanın eski nişanlısı. Sorgu odasında bekliyor.',
        'neutral',
        'l'
      );
      await scene('interro', { drone: 1 });
      await chapter('SORGU · 07:15', 'CAN ERDEM');
      await say(
        'can',
        "Leyla'ya ne olduğunu haberlerden duydum... Benim bununla hiçbir ilgim yok!",
        'surprised',
        'l'
      );
      await say(
        'kerem',
        'İfadesini dinle. Yalan söylediği yeri bulunca doğru delili göster. Yanlış delil can götürür.',
        'neutral',
        'r'
      );
      hidePor();
      await interrogate('can', [
        {
          s: "Leyla'yla aylardır konuşmuyoruz. Ayrıldığımızdan beri tek kelime bile.",
          ev: ['tel'],
          me: "Telefon kaydına göre dün gece 01:12'de onu aramışsın.",
          r: ['...Tamam, aradım. Bana mesaj atmıştı, korkmuş gibiydi.'],
          note: "Gece 01:12'de Leyla'yı aradığını itiraf etti.",
        },
        {
          s: 'Dün gece evden hiç çıkmadım.',
          ev: ['iz'],
          me: 'Olay yerinde 44 numara ıslak ayak izleri var. Senin ayakkabıların da hâlâ ıslak.',
          r: [
            'Evet, oraya gittim! Yardım istedi, koştum. Ama vardığımda yerde yatıyordu.',
            'Panikledim ve kaçtım. Özür dilerim...',
          ],
          note: "Olay yerine gitti, Leyla'yı yerde bulup kaçtı. Ayak izleri onun.",
        },
        { s: "Leyla'nın kimseyle bir sorunu yoktu. Herkes onu severdi.", ev: null },
      ]);
      await say(
        'can',
        'Dün gece bir kafede bir haber kaynağıyla buluşacağını söylemişti. Son mesajı yarım kaldı: "Ona güvenme, o..."',
        'neutral',
        'l'
      );
      addTimeline('can');
      note('can', 'Leyla bir kafede bir haber kaynağıyla buluşacakmış.');
    },
    async () => {
      // lab + phone + Selma
      await scene('lab', { drone: 1 });
      await say(
        'selin',
        'Sonuç geldi. Termostaki çayda yüksük otu zehri var. Çay 00:40 civarında zehirlenmiş.',
        'serious'
      );
      await gain('lab');
      addTimeline('lab');
      hud();
      await say(
        'kerem',
        "Telefonunda bir not ve editörü Selma Arıkan'dan gelen bir mesaj bulduk.",
        'neutral',
        'l'
      );
      await gain('not');
      await gain('mesaj');
      hud();
      await scene('interro', { drone: 1 });
      await chapter('SORGU · 10:00', 'SELMA ARIKAN');
      await say('selma', 'Leyla benim en iyi muhabirimdi. Bu korkunç bir şey.', 'serious', 'l');
      hidePor();
      await interrogate('selma', [
        {
          s: 'Leyla son zamanlarda önemli bir haber üzerinde çalışmıyordu.',
          ev: ['not', 'mesaj'],
          me: 'Leyla\'nın notunda "Kahve Durağı dosyası, Cuma günü Selma\'ya teslim" yazıyor. Siz de ona "daha fazla kanıt getir" diye yazmışsınız.',
          r: [
            "...Haklısınız. Kahve Durağı'nın sahibi Burak Tunç'u araştırıyordu.",
            'Kafenin arka odasında yüksek faizle borç para verdiğini söylüyordu. Ama kanıtı yoktu, ben de yayınlamak istemedim.',
          ],
          note: "Leyla, Kahve Durağı sahibi Burak Tunç'un yasa dışı borç verme işini araştırıyormuş.",
        },
        { s: 'Dün gece saat on birde eve gittim, sabaha kadar uyudum.', ev: null },
        { s: "Leyla'nın kafede kiminle buluştuğunu bilmiyorum.", ev: null },
      ]);
      addTimeline('selma');
      if (!state.met.includes('burak')) state.met.push('burak');
      note('burak', "Kahve Durağı'nın sahibi. Leyla onu araştırıyordu.");
      await say(
        'kerem',
        'Burak Tunç... Leyla gece termosunu nerede doldurtmuştu, hatırlıyor musun {ad}? Kafeye gidiyoruz.',
        'serious',
        'r'
      );
    },
    async () => {
      // cafe
      await scene('cafe', { drone: 1 });
      await chapter('KAHVE DURAĞI · 11:20', 'KAFE İNCELEMESİ');
      await say(
        'kerem',
        'Arama iznimiz var. Sen her yeri tara, ben de espresso makinesini... delil olarak inceleyeceğim.',
        'smile',
        'l'
      );
      await investigate(CAFE_SPOTS, 'KAFE', CAFE_DECOYS);
      await say(
        'kerem',
        'Elimizde bir saksı çiçek, bir defter, bir kasa kaydı var. Hangisi neyi kanıtlıyor, sorguda sen bulacaksın.',
        'serious',
        'l'
      );
    },
    async () => {
      // Burak + accusation
      await scene('interro', { drone: 1 });
      await chapter('SORGU · 13:00', 'BURAK TUNÇ');
      await say(
        'burak',
        'Ben dürüst bir esnafım. Size çay ısmarlayayım mı? ...Peki, ısmarlamayayım.',
        'smile',
        'l'
      );
      hidePor();
      await interrogate('burak', [
        {
          s: 'Bu kadını tanımıyorum, hayatımda görmedim.',
          ev: ['fis'],
          me: "Leyla'nın cebinden senin kafenin fişi çıktı. Saat 00:40, termos doldurma.",
          r: ['Günde yüzlerce müşteri geliyor, hepsini hatırlayacak değilim!'],
          note: 'Kurbanı tanımadığını söyledi ama fiş onun kafesinden.',
        },
        {
          s: "Dün gece saat 00:30'da kafeyi kapattım ve eve gittim.",
          ev: ['kasa'],
          me: "Kasa kaydı 00:40'ta açılmış. Termosu dolduran da sensin, Burak T.",
          r: ['...Belki biraz geç kapatmışımdır. Ne olmuş yani?'],
          note: "00:30'da kapattığını söyledi, ama 00:40'ta kasada termos doldurmuş.",
        },
        {
          s: 'Kafemde zehirli hiçbir şey yok. Bahçedekiler süs bitkisi.',
          ev: ['bitki', 'lab'],
          me: "Bahçendeki çiçekler yüksük otu. Leyla'nın çayındaki zehir de tam olarak bu.",
          r: ['Bunlar... bunlar sadece çiçek!'],
          note: 'Bahçesindeki yüksük otlarının zehirli olduğunu inkâr etti.',
        },
        {
          s: 'Leyla Demir diye birinin beni araştırdığından haberim bile yoktu.',
          ev: ['defter'],
          me: 'Borç defterinin son sayfasında "L.D. — soru soruyor. Halledilecek." yazıyor. L.D.: Leyla Demir.',
          r: ['Her gün gelip soru soruyordu! Ama bu bir şey kanıtlamaz!'],
          note: "Leyla'nın kendisini araştırdığını biliyormuş.",
        },
      ]);
      await say(
        'kerem',
        'Tamam {ad}. Elimizde yeterince şey var. Şimdi katili suçla ve kanıtla.',
        'serious',
        'r'
      );
      hidePor();
      await chapter('SON AŞAMA', 'SUÇLAMA');
      await accuse(CASE1_ACCUSATION);
      flash();
      sting();
      await bigText('İTİRAF', '#f2b04a');
      await say('burak', '...Tamam. Yeter.', 'serious', 'l');
      await say(
        'burak',
        'O defter çıksaydı her şeyim biterdi. Termosunu doldururken... bir an düşündüm ve yaptım.',
        'serious',
        'l'
      );
      await say(
        'nevzat',
        'Burak Tunç tutuklandı. İyi iş çıkardın {ad}, delillerle adım adım.',
        'smile'
      );
      await say('kerem', 'Ben bir süre kafelerden kahve almam herhalde.', 'neutral', 'l');
    },
  ];
  return runPhases(1, phases, p);
}
