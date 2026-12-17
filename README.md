# Figür Atölyesi – web sitesi

Figür boyama atölyesi için tek sayfalık tanıtım sitesi. Derleme gerektirmez, sadece `index.html`, `style.css`, `main.js`.

Önizleme: `python3 -m http.server` ve tarayıcıda `http://localhost:8000`.

## Nereden ne değişir
- **Atölye adı / logo:** `index.html` içinde "Figür Atölyesi" geçen yerler (menü, başlık, footer, `<title>`).
- **Figürler, galeri, takvim:** `main.js` en üstteki `FIGS`, `GALLERY`, `EVENTS` listeleri.
- **Instagram linki:** `main.js` içindeki `IG` ve `index.html` içindeki `instagram.com` linkleri.
- **Adres ve saatler:** `index.html` → "Yer & zaman" bölümü.
- **Renkler:** `style.css` en üstteki `:root` değişkenleri.

Çizimlerin hepsi `index.html` başındaki SVG kütüphanesinde; fotoğraflar gelince bunların yerine konacak.
