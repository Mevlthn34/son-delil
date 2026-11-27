// Vaka 3: Son Vapur.

const FERRY_SPOTS = [
  { x: 22, y: 67, k: 'canta' },
  { x: 42, y: 52, k: 'korkuluk' },
  { x: 56, y: 56, k: 'atki' },
  { x: 80, y: 20, k: 'kamera' },
];
const FERRY_DECOYS = [
  { x: 81, y: 55, t: 'Can simidi. Yerinde, hiç kullanılmamış.' },
  { x: 16, y: 49, t: "Bir martı. Kerem'in simidine göz dikmiş." },
  { x: 42, y: 68, t: 'Yarım kalmış bir çay. Soğumuş.' },
  { x: 89, y: 72, t: 'Can yeleği dolabı. Kilitli, eksik yok.' },
];
const CASE3_ACCUSATION = {
  suspects: ['kaan', 'gizem', 'emre'],
  killer: 'emre',
  wrong:
    "Deliller bu kişiyi göstermiyor. Saat 00:00'da kamerayı kim kapattı, o şemsiye kimin? Bir daha düşün.",
  deny: {
    kaan: "Ben 23:58'de iç salonda çay alıyordum! Fişi gördünüz!",
    gizem: 'Ben o gece evdeydim! Vapurda bile değildim!',
  },
  proof: [
    {
      ask: 'Önce fırsat. O gece vapurda olduğunu neyle kanıtlarız?',
      title: 'FIRSAT',
      ok: ['turnike', 'kayit', 'semsiye'],
      me: {
        turnike: "Kartın 23:41'de Karaköy'den girmiş, 00:09'da Kadıköy'den çıkmış. O vapurdaydın.",
        kayit:
          "Kamera saat 00:00'da arka güvertede gri paltolu, logolu şemsiyeli birini gösteriyor. O sendin.",
        semsiye:
          'Ofisinizin logolu şemsiyesi vapurun kayıp eşya dolabından çıktı. Sapında senin parmak izlerin var.',
        def: 'O gece vapurdaydın.',
      },
      r: 'Vapura binmek suç mu?',
      hint: 'Vapura bindiğini ve indiğini gösteren bir kayıt lazım. Kartı nerede okutuldu?',
    },
    {
      ask: 'Şimdi kamera. Kayıt neden beş dakika kesildi?',
      title: 'KAMERA',
      ok: ['kayit', 'kamera', 'elizi'],
      me: {
        kayit:
          "Saat 00:00'da kameraya uzanan bir el var. Sonra beş dakika kayıt yok. Kamerayı sen kapattın.",
        kamera:
          'Kameranın lensinde silinmeye çalışılmış bir el izi var. Kimse görmesin diye kapattın.',
        elizi: 'Kamera kutusunda deri eldiven izi var. O gece eldivenlerin elindeydi.',
        def: 'Kamerayı sen kapattın.',
      },
      r: 'Kamerayla ne işim olur benim!',
      hint: 'Kayıttaki boşluktan hemen önceki kareye bak. Biri kameraya ne yapıyor?',
    },
    {
      ask: 'Nasıl oldu?',
      title: 'YÖNTEM',
      ok: ['adli', 'korkuluk', 'atki'],
      me: {
        adli: 'Kollarında tutulma izleri var. Onu kollarından tutup korkuluktan ittin.',
        korkuluk: 'Korkuluğun boyası taze kazınmış. Orada boğuştunuz, sonra onu ittin.',
        atki: 'Atkısı korkuluğun dış tarafına takılı kaldı. Düşerken takıldı.',
        def: 'Onu korkuluktan ittin.',
      },
      r: '...',
      hint: 'Adli tıp raporu kollarında ne buldu? Korkulukta ne vardı?',
    },
    {
      ask: 'Son olarak motif. Neden?',
      title: 'MOTİF',
      ok: ['rapor'],
      me: {
        rapor:
          "Ataşehir'deki inşaatta C35 yerine C20 beton kullandın. Deniz bunu pazartesi belediyeye bildirecekti.",
        def: 'Rapor yüzünden.',
      },
      r: '...',
      hint: 'Deniz pazartesi belediyeye ne götürecekti? Çantasında ne vardı?',
    },
  ],
};

async function case3(resume) {
  const p = beginCase(3, resume);
  const phases = [
    async () => {
      await scene('office', { drone: 1 });
      await chapter('VAKA 3 · 07:00', 'SON VAPUR');
      await say(
        'nevzat',
        "{ad}, dün gece Karaköy'den kalkan son vapura 41 yolcu binmiş, Kadıköy'de 40 kişi inmiş. Eksik yolcu bu sabah denizde bulundu.",
        'serious'
      );
      await scene('vapur', { drone: 1 });
      await chapter('KADIKÖY İSKELESİ · 07:30', 'ARKA GÜVERTE');
      await say(
        'selin',
        'Deniz Aral, 31, mimar. Boğulma gibi görünüyor ama kollarında izler var. Kesin sonucu raporda yazarım. Bir de karaya çıkalım, vapurda midem bulanıyor.',
        'serious'
      );
      await say(
        'kerem',
        'En son arka güvertede görülmüş. Her şeye bak {ad}. O martı da simidime bakıyor, haberin olsun.',
        'neutral',
        'l'
      );
      await investigate(FERRY_SPOTS, 'ARKA GÜVERTE', FERRY_DECOYS, { x: 86, y: 28, k: 'elizi' });
      addTimeline('v_found');
      addTimeline('v_board');
      await say(
        'kerem',
        'Çantasında bir rapor var, bak. Kamera da kayıt almış ama biri lense dokunmuş. Kayıtları merkezde inceleyelim.',
        'serious',
        'l'
      );
      await gain('rapor');
      hud();
    },
    async () => {
      await scene('office', { drone: 1 });
      await chapter('MERKEZ · 09:00', 'KAMERA KAYITLARI');
      await say(
        'kerem',
        'Kayıt cihazı arızalı, saatler silinmiş. Kareleri vapurun yoluna göre sen sırala.',
        'neutral',
        'l'
      );
      hidePor();
      $('dlg').classList.remove('on');
      await cameraPuzzle(CCTV_FRAMES);
      await gain('kayit');
      hud();
      addTimeline('v_kaan');
      addTimeline('v_cam');
      await say(
        'kerem',
        "23:52'de Deniz'le tartışan biri var. Eski sevgilisi Kaan Ateş'miş. Getirtiyorum.",
        'serious',
        'l'
      );
      await scene('lab', { drone: 1 });
      await say(
        'selin',
        'Rapor hazır. Ölüm boğulma, ama iki kolunda parmak biçiminde morluklar var. Biri onu zorla tutmuş.',
        'serious'
      );
      await gain('adli');
      hud();
      await scene('interro', { drone: 1 });
      await chapter('SORGU · 11:00', 'KAAN ATEŞ');
      await say(
        'kaan',
        'Deniz... Dün akşam onu son kez görmek istemiştim. Sadece bu.',
        'serious',
        'l'
      );
      await say('kerem', 'Herkes ilk başta "sadece bu" der. Dinleyelim bakalım.', 'neutral', 'r');
      hidePor();
      await interrogate('kaan', [
        {
          s: "O gece Deniz'le konuşmadım bile. Vapurda uzaktan gördüm, o kadar.",
          ev: ['kayit'],
          me: "Kamera seni 23:52'de arka güvertede onunla tartışırken göstermiş.",
          r: [
            'Tamam... Konuştuk, tartıştık. Barışmak istedim, istemedi.',
            "23:55'te iç salona geçtim, kantinden çay aldım. İşte fişi.",
          ],
          note: "23:52'de Deniz'le tartıştı. 23:58'de iç salonda çay aldı.",
          gain: ['kantin'],
        },
        {
          s: 'Arka güvertede bizden başka kimse yoktu.',
          ev: ['kamera'],
          me: 'Biri kamerayı kapatmaya çalışmış, lensinde el izi var. Orada başka biri daha vardı.',
          r: [
            '...İçeri girerken gri paltolu bir adam gördüm. Elinde şemsiye vardı, yağmur yağmıyordu ama. Yüzünü görmedim.',
          ],
          note: 'Arka güverteye çıkan gri paltolu, şemsiyeli bir adam görmüş.',
        },
        { s: 'Tartışmadan sonra bir daha arka güverteye çıkmadım.', ev: null },
        { s: 'Deniz son zamanlarda çok yorgundu. İşinde bir sorun vardı galiba.', ev: null },
      ]);
      addTimeline('v_tea');
      await say(
        'kerem',
        "Kantin fişi doğruysa Kaan, kayıt kesildiğinde iç salondaymış. Deniz'in işindeki soruna bakalım. Asistanı Gizem Tan geliyor.",
        'serious',
        'r'
      );
    },
    async () => {
      await scene('interro', { drone: 1 });
      await chapter('SORGU · 13:00', 'GİZEM TAN');
      await say('kerem', "Gizem Hanım'ın telefon kayıtları geldi. Bir bak.", 'neutral', 'r');
      await gain('arama');
      hud();
      await say(
        'gizem',
        'Deniz Hanım benim hocam gibiydi. Ne sorarsanız cevap veririm. Pardon, heyecanlanınca çok konuşurum. Şu an da konuşuyorum, değil mi?',
        'serious',
        'l'
      );
      hidePor();
      await interrogate('gizem', [
        {
          s: "Deniz Hanım'ın iş planlarından haberim yoktu. Ben sadece çizim yapıyorum.",
          ev: ['rapor'],
          me: 'Çantasındaki raporun kenarına "Pazartesi belediyeye — G." yazılmış. Bu senin notun.',
          r: [
            "...Evet, raporu birlikte hazırladık. Ataşehir'deki şantiyede beton numuneleri projedeki değeri tutmuyordu.",
            "Emre Bey'in şantiyesi. Deniz Hanım pazartesi belediyeye gidecekti.",
          ],
          note: "Raporu birlikte hazırlamışlar. Deniz, Emre Kaya'nın şantiyesini belediyeye bildirecekti.",
        },
        {
          s: 'O akşam kimseyle konuşmadım, erkenden yattım.',
          ev: ['arama'],
          me: "23:30'da Emre Kaya'yla iki dakika konuşmuşsun.",
          r: [
            "...Emre Bey aradı. Deniz Hanım'ın nerede olduğunu sordu. Son vapura bindiğini söyledim.",
            'Bilmiyordum, yemin ederim! Konuşacaklarını sandım!',
          ],
          note: "23:30'da Emre Kaya aramış, Deniz'in son vapurda olduğunu öğrenmiş.",
        },
        { s: "Ofiste herkes Deniz Hanım'ı severdi.", ev: null },
      ]);
      addTimeline('v_call');
      note('emre', "23:30'da Gizem'i arayıp Deniz'in nerede olduğunu sordu.");
    },
    async () => {
      await scene('vapur', { drone: 1 });
      await chapter('KADIKÖY İSKELESİ · 15:00', 'KAYIP EŞYA');
      await say(
        'kerem',
        "Vapurun kayıp eşya dolabını açtırdım. İçinde bir şemsiye var. Kaan'ın ne dediğini hatırlıyor musun {ad}?",
        'neutral',
        'l'
      );
      await gain('semsiye');
      hud();
      await say('kerem', "Emre Kaya'nın İstanbulkart kayıtlarını da istedim.", 'serious', 'l');
      await gain('turnike');
      hud();
      addTimeline('v_exit');
      await say('kerem', "Hm. Emre Kaya'yı sorguya alıyoruz.", 'serious', 'l');
    },
    async () => {
      await scene('interro', { drone: 1 });
      await chapter('SORGU · 17:00', 'EMRE KAYA');
      await say(
        'emre',
        'Deniz benim ortağımdı, on yıl birlikte çalıştık. Avukatım beş dakikaya burada, kısa tutalım.',
        'serious',
        'l'
      );
      hidePor();
      await interrogate('emre', [
        {
          s: 'Dün gece evdeydim. Vapura falan binmedim.',
          ev: ['turnike'],
          me: "Kartın 23:41'de Karaköy iskelesinden girmiş, 00:09'da Kadıköy'den çıkmış.",
          r: ["...Bindim, tamam. Deniz'le iş konuşacaktım, o kadar."],
          note: 'Önce vapura binmediğini söyledi, sonra kabul etti.',
        },
        {
          s: "Deniz'le hiçbir sorunumuz yoktu. İşler yolundaydı.",
          ev: ['rapor'],
          me: 'Ataşehir şantiyende C35 yerine C20 beton çıkmış. Deniz bunu pazartesi belediyeye bildirecekti.',
          r: ['O rapor abartı! Herkes biraz tasarruf ediyor, bina yıkılmaz!'],
          note: 'Betondaki farkı biliyordu.',
        },
        {
          s: 'Arka güverteye hiç çıkmadım. İç salonda oturdum.',
          ev: ['semsiye', 'kayit'],
          me: "Kamera saat 00:00'da arka güvertede logolu şemsiyeli birini gösteriyor. O şemsiye kayıp eşyadan çıktı, sapında senin parmak izlerin var.",
          r: ['Bu... bu bir şey kanıtlamaz!'],
          note: 'Arka güverteye çıkmadığını iddia etti, şemsiyesi oradan çıktı.',
        },
        {
          s: "Deniz'in o vapurda olduğunu bilmiyordum bile. Tesadüf.",
          ev: ['arama'],
          me: "23:30'da Gizem'i arayıp Deniz'in nerede olduğunu sormuşsun. O vapura onun için bindin.",
          r: ['...Konuşmak istedim, o kadar!'],
          note: "Deniz'in son vapurda olduğunu Gizem'den öğrenip bindi.",
        },
      ]);
      await say('kerem', 'Yeterli {ad}. Şimdi katili suçla ve kanıtla.', 'serious', 'r');
      hidePor();
      await chapter('SON AŞAMA', 'SUÇLAMA');
      await accuse(CASE3_ACCUSATION);
      flash();
      sting();
      await bigText('İTİRAF', '#f2b04a');
      await say(
        'emre',
        'Pazartesi belediyeye gidecekti. Şirket, itibarım, her şey biterdi. Sadece konuşacaktım.',
        'serious',
        'l'
      );
      await say(
        'emre',
        'Kamerayı kapattım, bağırmaya başladı... Kolundan tuttum. Bir an oldu her şey.',
        'serious',
        'l'
      );
      await say(
        'nevzat',
        "Emre Kaya tutuklandı. Ataşehir'deki şantiye de mühürlendi. İyi iş {ad}, bir binayı da kurtardın.",
        'smile'
      );
      await say('kerem', 'Martı da simidimi kurtarmadı ama neyse.', 'smile', 'l');
    },
  ];
  return runPhases(3, phases, p);
}
