# Son Delil

İstanbul'da geçen, vaka vaka ilerleyen bir mobil dedektif oyunu. Oyuncu olay yerini inceler,
şüphelileri sorgular, ifadelerdeki çelişkileri delillerle yakalar ve katili kanıtlarla suçlar.

## Vakalar

| # | Vaka | Durum |
|---|------|-------|
| 1 | Galata'da Ölüm | Hazır |
| 2 | Kadıköy'de Mat | Hazır |
| 3 | Son Vapur | Yapılacak |
| 4 | Balat'ta Sahte İmza | Yapılacak |
| 5 | Büyükada'da Son Akşam | Yapılacak |

## Çalıştırma

Kurulum gerekmez. `index.html` dosyasını tarayıcıda açmak yeterli.

Geliştirme sırasında adresin sonuna `#fast` eklenirse yazılar hızlı akar.

## Tek dosya sürümü

Oyunu tek bir HTML dosyası olarak paylaşmak için:

```
node build.mjs
```

Çıktı `dist/index.html` dosyasına yazılır.

## Klasör yapısı

```
index.html            Sayfa iskeleti
css/style.css         Bütün stiller
js/core/              Ortak altyapı: durum, ses, yağmur, hikâye akışı, kayıt
js/data/              Karakterler, deliller, vaka listesi
js/art/               SVG çizimler: karakterler, sahneler, deliller, ikonlar
js/systems/           Oyun mekanikleri: inceleme, sorgu, suçlama, can, ekonomi
js/ui/                Ekranlar: menü, mağaza, vaka dosyası, kimlik kartı
js/cases/             Her vakanın senaryosu ayrı bir dosyada
js/main.js            Başlangıç
```

Dosyalar `index.html` içinde sırayla yüklenir. Yeni bir vaka eklemek için `js/cases/` altına
bir dosya ekleyip `index.html` ve `js/main.js` içindeki `CASE_RUNNERS` listesine bağlamak yeterli.

## Kod biçimi

Kod [Prettier](https://prettier.io) ile biçimlendirilir:

```
npx prettier --write .
```
