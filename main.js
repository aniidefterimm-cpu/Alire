{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
const PAINT = ['#E36F4C', '#EE9A62', '#F7C948', '#F2A27A', '#E8807A', '#F9D88C'];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

$('#yr').textContent = new Date().getFullYear();

/* ---------- Veriler (kolayca düzenlenir) ---------- */
// Lisanslı koleksiyonlar: fotoğraf yoksa "Fotoğraf yakında" kartı çıkar.
const COLLECTIONS = [
  { name: 'Harry Potter', note: 'Harry, Ron ve Hermione', img: 'img/harry-potter-set.jpg', pos: 'center 40%' },
  { name: 'Süngerbob', note: 'Süngerbob ve Patrick', img: 'img/spongebob-masa.jpg', pos: '55% 60%' },
  { name: 'Stitch', note: 'Fotoğraf yakında', img: '' },
  { name: 'Tom ve Jerry', note: 'Fotoğraf yakında', img: '' },
];
// Doğa & hayvan figürleri: 3B görselleri three-scene.js üretir.
const CLASSICS = [
  { snap: 'turtle', name: 'Kaplumbağa', bg: '#F6E2B0' },
  { snap: 'tree',   name: 'Ağaç',       bg: '#F9DDB0' },
  { snap: 'owl',    name: 'Baykuş',     bg: '#FCE3A8' },
  { snap: 'mush',   name: 'Mantar',     bg: '#F9D0B4' },
  { snap: 'bear',   name: 'Ayıcık',     bg: '#FBE7C6' },
  { snap: 'bunny',  name: 'Tavşan',     bg: '#F7CDB0' },
  { snap: 'cat',    name: 'Kedi',       bg: '#FDEBB8' },
  { snap: 'set',    name: 'Boya seti',  bg: '#F6D9B8' },
];

const GALLERY = [
  { cap: 'Boyanmayı bekleyenler', img: 'img/spongebob-masa.jpg' },
  { cap: 'Önce ve sonra',         img: 'img/harry-potter-boyama.jpg' },
  { cap: 'Üçlü set',              img: 'img/harry-potter-set.jpg' },
  { cap: 'Kaplumbağa',            snap: 'turtle', bg: '#F9D49B' },
  { cap: 'Boyalar hazır',         snap: 'set',    bg: '#FCE3A8' },
  { cap: 'Baykuş',                snap: 'owl',    bg: '#F6B98C' },
];

const EVENTS = [
  { d: 11, m: 'Oca', day: 'Cumartesi', time: '11:00 – 13:30', title: 'Harry Potter günü', text: 'Harry, Ron ve Hermione figürlerini boyuyoruz.', left: 4, total: 10 },
  { d: 12, m: 'Oca', day: 'Pazar',     time: '15:00 – 17:30', title: 'Süngerbob atölyesi', text: 'Süngerbob ve Patrick masamızda.', left: 7, total: 10 },
  { d: 18, m: 'Oca', day: 'Cumartesi', time: '11:00 – 13:30', title: 'Serbest masa', text: 'Koleksiyondan dilediğin figürü seç.', snap: 'mush', left: 0, total: 12 },
  { d: 25, m: 'Oca', day: 'Cumartesi', time: '15:00 – 17:30', title: 'Stitch', text: 'Stitch figürünü kendi renklerinle boya.', left: 9, total: 10 },
  { d: 1,  m: 'Şub', day: 'Cumartesi', time: '11:00 – 13:30', title: 'Çocuklarla doğa', text: 'Kaplumbağa ve ağaç figürleri, 6 yaş ve üstü.', snap: 'turtle', left: 5, total: 8 },
  { d: 8,  m: 'Şub', day: 'Cumartesi', time: '15:00 – 17:30', title: 'Tom ve Jerry', text: 'Tom ve Jerry figürleri boya masasında.', left: 3, total: 10 },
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
    <div class="fig-stage" style="--bgc:${f.bg}">
      <img class="raw" data-snap="${f.snap}" alt="${esc(f.name)}, boyanmamış">
      ${f.snap === 'set' ? '' : `<img class="painted" data-snap="${f.snap}" data-painted="1" alt="${esc(f.name)}, boyanmış">`}
    </div>
    <h3>${esc(f.name)}</h3>
  </article>`).join('');

$('#galTrack').innerHTML = GALLERY.map(g => `
  <figure class="shot">
    <div class="shot-art" style="--bgc:${g.bg || '#F9D49B'}">
      ${g.img ? `<img src="${esc(g.img)}" alt="${esc(g.cap)}" loading="lazy">` : `<img class="snap" data-snap="${g.snap}" data-painted="1" alt="${esc(g.cap)}">`}
    </div>
    <figcaption>${esc(g.cap)}</figcaption>
  </figure>`).join('');

$('#events').innerHTML = EVENTS.map(e => {
  const full = e.left === 0;
  const pct = Math.round((1 - e.left / e.total) * 100);
  return `
  <article class="event${full ? ' full' : ''}">
    <div class="event-top">
      <div class="date"><b>${e.d}</b><span>${esc(e.m)}</span></div>
      <div><h3>${esc(e.title)}</h3><p class="meta">${esc(e.day)}<br>${esc(e.time)}</p></div>
      ${e.snap ? `<img class="fig-mini" data-snap="${e.snap}" data-painted="1" alt="">` : ''}
    </div>
    <p>${esc(e.text)}</p>
    <div class="seats"><span>${full ? 'Doldu' : e.left + ' yer kaldı'}</span><span class="bar"><i style="--w:${pct}%"></i></span></div>
    <a class="btn" href="${IG}" target="_blank" rel="noopener">${full ? 'Bekleme listesi' : 'Yer ayırt'}</a>
  </article>`;
}).join('');

/* ---------- Başlık harflerini ayır ---------- */
const title = $('.title');
$$('.word', title).forEach(w => {
  w.innerHTML = [...w.textContent].map(ch => `<span class="ch" aria-hidden="true">${esc(ch)}</span>`).join('');
});
$$('.ch', title).forEach((c, i) => c.style.transitionDelay = `${.15 + i * .05}s`);
requestAnimationFrame(() => setTimeout(() => title.classList.add('in'), 100));

/* ---------- Kaydırınca belirme ---------- */
const revealObs = new IntersectionObserver(entries => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); }
}, { threshold: .15, rootMargin: '0px 0px -40px 0px' });
$$('.reveal,.step,.fig,.event,.col').forEach(el => revealObs.observe(el));

/* ---------- Menü ---------- */
const nav = $('.nav'), menu = $('#menu'), mBtn = $('.menu-btn');
mBtn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  mBtn.setAttribute('aria-expanded', open);
});
$$('a', menu).forEach(a => a.addEventListener('click', () => { menu.classList.remove('open'); mBtn.setAttribute('aria-expanded', false); }));

/* ---------- Parallax: fare + kaydırma ---------- */
const flies = $$('.fly').map(el => ({
  el, depth: +el.dataset.depth || 1, speed: +el.dataset.speed || .3,
  sec: el.closest('section'), top: 0, h: 0,
}));
const measure = () => flies.forEach(f => { f.top = f.sec.offsetTop; f.h = f.sec.offsetHeight; });
measure();
addEventListener('resize', measure);
addEventListener('load', measure);

let mx = 0, my = 0, cx = 0, cy = 0, lastY = scrollY;
addEventListener('pointermove', e => {
  mx = e.clientX / innerWidth * 2 - 1;
  my = e.clientY / innerHeight * 2 - 1;
}, { passive: true });

const tick = () => {
  cx += (mx - cx) * .06;
  cy += (my - cy) * .06;
  const sy = scrollY, vh = innerHeight;
  for (const f of flies) {
    const mid = f.top + f.h / 2 - sy - vh / 2;
    if (Math.abs(mid) > vh + f.h) continue;
    const scrollOff = f.sec.id === 'hero' ? -sy * f.speed : -mid * f.speed * .35;
    const x = -cx * f.depth * 28;
    const y = -cy * f.depth * 22 + scrollOff;
    f.el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${(cx * f.depth * 4).toFixed(2)}deg)`;
  }
  // menü: aşağı kayınca gizle, yukarı kayınca göster
  if (Math.abs(sy - lastY) > 6) {
    nav.classList.toggle('hide', sy > lastY && sy > 300 && !menu.classList.contains('open'));
    lastY = sy;
  }
  requestAnimationFrame(tick);
};
if (!reduce) requestAnimationFrame(tick);

/* ---------- İmleç: fırça + boya izi ---------- */
const cv = $('#trail'), ctx = cv.getContext('2d');
const brush = $('#cursor-brush');
let dpr = 1, drops = [], colorI = 0, px = -100, py = -100, bx = -100, by = -100, angle = 0, lastSpawn = 0;
const size = () => {
  dpr = Math.min(devicePixelRatio || 1, 2);
  cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
};
size(); addEventListener('resize', size);

const spawn = (x, y, n, burst) => {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, sp = burst ? 2 + Math.random() * 5 : Math.random() * .8;
    drops.push({
      x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - (burst ? 2 : 0),
      r: burst ? 3 + Math.random() * 6 : 2.5 + Math.random() * 4,
      c: PAINT[(colorI++ >> 2) % PAINT.length], life: 1, g: burst ? .18 : .04,
    });
  }
};

if (fine && !reduce) {
  document.body.classList.add('has-mouse');
  addEventListener('pointermove', e => {
    px = e.clientX; py = e.clientY;
    const now = performance.now();
    if (now - lastSpawn > 28) { spawn(px, py, 1, false); lastSpawn = now; }
  }, { passive: true });
  addEventListener('pointerdown', e => {
    if (e.target.closest('a,button')) return;
    spawn(e.clientX, e.clientY, 18, true);
  });
  document.addEventListener('pointerleave', () => brush.style.opacity = 0);
  document.addEventListener('pointerenter', () => brush.style.opacity = '');

  const draw = () => {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (const d of drops) {
      d.vy += d.g; d.x += d.vx; d.y += d.vy; d.vx *= .97; d.life -= .018;
      ctx.globalAlpha = Math.max(d.life, 0) * .9;
      ctx.fillStyle = d.c;
      ctx.beginPath();
      // damla şekli: hareket yönüne uzayan daire
      const s = Math.min(Math.hypot(d.vx, d.vy) * .4, 3);
      ctx.ellipse(d.x, d.y, d.r * d.life + .5, (d.r + s) * d.life + .5, Math.atan2(d.vy, d.vx) - Math.PI / 2, 0, Math.PI * 2);
      ctx.fill();
    }
    drops = drops.filter(d => d.life > 0);
    // fırça imleci: gecikmeli takip, harekete göre eğilme
    const dx = px - bx; bx += dx * .25; by += (py - by) * .25;
    angle += (Math.max(-40, Math.min(40, dx * 1.2)) - angle) * .15;
    brush.style.transform = `translate3d(${bx + 6}px,${by + 2}px,0) rotate(${(-30 + angle).toFixed(1)}deg)`;
    brush.style.transformOrigin = '0 0';
    brush.style.color = PAINT[(colorI >> 2) % PAINT.length];
    requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
}

/* ---------- Figür kartları: dokununca boyanmış hali ---------- */
$$('.fig').forEach(card => card.addEventListener('click', () => card.classList.toggle('show')));
if (fine && !reduce) {
  $$('.fig,.tilt,.col').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `perspective(800px) rotateX(${(-y * 12).toFixed(2)}deg) rotateY(${(x * 14).toFixed(2)}deg) translateY(-6px)`;
    });
    card.addEventListener('pointerleave', () => card.style.transform = '');
  });
}

/* ---------- Galeri kaydırma ---------- */
const track = $('#galTrack');
const go = dir => {
  const shots = $$('.shot', track);
  const center = track.scrollLeft + track.clientWidth / 2;
  let i = shots.findIndex(s => s.offsetLeft + s.offsetWidth / 2 >= center - 10);
  i = Math.max(0, Math.min(shots.length - 1, (i < 0 ? 0 : i) + dir));
  shots[i].scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
};
$('#galPrev').addEventListener('click', () => go(-1));
$('#galNext').addEventListener('click', () => go(1));
track.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
});
}
