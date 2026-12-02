# Reversi

Tek dosyalık, bağımlılıksız Reversi (Türkçe ve İngilizce). Bilgisayara karşı (Çaylak, Kolay, Orta, Zor) ya da aynı ekranda iki kişi; 17 ders (kurallar, köşe ve kenar, hareket alanı, oyun sonu), koç, maç kaydı ve inceleme, satranç saati, 4 tema, ses.

## Yayımlama (GitHub Pages)
1. Bu klasörün içeriğini bir depoya yükle (`index.html`, `fonts/`, `.nojekyll` ve diğerleri).
2. Depo → Settings → Pages → Branch: `main`, klasör `/ (root)` → Save.
3. Birkaç dakika sonra `https://<kullanıcı>.github.io/<depo>/` adresinde açılır.

Yerelde denemek için: `python3 -m http.server` ve `http://localhost:8000`.

## Logo
`logo/` içinde koyu ve açık zeminli SVG + 512 px PNG; `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` kökte ve `index.html`'e bağlı. Yalnız simge var (başlık yazısı yok). Marka/benzerlik araştırması yapılmadı.

## Test
`node test/engine.test.js` (kural motoru: bilinen Othello hamle sayıları ve koç analizi).

## Çevrim içi oyun
Ana ekrandaki "Çevrim içi" kartı: biri "Oda aç" der, çıkan kimliği arkadaşına yollar; arkadaş kimliği yazıp katılınca oyun başlar. Oda sahibi Koyu oynar ve başlar. İkiniz de sayfayı açık tutun.
- Bağlantı doğrudan tarayıcıdan tarayıcıya (WebRTC, PeerJS 1.5.5, `vendor/peerjs.min.js`, MIT). Eşleştirme için PeerJS'in herkese açık ücretsiz sunucusu (0.peerjs.com) kullanılır; hamleler o sunucudan geçmez ama sunucu kapalıysa oda açılamaz.
- Yalnız STUN kullanılır (TURN yok): bazı mobil ağlarda ve sıkı kurumsal ağlarda bağlantı kurulamayabilir.
- Hesap yok. Kimliği bilen herkes oda boşken katılabilir; oda dolunca üçüncü kişi "oda dolu" görür.

## claude.ai sürümünden farklar
- Çevrim içi oda claude.ai'nin kendi özelliği yerine PeerJS ile çalışır (yukarıda).
- Maç dışa aktarma indirmesi tarayıcının kendi indirmesidir.
- Veri toplama yok.

## Yazı tipleri
`fonts/` içinde Josefin Sans ve Nunito (SIL Open Font License 1.1 ile dağıtılan yazı tipleri). Telif satırları ve lisans metni bu pakete eklenmedi; depoya koymadan önce her yazı tipinin resmi sayfasından lisans dosyasını alıp `fonts/` içine koy. Kod için lisans seçimi sende; LICENSE eklenmedi.
