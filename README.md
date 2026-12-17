# Figür Atölyesi – web sitesi

Figür boyama atölyesi için tek sayfalık tanıtım sitesi. Derleme gerektirmez, sadece `index.html`, `style.css`, `main.js`.

Önizleme: `python3 -m http.server` ve tarayıcıda `http://localhost:8000`.

## Nereden ne değişir
- **Atölye adı / logo:** `index.html` içinde "Figür Atölyesi" geçen yerler (menü, başlık, footer, `<title>`).
- **Koleksiyonlar, doğa figürleri, galeri, takvim:** `main.js` en üstteki `COLLECTIONS`, `CLASSICS`, `GALLERY`, `EVENTS` listeleri. Fotoğraflar `img/` klasöründe.
- **Uçuşan 3B figürler:** `three-scene.js` (Three.js). `FLY` listesi hangi figürün nerede uçacağını, `PAINTS` boyanmış renklerini belirler. Figürlerdeki ince çizgiler 3B baskı katman dokusudur (`layerTex`).
- **Instagram linki:** `main.js` içindeki `IG` ve `index.html` içindeki `instagram.com` linkleri.
- **Adres ve saatler:** `index.html` → "Yer & zaman" bölümü.
- **Renkler:** `style.css` en üstteki `:root` değişkenleri.

Lisanslı karakterler (Harry Potter, Süngerbob, Stitch, Tom ve Jerry) sitede yalnızca atölyenin kendi ürün fotoğraflarıyla gösterilir; 3B sahnedeki figürler özgün tasarımlardır.
