# Reversi

Tarayıcıda oynanan, oynatarak öğreten bir Reversi. Kurulum ve derleme yok: tek `index.html` ve iki yazı tipi.

*A browser Reversi that teaches by playing, in Turkish and English. No build step, no dependencies.*

## Özellikler

- 8 etkileşimli ders
- Bilgisayara karşı 4 seviye (Çaylak, Kolay, Orta, Zor) ya da aynı ekranda iki oyuncu
- Koç: hamle önizlemesi, ipucu, hamle değerlendirmesi, geri alma
- Maç kaydı, hamle hamle inceleme, dışa ve içe aktarma
- İki puan: **Doğruluk** (kesin hesaplanan oyun sonu hamleleri) ve **Koça uyum** (koçun tahminine yakınlık). İpuçlu hamleler puana girmez
- PC ve telefon düzenleri, açık ve koyu temalar, ses

## Çalıştırma

`index.html` dosyasını tarayıcıda aç. İstersen yerel sunucuyla:

```sh
python3 -m http.server 8000
```

Ardından `http://localhost:8000` adresine git.

## GitHub Pages ile yayımlama

1. Bu klasörün **içindekileri** deponun köküne yükle (`index.html` en üstte olmalı).
2. Depoda **Settings → Pages** bölümünü aç.
3. **Source** olarak **Deploy from a branch** seç; dal `main`, klasör `/ (root)` olsun ve kaydet.
4. Adres genellikle `https://KULLANICI-ADI.github.io/DEPO-ADI/` biçimindedir.

## Veriler

Ayarlar, yarım kalan oyun ve maç kaydı yalnız tarayıcının yerel deposunda (`localStorage`) tutulur. Başka bir adrese ya da cihaza kendiliğinden taşınmaz; maçları **Dışa aktar** ve **Maç içe aktar** ile taşıyabilirsin.

## Koç nasıl çalışır?

Son 16 boş karede her hamlenin kesin sonucunu hesaplar (çok zor bir konumda sınır aşılırsa tahmine döner). Daha önce 8 hamle derinliğinde arama yapar; bu bir tahmindir ve yanılabilir. Bazı oyun sonu konumlarında hesap birkaç saniye sürebilir.

## Test

Node.js gerekir:

```sh
node test/engine.test.js
```

Bu test oyun sonu hesabını ve derslerdeki hamlelerin kurallara uygunluğunu sınar; arayüzü sınamaz.

## Yazı tipleri

Josefin Sans ve Nunito, SIL Open Font License ile dağıtılır; lisans metinleri `fonts/` klasöründedir.
