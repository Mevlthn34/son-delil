// Vaka 2: Kadıköy'de Mat.

const CLUB_SPOTS = [
  { x: 11, y: 62, k: 'ozannot' },
  { x: 57, y: 21, k: 'raf' },
  { x: 73, y: 41.5, k: 'kilit' },
  { x: 64, y: 72, k: 'skor' },
  { x: 82, y: 86, k: 'saat' },
];
const CLUB_DECOYS = [
  { x: 18, y: 27, t: 'Pencereden Moda sahili görünüyor. Pencere içeriden mandallı.' },
  { x: 52, y: 38, t: 'Pirinç plaket: "MODA SATRANÇ KULÜBÜ · KURULUŞ 1968".' },
  { x: 52, y: 10, t: 'Kurucunun fotoğrafı: "R. Ersoy · 1968". Turgut Bey\'in babası.' },
  { x: 25, y: 77, t: 'Devrilmiş sandalye. Turgut Bey düşerken devirmiş olmalı.' },
];
const CASE2_ACCUSATION = {
  suspects: ['ozan', 'nermin', 'hakan'],
  killer: 'hakan',
  wrong:
    'Deliller bu kişiyi göstermiyor. Ölüm saatinde odada kim vardı, kupa nerede bulundu? Bir daha düşün.',
  deny: {
    ozan: "Ben 22:52'de taksideydim! Fişi gördünüz!",
    nermin: 'Ben üst kattaydım! Ben sadece temizlikçiyim!',
  },
  proof: [
    {
      ask: 'Önce fırsat. Ölüm saatinde odada olduğunu neyle kanıtlarız?',
      title: 'FIRSAT',
      ok: ['tanik', 'skor', 'saat'],
      me: {
        tanik:
          "Nermin Hanım 23:30'da arabanı kapıda gördü. Turgut Bey'in saati 23:20'de kırıldı. Oradaydın.",
        skor: "Skor kâğıdında siyahın adı yok ama hamleler senin el yazınla. 23:05'te onunla oyuna oturan sendin.",
        saat: "Saat 23:20'de kırılmış. O saatte o odada oyun oynayan sendin.",
        def: 'O gece oradaydın.',
      },
      r: 'Oyun oynadık diye katil mi oldum?',
      hint: 'Ölüm saatinde odada olduğunu gösteren bir şey lazım. Kim onu gördü, saat kaçta?',
    },
    {
      ask: 'Şimdi yöntem. Neyle vurdu?',
      title: 'YÖNTEM',
      ok: ['kupa', 'otopsi', 'raf'],
      me: {
        kupa: "Raftan eksilen bronz kupa senin dolabından çıktı. Üzerinde Turgut Bey'in kanı var.",
        otopsi:
          'Yarada bronz zerrecikleri var. Raftan eksilen kupa da bronz. Ve o kupa senin dolabından çıktı.',
        raf: 'Raftaki kupa yerinde yok. O kupa senin dolabından, havluya sarılı çıktı.',
        def: 'Kupayla vurdun.',
      },
      r: 'O kupayı biri oraya koymuş olmalı!',
      hint: 'Otopsi bronz bir cisim diyor. Raftan ne eksildi, nerede bulundu?',
    },
    {
      ask: 'Oda içeriden kilitliydi. Nasıl çıktı?',
      title: 'KİLİTLİ ODA',
      ok: ['kilit', 'kol'],
      me: {
        kilit:
          "Kapı yaylı kilitli. Çıkarken kapıyı çektin, içerisi kendiliğinden kilitlendi. Anahtar Turgut Bey'in cebinde kaldı.",
        kol: 'Kapının iç kolunda silinmiş kan izi var. Çıkarken kapıyı kanlı elinle sen açtın, sonra çektin. Kilit kendiliğinden kapandı.',
        def: 'Kapıyı çekip çıktın.',
      },
      r: '...',
      hint: 'Oda gerçekten içeriden mi kilitlendi? Kapının kilidine bir daha bak.',
    },
    {
      ask: 'Son olarak motif. Neden?',
      title: 'MOTİF',
      ok: ['dokum'],
      me: {
        dokum:
          'Kulübün 240.000 lirasını aldın. Turgut Bey bunu genel kurulda herkesin önünde açıklayacaktı.',
        def: 'Para yüzünden.',
      },
      r: '...',
      hint: 'Turgut Bey genel kurulda neyi açıklayacaktı? Çekmecesinde ne vardı?',
    },
  ],
};
async function case2(resume) {
  const p = beginCase(2, resume);
  const phases = [
    async () => {
      await scene('office', { drone: 1 });
      await chapter('VAKA 2 · 08:00', "KADIKÖY'DE MAT");
      await say(
        'nevzat',
        '{ad}, Moda\'daki satranç kulübünün başkanı Turgut Ersoy ölü bulundu. Oda içeriden kilitliymiş. Kerem şimdiden "hayalet" diyor.',
        'serious'
      );
      await scene('club', { drone: 1 });
      await chapter('MODA · 08:30', 'SATRANÇ KULÜBÜ');
      await say(
        'selin',
        'Turgut Ersoy, 67. Başının arkasında ağır bir darbe var. Düşmeyle olacak bir yara değil.',
        'serious'
      );
      await say(
        'kerem',
        'Hayalet demedim, "ilginç" dedim. Kapıyı sabah çilingir açmış, anahtar Turgut Bey\'in cebindeymiş. Her köşeye bak.',
        'neutral',
        'l'
      );
      await investigate(CLUB_SPOTS, 'KULÜP ODASI', CLUB_DECOYS, { x: 73, y: 50, k: 'kol' });
      addTimeline('k_found');
      addTimeline('k_game');
      addTimeline('k_watch');
      await say(
        'kerem',
        'Kırık bir saat, yarım kalmış bir oyun, rafta eksik bir şey... ve içeriden kilitli bir kapı. Bir yerde yanılıyoruz {ad}.',
        'serious',
        'l'
      );
    },
    async () => {
      await scene('lab', { drone: 1 });
      await say(
        'selin',
        'Otopsi bitti. Darbe ağır, köşeli bir cisimle. Yarada bronz zerrecikleri var.',
        'serious'
      );
      await gain('otopsi');
      hud();
      await say(
        'kerem',
        "Bronz bir cisim... Odada bronz ne vardı, hatırlıyor musun {ad}? Önce yeğeni Ozan'la konuşalım, masada onun notu vardı.",
        'neutral',
        'l'
      );
      await scene('interro', { drone: 1 });
      await chapter('SORGU · 10:30', 'OZAN ERSOY');
      await say(
        'ozan',
        'Dayım öldü, siz de ilk iş mirasçıyı çağırdınız. Çok yaratıcı.',
        'surprised',
        'l'
      );
      hidePor();
      await interrogate('ozan', [
        {
          s: 'Dün akşam dayımı görmedim. Kulübe hiç gitmedim.',
          ev: ['ozannot'],
          me: 'Masasında senin notun vardı: "Akşam uğrayacağım. Son kez yardım et."',
          r: [
            '...Tamam, gittim. On buçukta. Para istedim, vermedi, bağırdım.',
            'Ama çıktığımda yaşıyordu! Taksiye binip gittim, işte fişi.',
          ],
          note: "22:30'da kulübe gitti, para istedi, tartıştılar. 22:52'de taksiyle ayrıldı.",
          gain: ['taksi'],
        },
        {
          s: 'Dayım akşamları kimseyle satranç oynamazdı. Hep yorgundu.',
          ev: ['skor'],
          me: "Masada 23:05'te başlamış bir oyunun skor kâğıdı var. Biriyle oynamış.",
          r: ['23:05 mi? Ben o saatte taksideydim. Hem ben satranç bilmem ki!'],
          note: "Satranç bilmiyor. 23:05'teki oyunun rakibi o olamaz.",
        },
        { s: 'Dayımın parası çoktu ama bana hiç yardım etmezdi.', ev: null },
      ]);
      addTimeline('k_ozan');
      await say(
        'kerem',
        'Taksi fişi doğruysa Ozan ölüm saatinde kulüpte değildi. O gece orada başka biri daha vardı.',
        'serious',
        'r'
      );
    },
    async () => {
      await scene('interro', { drone: 1 });
      await chapter('SORGU · 12:00', 'NERMİN AKSOY');
      await say(
        'kerem',
        'Koridordaki temizlik çizelgesini aldım. Bir bak, ilginç bir şey var.',
        'neutral',
        'r'
      );
      await gain('cizelge');
      hud();
      await say(
        'nermin',
        'Evladım, bir çay koyayım mı? ...Ah, doğru, burası sorgu odası. Otuz yıldır o kulübü temizlerim, Turgut Bey iyi adamdı.',
        'serious',
        'l'
      );
      hidePor();
      await interrogate('nermin', [
        {
          s: 'Dün akşam saat onda işimi bitirip evime gittim.',
          ev: ['cizelge'],
          me: 'Çizelgede senin imzan var: üst kat, 23:30.',
          r: [
            '...Doğru. Torunum hastaydı, yanıma almıştım. İşimi kaybederim diye korktum, söylemedim.',
          ],
          note: "23:30'a kadar üst kattaymış. Torununu getirdiği için saklamış.",
        },
        {
          s: 'Üst kattaydım, hiçbir şey duymadım.',
          ev: ['saat', 'otopsi'],
          me: "Turgut Bey'in saati 23:20'de kırılmış. Sen o sırada üst kattaydın. Bir şey duymuş olmalısın.",
          r: [
            '...Bir tartışma duydum. Bir erkek sesi. Turgut Bey "Genel kurulda her şeyi anlatacağım" diye bağırıyordu.',
            "Sonra bir gürültü... Korktum, inmedim. Çıkarken kapının önünde Hakan Bey'in arabası vardı.",
          ],
          note: "23:15'te tartışma duydu. 23:30'da Hakan Sezer'in arabasını gördü.",
          gain: ['tanik'],
        },
        { s: "Turgut Bey'in kimseyle derdi yoktu.", ev: null },
      ]);
      addTimeline('k_nermin');
      addTimeline('k_car');
      note('hakan', "Kulübün saymanı. Arabası 23:30'da kulübün önündeydi.");
      await say(
        'nermin',
        'Bir şey daha... Turgut Bey önemli kâğıtlarını odasındaki çekmecede saklardı. Şifresi kulübün kuruluş yılıymış.',
        'neutral',
        'l'
      );
    },
    async () => {
      await scene('club', { drone: 1 });
      await chapter('MODA · 14:00', 'ÇEKMECE');
      await say(
        'kerem',
        'Çekmece bu. Dört haneli bir şifre istiyor. Kulübün kuruluş yılı... Odada bir yerde yazıyordu.',
        'neutral',
        'l'
      );
      hidePor();
      $('dlg').classList.remove('on');
      await keypad('1968', {
        title: 'Çekmece kilidi',
        help: 'Nermin Hanım: "Şifresi kulübün kuruluş yılıymış."',
        wrong: 'Yanlış şifre. Odada kuruluş yılı yazan bir şey vardı.',
        hint: 'İpucu: Kapının yanındaki pirinç plakete ya da vaka dosyasına bak.',
      });
      await say('kerem', 'Açıldı.', 'smile', 'l');
      await gain('dokum');
      hud();
      await say(
        'kerem',
        'H.S.... Kulüpte bu baş harflere sahip biri vardı, değil mi {ad}? Sayman Hakan Sezer. Dolabı için arama izni aldım.',
        'serious',
        'l'
      );
      await gain('kupa');
      hud();
      await say(
        'kerem',
        "Dolabında havluya sarılı bir kupa. Hakan Sezer'i sorguya alıyoruz.",
        'serious',
        'l'
      );
    },
    async () => {
      await scene('interro', { drone: 1 });
      await chapter('SORGU · 16:00', 'HAKAN SEZER');
      await say(
        'hakan',
        'Otuz yıllık saymanım ben. Rakamlardan anlarım, sizin sorularınızdan değil. Ama buyurun.',
        'smile',
        'l'
      );
      hidePor();
      await interrogate('hakan', [
        {
          s: 'Dün gece evdeydim. Kulübe hiç uğramadım.',
          ev: ['tanik'],
          me: "Nermin Hanım 23:30'da arabanı kulübün kapısında gördü.",
          r: ["...Uğradım, evet. Turgut'la bir oyun oynadık, o kadar."],
          note: "Önce gitmediğini söyledi, sonra Turgut'la oyun oynadığını kabul etti.",
        },
        {
          s: "Turgut'la aramız çok iyiydi. Hiçbir sorunumuz yoktu.",
          ev: ['dokum'],
          me: 'Kulüp hesabından 240.000 lira çekilmiş. Turgut Bey yanına senin baş harflerini yazmış: H.S.',
          r: ['O para... geri koyacaktım! Bir iki ay daha lazımdı!'],
          note: 'Kulübün parasını aldığını kabul etti.',
        },
        {
          s: 'Oyunu bitirmeden çıktım. Turgut yaşıyordu, kapıyı arkamdan o kilitledi.',
          ev: ['kilit', 'kol'],
          me: "O kapı kendiliğinden kilitleniyor. Turgut Bey'in kilitlemesine gerek yoktu. Kapıyı çeken kimse, içerisi kilitli kalır.",
          r: ['Bunu... ben nereden bileyim!'],
          note: "Kapıyı Turgut'un kilitlediğini iddia etti, ama kilit yaylı.",
        },
        {
          s: 'O kupayı yıllardır elime almadım. Rafta durur o.',
          ev: ['kupa'],
          me: 'Raftan eksilen kupa senin dolabından, havluya sarılı çıktı.',
          r: ['Dolabımın anahtarı yarım kulüpte var! Biri oraya koymuş olmalı!'],
          note: 'Kupanın dolabından çıkmasını başkasına yıktı.',
        },
      ]);
      await say('kerem', 'Yeterli {ad}. Şimdi katili suçla ve kanıtla.', 'serious', 'r');
      hidePor();
      await chapter('SON AŞAMA', 'SUÇLAMA');
      await accuse(CASE2_ACCUSATION);
      flash();
      sting();
      await bigText('İTİRAF', '#f2b04a');
      await say(
        'hakan',
        'Genel kurulda herkesin önünde anlatacaktı. Otuz yıllık itibarım bir gecede bitecekti.',
        'serious',
        'l'
      );
      await say(
        'hakan',
        'Kupayı aldım, bir anda oldu. Çıkarken kapıyı çektim... kendiliğinden kilitlendi.',
        'serious',
        'l'
      );
      await say(
        'nevzat',
        'Hakan Sezer tutuklandı. Kilitli oda bile seni yanıltamadı {ad}. Tebrikler.',
        'smile'
      );
      await say('kerem', 'Hayalet değilmiş yani. Peki, kabul.', 'smile', 'l');
    },
  ];
  return runPhases(2, phases, p);
}
