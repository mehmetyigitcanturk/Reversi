# Reversi

Tek dosyalık, bağımlılıksız Reversi (Türkçe ve İngilizce). Bilgisayara karşı (Çaylak, Kolay, Orta, Zor) ya da aynı ekranda iki kişi; 8 ders, koç, maç kaydı ve inceleme, satranç saati, 4 tema, ses.

## Yayımlama (GitHub Pages)
1. Bu klasörün içeriğini bir depoya yükle (`index.html`, `fonts/`, `.nojekyll` ve diğerleri).
2. Depo → Settings → Pages → Branch: `main`, klasör `/ (root)` → Save.
3. Birkaç dakika sonra `https://<kullanıcı>.github.io/<depo>/` adresinde açılır.

Yerelde denemek için: `python3 -m http.server` ve `http://localhost:8000`.

## Test
`node test/engine.test.js` (kural motoru: bilinen Othello hamle sayıları ve koç analizi).

## claude.ai sürümünden farklar
- Çevrim içi oda yok (claude.ai'nin `room` yeteneğini kullanıyordu); ana ekranda kartı gizli.
- Maç dışa aktarma indirmesi tarayıcının kendi indirmesidir.
- Veri toplama yok.

## Yazı tipleri
`fonts/` içinde Josefin Sans ve Nunito (SIL Open Font License 1.1 ile dağıtılan yazı tipleri). Telif satırları ve lisans metni bu pakete eklenmedi; depoya koymadan önce her yazı tipinin resmi sayfasından lisans dosyasını alıp `fonts/` içine koy. Kod için lisans seçimi sende; LICENSE eklenmedi.
