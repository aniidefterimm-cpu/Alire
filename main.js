{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
const PAINT = ['#E36F4C', '#EE9A62', '#F7C948', '#F2A27A', '#E8807A', '#F9D88C'];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

$('#yr').textContent = new Date().getFullYear();

/* ---------- Veriler (kolayca düzenlenir) ---------- */
const FIGS = [
  { id: 'f-bear',  name: 'Bal Ayıcık', note: 'En sevilen klasik', vb: '0 0 140 160', bg: '#FCE3A8', colors: ['#F0B24F', '#E8807A', '#C98258', '#FFF8EE'] },
  { id: 'f-mush',  name: 'Mantar Mimi', note: 'Benekli ve neşeli', vb: '0 0 140 160', bg: '#F9D0B4', colors: ['#E8807A', '#EE9A62', '#F7C948', '#8DB5D6'] },
  { id: 'f-cat',   name: 'Kedi Pamuk', note: 'Uykucu ve tatlı', vb: '0 0 140 160', bg: '#FBE7C6', colors: ['#FFF8EE', '#F2A27A', '#9A9A9A', '#F7C948'] },
  { id: 'f-frog',  name: 'Kurbağa Kuki', note: 'Gülümsemesi garanti', vb: '0 0 140 150', bg: '#F6E2B0', colors: ['#8FBFA8', '#B6D38A', '#F7C948', '#8DB5D6'] },
  { id: 'f-duck',  name: 'Ördek Limon', note: 'Banyo dostu', vb: '0 0 140 160', bg: '#FDEBB8', colors: ['#F7D66B', '#FFF8EE', '#EE9A62', '#8DB5D6'] },
  { id: 'f-bunny', name: 'Tavşan Pofuduk', note: 'Uzun kulaklı', vb: '0 0 140 170', bg: '#F7CDB0', colors: ['#FFF8EE', '#F6B5A3', '#C98258', '#F7C948'] },
  { id: 'f-house', name: 'Minik Ev', note: 'Rafların süsü', vb: '0 0 140 160', bg: '#F9DDB0', colors: ['#EE9A62', '#E8807A', '#8DB5D6', '#8FBFA8'] },
  { id: 'i-jar',   name: 'Kumbara Kavanoz', note: 'Kendi kalıbın', vb: '0 0 80 90', bg: '#FBE3A8', colors: ['#F2A27A', '#8DB5D6', '#F7C948', '#E8807A'] },
];

const GALLERY = [
  { cap: 'Cumartesi masası',  bg: '#F9D49B', items: [['i-splash',  '#FFF8EE', 70, 15, 20, 0], ['f-bear',  '#F0B24F', 44, 10, 46, -6], ['f-cat', '#FFF8EE', 40, 52, 50, 4]] },
  { cap: 'İlk boyamalar',      bg: '#F6B98C', items: [['i-palette', null,      62, 20, 12, -10], ['f-mush', '#E8807A', 52, 24, 48, 0]] },
  { cap: 'Renk karışımı',      bg: '#FCE3A8', items: [['i-tube',   '#E36F4C', 22, 18, 16, -20], ['i-tube', '#8FBFA8', 22, 44, 12, 10], ['i-tube', '#F7C948', 22, 66, 18, 24], ['i-drop', '#EE9A62', 14, 40, 70, 0]] },
  { cap: 'Kurbağalar ordusu',  bg: '#F7CDA8', items: [['f-frog', '#8FBFA8', 40, 8, 54, -4], ['f-frog', '#B6D38A', 34, 52, 58, 6], ['f-frog', '#F7C948', 30, 34, 18, 0]] },
  { cap: 'Fırçalar hazır',     bg: '#FBDDA0', items: [['i-jar', '#8DB5D6', 48, 26, 52, 0], ['i-brush', '#E8807A', 12, 34, 10, -12], ['i-brush', '#F7C948', 12, 52, 8, 8], ['i-brush', '#EE9A62', 12, 44, 14, 0]] },
  { cap: 'Eve giden minikler', bg: '#F4B183', items: [['f-house', '#EE9A62', 46, 30, 18, 0], ['f-duck', '#F7D66B', 36, 8, 58, -6], ['f-bunny', '#FFF8EE', 32, 58, 52, 4]] },
];

const EVENTS = [
  { d: 11, m: 'Oca', day: 'Cumartesi', time: '11:00 – 13:30', title: 'Kış ayıcıkları', text: 'Atkılı, bereli ayıcıkları birlikte boyuyoruz.', fig: 'f-bear', c: '#F0B24F', left: 4, total: 10 },
  { d: 12, m: 'Oca', day: 'Pazar',     time: '15:00 – 17:30', title: 'Mantar bahçesi', text: 'Benekli mantarlar ve minik evler.', fig: 'f-mush', c: '#E8807A', left: 7, total: 10 },
  { d: 18, m: 'Oca', day: 'Cumartesi', time: '11:00 – 13:30', title: 'Serbest masa', text: 'Koleksiyondan dilediğin figürü seç.', fig: 'f-cat', c: '#F2A27A', left: 0, total: 12 },
  { d: 25, m: 'Oca', day: 'Cumartesi', time: '15:00 – 17:30', title: 'Kurbağa günü', text: 'Gölün en tatlı sakinleri masada.', fig: 'f-frog', c: '#8FBFA8', left: 9, total: 10 },
  { d: 1,  m: 'Şub', day: 'Cumartesi', time: '11:00 – 13:30', title: 'Çocuklarla atölye', text: '6 yaş ve üstü minik sanatçılar için.', fig: 'f-duck', c: '#F7D66B', left: 5, total: 8 },
  { d: 14, m: 'Şub', day: 'Cumartesi', time: '15:00 – 17:30', title: 'Sevgililer özel', text: 'İkiliye özel, birbirinize figür boyayın.', fig: 'f-bunny', c: '#F6B5A3', left: 3, total: 10 },
];
const IG = 'https://instagram.com/';

/* ---------- Bölümleri doldur ---------- */
$('#figGrid').innerHTML = FIGS.map((f, i) => `
  <article class="fig" style="transition-delay:${(i % 4) * .08}s">
    <div class="fig-stage" style="--bgc:${f.bg}">
      <svg viewBox="${f.vb}" style="color:${f.colors[0]}"><use href="#${f.id}"/></svg>
    </div>
    <h3>${esc(f.name)}</h3>
    <p>${esc(f.note)}</p>
    <div class="swatches" role="group" aria-label="${esc(f.name)} rengi">
      ${f.colors.map((c, j) => `<button type="button" style="background:${c}" data-c="${c}" aria-label="Renk ${j + 1}" aria-pressed="${j === 0}"></button>`).join('')}
    </div>
  </article>`).join('');

const VB = { 'i-brush': '0 0 40 200', 'i-tube': '0 0 64 150', 'i-drop': '0 0 40 52', 'i-splash': '0 0 120 120', 'i-palette': '0 0 170 130', 'i-jar': '0 0 80 90', 'f-bunny': '0 0 140 170', 'f-frog': '0 0 140 150' };
$('#galTrack').innerHTML = GALLERY.map(g => `
  <figure class="shot">
    <div class="shot-art" style="--bgc:${g.bg}">
      ${g.items.map(([id, c, w, x, y, r]) => `<svg viewBox="${VB[id] || '0 0 140 160'}" style="width:${w}%;left:${x}%;top:${y}%;transform:rotate(${r}deg);${c ? 'color:' + c : ''}"><use href="#${id}"/></svg>`).join('')}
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
      <svg class="fig-mini" viewBox="${VB[e.fig] || '0 0 140 160'}" style="color:${e.c}" aria-hidden="true"><use href="#${e.fig}"/></svg>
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
$$('.reveal,.step,.fig,.event').forEach(el => revealObs.observe(el));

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

/* ---------- Figür kartları: 3B eğilme + renk değiştirme ---------- */
$$('.fig').forEach(card => {
  const svg = $('.fig-stage svg', card);
  $$('.swatches button', card).forEach(b => b.addEventListener('click', () => {
    svg.style.color = b.dataset.c;
    $$('.swatches button', card).forEach(x => x.setAttribute('aria-pressed', x === b));
    const r = b.getBoundingClientRect();
    if (fine && !reduce) spawn(r.left + r.width / 2, r.top, 10, true);
  }));
});
if (fine && !reduce) {
  $$('.fig,.tilt').forEach(card => {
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
