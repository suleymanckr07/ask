# Bilge & Süleyman — Bizim Hikâyemiz

Anılarımızı biriktirdiğimiz küçük web sitesi. GitHub Pages üzerinde, sunucu gerektirmeden çalışır.

## Yeni fotoğraf ya da video eklemek

1. Fotoğrafları `images/`, videoları `video/` klasörüne koy.
2. `refresh-media.command` dosyasına çift tıkla (ya da terminalde `node tools/optimize-media.js`).
   - Fotoğrafların telefona uygun küçük kopyaları `media/photos/` içine üretilir (Mac'te hazır gelen `sips` ile).
   - Videolar `media/videos/` içine küçültülür; bunun için `ffmpeg` gerekir (`brew install ffmpeg`). ffmpeg yoksa video orijinal hâliyle gösterilir.
   - Ardından `media-manifest.js` kendiliğinden güncellenir. Albüm, fotoğrafın çekim tarihine göre aylara ayrılır.
3. Değişiklikleri GitHub'a gönder.

## Dosyalar

- `index.html` — sayfanın kendisi (metinler burada)
- `assets/css/style.css` — tasarım
- `assets/js/app.js` — sayaçlar, albüm, video, müzik ve diğer etkileşimler (bazı notlar ve sebepler de burada)
- `media-manifest.js` — sitede gösterilen fotoğraf, video ve şarkıların listesi (elle düzenlemeye gerek yok)
- `server.js` — bilgisayarda denemek için: `node server.js` ve http://localhost:3000
