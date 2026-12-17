{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

$('#yr').textContent = new Date().getFullYear();

/* ---------- Veriler (kolayca düzenlenir) ---------- */
// Lisanslı koleksiyonlar: fotoğraf yoksa "Fotoğraf yakında" görünür.
const COLLECTIONS = [
  { name: 'Harry Potter', note: 'Harry, Ron ve Hermione', img: 'img/harry-potter-set.jpg', pos: 'center 40%' },
  { name: 'Süngerbob', note: 'Süngerbob ve Patrick', img: 'img/spongebob-masa.jpg', pos: '55% 60%' },
  { name: 'Stitch', note: 'Koleksiyon', img: '' },
  { name: 'Tom ve Jerry', note: 'Koleksiyon', img: '' },
];
// Doğa koleksiyonu: 3B görselleri three-scene.js üretir.
const CLASSICS = [
  { snap: 'turtle', name: 'Kaplumbağa' },
  { snap: 'tree',   name: 'Ağaç' },
  { snap: 'owl',    name: 'Baykuş' },
  { snap: 'cat',    name: 'Kedi' },
  { snap: 'mush',   name: 'Mantarlar' },
  { snap: 'vase',   name: 'Vazo' },
  { snap: 'snail',  name: 'Salyangoz' },
  { snap: 'set',    name: 'Boya seti' },
];
const GALLERY = [
  { cap: 'Boyanmayı bekleyenler', img: 'img/spongebob-masa.jpg' },
  { cap: 'Önce ve sonra',         img: 'img/harry-potter-boyama.jpg' },
  { cap: 'Üçlü set',              img: 'img/harry-potter-set.jpg' },
  { cap: 'Kaplumbağa',            snap: 'turtle', bg: '#EFD6AA' },
  { cap: 'Vazo',                  snap: 'vase',   bg: '#F2DFC0' },
  { cap: 'Baykuş',                snap: 'owl',    bg: '#EBC59C' },
];
const EVENTS = [
  { d: 9,  m: 'Ocak', day: 'Perşembe',  time: '19:30 – 22:00', title: 'Harry Potter akşamı',   desc: 'Harry, Ron ve Hermione figürleri.', left: 4, total: 10 },
  { d: 11, m: 'Ocak', day: 'Cumartesi', time: '14:00 – 16:30', title: 'Süngerbob atölyesi',    desc: 'Süngerbob ve Patrick figürleri.', left: 7, total: 10 },
  { d: 16, m: 'Ocak', day: 'Perşembe',  time: '19:30 – 22:00', title: 'Serbest masa',          desc: 'Koleksiyondan dilediğin figürü seç.', left: 0, total: 12 },
  { d: 18, m: 'Ocak', day: 'Cumartesi', time: '14:00 – 16:30', title: 'Stitch',                desc: 'Stitch figürünü kendi renklerinle boya.', left: 9, total: 10 },
  { d: 23, m: 'Ocak', day: 'Perşembe',  time: '19:30 – 22:00', title: 'Doğa koleksiyonu',      desc: 'Kaplumbağa, ağaç ve baykuş figürleri.', left: 5, total: 10 },
  { d: 1,  m: 'Şubat', day: 'Cumartesi', time: '14:00 – 16:30', title: 'Tom ve Jerry',         desc: 'Tom ve Jerry figürleri boya masasında.', left: 3, total: 10 },
];
const IG = 'https://instagram.com/';

/* ---------- Bölümleri doldur ---------- */
$('#colGrid').innerHTML = COLLECTIONS.map((c, i) => `
  <article class="col" style="transition-delay:${i * .08}s">
    <div class="col-img">${c.img
      ? `<img src="${esc(c.img)}" alt="${esc(c.name)} boyama figürleri" loading="lazy" style="object-position:${esc(c.pos || 'center')}">`
      : `<div class="soon"><img data-snap="set" alt=""><span>Fotoğraf yakında</span></div>`}</div>
    <h3>${esc(c.name)}</h3><p>${esc(c.note)}</p>
  </article>`).join('');

$('#figGrid').innerHTML = CLASSICS.map((f, i) => `
  <article class="fig" tabindex="0" style="transition-delay:${(i % 4) * .08}s">
    <div class="fig-stage">
      <img class="raw" data-snap="${f.snap}" alt="${esc(f.name)}, boyanmamış">
      ${f.snap === 'set' ? '' : `<img class="painted" data-snap="${f.snap}" data-painted="1" alt="${esc(f.name)}, boyanmış">`}
    </div>
    <h3>${esc(f.name)}</h3>
  </article>`).join('');

$('#galTrack').innerHTML = GALLERY.map(g => `
  <figure class="shot">
    <div class="shot-art" style="--bgc:${g.bg || '#F2DFC0'}">
      ${g.img ? `<img src="${esc(g.img)}" alt="${esc(g.cap)}" loading="lazy">` : `<img class="snap" data-snap="${g.snap}" data-painted="1" alt="${esc(g.cap)}">`}
    </div>
    <figcaption>${esc(g.cap)}</figcaption>
  </figure>`).join('');

$('#events').innerHTML = EVENTS.map(e => {
  const full = e.left === 0;
  const pct = Math.round((1 - e.left / e.total) * 100);
  return `
  <article class="event${full ? ' full' : ''}">
    <div class="date"><b>${e.d}</b><span>${esc(e.m)}</span></div>
    <div><h3>${esc(e.title)}</h3><p class="meta">${esc(e.day)} · ${esc(e.time)}</p></div>
    <div class="desc-wrap"><p class="desc">${esc(e.desc)}</p>
      <div class="seats"><span class="bar"><i style="--w:${pct}%"></i></span><span>${full ? 'Doldu' : e.left + ' yer kaldı'}</span></div></div>
    <a class="btn ghost" href="${IG}" target="_blank" rel="noopener">${full ? 'Bekleme listesi' : 'Yer ayırt'}</a>
  </article>`;
}).join('');

/* ---------- Başlık: satır satır yukarı kayarak gelir ---------- */
const title = $('.title');
$$('.line', title).forEach(l => { l.innerHTML = `<span>${l.innerHTML}</span>`; });
requestAnimationFrame(() => setTimeout(() => title.classList.add('in'), 120));

/* ---------- Kaydırınca belirme ---------- */
const revealObs = new IntersectionObserver(entries => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); }
}, { threshold: .15, rootMargin: '0px 0px -40px 0px' });
$$('.reveal,.step,.fig,.event,.col').forEach(el => revealObs.observe(el));
$$('.step').forEach((s, i) => s.style.transitionDelay = `${i * .1}s`);

/* ---------- Menü ---------- */
const nav = $('.nav'), menu = $('#menu'), mBtn = $('.menu-btn');
mBtn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  mBtn.setAttribute('aria-expanded', open);
});
$$('a', menu).forEach(a => a.addEventListener('click', () => { menu.classList.remove('open'); mBtn.setAttribute('aria-expanded', false); }));

/* ---------- Kaydırma: menü + fotoğraf parallaksı ---------- */
const archImg = $('.arch img');
let lastY = scrollY;
const onScroll = () => {
  const sy = scrollY;
  nav.classList.toggle('solid', sy > 40);
  if (Math.abs(sy - lastY) > 6) {
    nav.classList.toggle('hide', sy > lastY && sy > 400 && !menu.classList.contains('open'));
    lastY = sy;
  }
  if (!reduce && archImg) {
    const r = archImg.parentElement.getBoundingClientRect();
    const k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
    archImg.style.transform = `scale(1.12) translateY(${(k * -6).toFixed(2)}%)`;
  }
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- İmleç: ince fırça izi ---------- */
if (fine && !reduce) {
  const cv = $('#trail'), ctx = cv.getContext('2d');
  let pts = [];
  const size = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  size(); addEventListener('resize', size);
  addEventListener('pointermove', e => pts.push({ x: e.clientX, y: e.clientY, t: performance.now() }), { passive: true });
  const LIFE = 650;
  const draw = () => {
    const now = performance.now();
    pts = pts.filter(p => now - p.t < LIFE);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.lineCap = ctx.lineJoin = 'round';
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], k = 1 - (now - b.t) / LIFE;
      ctx.strokeStyle = `rgba(176,86,44,${(k * .55).toFixed(3)})`;
      ctx.lineWidth = 1 + k * 5;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
}

/* ---------- Figür kartları: dokununca boyanmış hali ---------- */
$$('.fig').forEach(card => card.addEventListener('click', () => card.classList.toggle('show')));

/* ---------- Galeri kaydırma ---------- */
const track = $('#galTrack');
const go = dir => {
  const shots = $$('.shot', track);
  let i = shots.findIndex(s => s.offsetLeft >= track.scrollLeft + 10);
  i = Math.max(0, Math.min(shots.length - 1, (i < 0 ? shots.length - 1 : i - 1) + dir));
  shots[i].scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', inline: 'start', block: 'nearest' });
};
$('#galPrev').addEventListener('click', () => go(-1));
$('#galNext').addEventListener('click', () => go(1));
track.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
});
}
