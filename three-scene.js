// Süzülen 3B baskı görünümlü alçı figürler + kartlar için 3B görseller.
// Figürler basit şekillerden kurulur. Yüzeyde ince katman çizgileri (3B baskı dokusu) vardır.
// Her figürün boyanmamış (alçı) ve boyanmış hali vardır; üzerine gelince yavaşça renklenir.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
const PLASTER = new THREE.Color('#EFE7DC');
const ROLES = ['body', 'belly', 'acc'];

/* ---------------- Boyanmış hallerin renkleri (sakin, olgun tonlar) ---------------- */
const PAINTS = {
  turtle: { body: '#7F947A', belly: '#C9A15A', acc: '#A9B79A' },
  tree:   { body: '#8B9D78', belly: '#8A6247', acc: '#C9B98F' },
  owl:    { body: '#9C7457', belly: '#E6D3B5', acc: '#C98B3E' },
  cat:    { body: '#C2703F', belly: '#F1E4D1', acc: '#3E3029' },
  mush:   { body: '#B9573C', belly: '#EFE2CC', acc: '#F6EEDF' },
  vase:   { body: '#7C93A8', belly: '#E9DCC6', acc: '#B9573C' },
  snail:  { body: '#C98B3E', belly: '#D9C4A3', acc: '#8B9D78' },
};
const JAR_COLORS = ['#B9573C', '#5E7FA0', '#D3A24A', '#7F947A', '#D99A8A', '#F3ECE0', '#3A2E28', '#E2B48D'];

/* ---------------- 3B baskı katman dokusu ---------------- */
const layerTex = (() => {
  const c = document.createElement('canvas'); c.width = 8; c.height = 512;
  const x = c.getContext('2d');
  for (let y = 0; y < 512; y++) {
    const v = 128 + Math.sin(y / 512 * Math.PI * 2 * 110) * 90 + (Math.random() - .5) * 20;
    x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(0, y, 8, 1);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
})();

/* ---------------- Yardımcılar ---------------- */
const G = {
  s: new THREE.SphereGeometry(1, 56, 40),
  half: new THREE.SphereGeometry(1, 56, 28, 0, Math.PI * 2, 0, Math.PI / 2),
};
const add = (g, geo, mat, p, s = [1, 1, 1], r = [0, 0, 0]) => {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(...p); m.scale.set(...s); m.rotation.set(...r);
  g.add(m); return m;
};
const ball = (g, mat, r, p, k = [1, 1, 1], rot) => add(g, G.s, mat, p, [r * k[0], r * k[1], r * k[2]], rot);
const cyl = (g, mat, rt, rb, h, p, r) => add(g, new THREE.CylinderGeometry(rt, rb, h, 48, 8), mat, p, [1, 1, 1], r);
const cone = (g, mat, r, h, p, rot) => add(g, new THREE.ConeGeometry(r, h, 40, 6), mat, p, [1, 1, 1], rot);
const lathe = (g, mat, pts, p, s = [1, 1, 1]) => add(g, new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), 64), mat, p, s);

const makeMats = () => Object.fromEntries(ROLES.map(k => [k, new THREE.MeshStandardMaterial({
  color: PLASTER.clone(), roughness: .86, metalness: 0, envMapIntensity: .5,
  bumpMap: layerTex, bumpScale: 1.6,
})]));

/* ---------------- Figürler (yükseklik ≈ 2, taban y=0) — yüzsüz, heykelsi ---------------- */
const BUILD = {
  turtle(g, m) {
    ball(g, m.body, .85, [0, .42, 0], [1, .62, 1.12]);
    // kabuk plakaları
    const plates = [[0, 1, 0]];
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + .5; plates.push([Math.cos(a) * .7, .55, Math.sin(a) * .7]); }
    for (const [x, y, z] of plates) {
      const v = new THREE.Vector3(x, y, z).normalize();
      ball(g, m.body, .24, [v.x * .74, .4 + v.y * .44, v.z * .84], [1, .22, 1]).lookAt(v.x * 4, 4 + v.y * 4, v.z * 4);
    }
    add(g, new THREE.TorusGeometry(.84, .07, 14, 64), m.belly, [0, .24, 0], [1, 1.12, 1], [Math.PI / 2, 0, 0]);
    ball(g, m.acc, .2, [0, .36, 1.0], [1, .9, 1.6], [-.3, 0, 0]);
    ball(g, m.acc, .26, [0, .48, 1.3], [.9, .78, 1.15]);
    ball(g, m.acc, .028, [.13, .54, 1.48], [1, 1, .5]);
    ball(g, m.acc, .028, [-.13, .54, 1.48], [1, 1, .5]);
    for (const s of [-1, 1]) for (const z of [-.55, .55]) ball(g, m.acc, .2, [s * .72, .12, z], [1.4, .45, .8], [0, s * (z > 0 ? -.6 : .6), 0]);
    cone(g, m.acc, .07, .26, [0, .2, -1.05], [-Math.PI / 2.2, 0, 0]);
  },
  tree(g, m) {
    cyl(g, m.acc, .7, .74, .12, [0, .06, 0]);
    lathe(g, m.belly, [[0, 0], [.3, 0], [.22, .25], [.17, .7], [.15, 1.1], [0, 1.1]], [0, .12, 0]);
    cyl(g, m.belly, .05, .08, .45, [.22, .95, 0], [0, 0, -.8]);
    cyl(g, m.belly, .04, .07, .38, [-.18, 1.05, .05], [0, 0, .9]);
    for (const [r, x, y, z] of [[.55, 0, 1.55, 0], [.42, -.45, 1.35, .1], [.42, .48, 1.4, 0], [.38, -.2, 1.95, -.05], [.36, .28, 1.9, .05], [.34, .05, 1.45, .42], [.3, -.05, 1.5, -.42]])
      ball(g, m.body, r, [x, y, z]);
  },
  owl(g, m) {
    lathe(g, m.body, [[0, 0], [.42, 0], [.55, .2], [.58, .55], [.52, .95], [.44, 1.25], [.4, 1.45], [.2, 1.55], [0, 1.56]], [0, 0, 0], [1, 1, .92]);
    ball(g, m.belly, .34, [0, .55, .3], [1, 1.35, .5]);
    for (const s of [-1, 1]) {
      ball(g, m.body, .3, [s * .52, .65, -.05], [.35, 1.2, .85], [0, 0, s * .12]);
      cone(g, m.body, .1, .3, [s * .28, 1.62, 0], [0, 0, -s * .35]);
      add(g, new THREE.TorusGeometry(.15, .035, 12, 40), m.belly, [s * .19, 1.18, .37], [1, 1, 1], [-.2, s * .25, 0]);
      ball(g, m.acc, .075, [s * .19, 1.18, .38], [1, 1, .5]);
      for (const k of [-1, 0, 1]) ball(g, m.acc, .05, [s * .18 + k * .06, .03, .36], [1, .7, 1.4]);
    }
    cone(g, m.acc, .06, .16, [0, 1.03, .45], [Math.PI / 2 + .6, 0, 0]);
    for (let r = 0; r < 3; r++) for (let c = -1; c <= 1; c++)
      add(g, new THREE.TorusGeometry(.055, .014, 8, 20, Math.PI), m.body, [c * .12 + (r % 2) * .06, .75 - r * .16, .46 - r * .02], [1, 1, 1], [0, 0, Math.PI]);
  },
  cat(g, m) { // oturan kedi silueti
    lathe(g, m.body, [[0, 0], [.4, 0], [.5, .18], [.48, .5], [.36, .85], [.24, 1.05], [0, 1.08]], [0, 0, 0], [1, 1, .85]);
    ball(g, m.belly, .24, [0, .45, .3], [1, 1.5, .5]);
    ball(g, m.body, .34, [0, 1.3, .05], [1.12, .92, .95]);
    for (const s of [-1, 1]) {
      cone(g, m.body, .12, .24, [s * .22, 1.62, .02], [0, 0, -s * .3]);
      ball(g, m.body, .1, [s * .16, .06, .36], [1, .6, 1.5]);
    }
    ball(g, m.acc, .03, [0, 1.27, .38], [1.3, 1, .6]);
    add(g, new THREE.TorusGeometry(.42, .06, 12, 48, Math.PI * 1.1), m.body, [.1, .1, -.05], [1, 1, 1], [Math.PI / 2, 0, -.4]);
  },
  mush(g, m) { // üçlü mantar
    for (const [x, z, s] of [[0, 0, 1], [.55, .25, .62], [-.5, .3, .5]]) {
      lathe(g, m.belly, [[0, 0], [.26, 0], [.2, .2], [.17, .6], [.2, .82], [0, .82]], [x, 0, z], [s, s, s]);
      add(g, G.half, m.body, [x, .78 * s, z], [.62 * s, .48 * s, .62 * s]);
      for (const a of [0, 1.6, 3.1, 4.6]) {
        const px = Math.cos(a) * .38 * s, pz = Math.sin(a) * .38 * s;
        ball(g, m.acc, .07 * s, [x + px, .78 * s + .32 * s, z + pz], [1, .4, 1]).lookAt(x + px * 4, 4, z + pz * 4);
      }
    }
  },
  vase(g, m) {
    lathe(g, m.body, [[0, 0], [.34, 0], [.5, .25], [.58, .6], [.5, 1.0], [.3, 1.3], [.24, 1.55], [.3, 1.72], [.27, 1.74], [.2, 1.56], [0, 1.4]], [0, 0, 0]);
    add(g, new THREE.TorusGeometry(.57, .03, 10, 64), m.acc, [0, .62, 0], [1, 1, 1], [Math.PI / 2, 0, 0]);
    add(g, new THREE.TorusGeometry(.52, .025, 10, 64), m.acc, [0, .9, 0], [1, 1, 1], [Math.PI / 2, 0, 0]);
    for (const s of [-1, 1]) add(g, new THREE.TorusGeometry(.2, .045, 12, 32, Math.PI * 1.2), m.belly, [s * .38, 1.3, 0], [1, 1, 1], [0, 0, s > 0 ? -1.2 : Math.PI + 1.2 - Math.PI * .2]);
  },
  snail(g, m) {
    // gövde
    ball(g, m.belly, .3, [0, .16, .1], [1, .5, 2.6]);
    ball(g, m.belly, .2, [0, .45, .78], [1, 1.5, 1], [.3, 0, 0]);
    for (const s of [-1, 1]) { cyl(g, m.belly, .02, .03, .32, [s * .08, .78, .86], [-.3, 0, s * .3]); ball(g, m.belly, .045, [s * .13, .93, .9]); }
    // spiral kabuk
    const shell = new THREE.Group(); shell.position.set(0, .72, -.15); shell.rotation.y = Math.PI / 2; g.add(shell);
    for (let i = 0; i < 26; i++) {
      const a = i * .42, r = .55 * Math.exp(-i * .075);
      ball(shell, m.body, .1 + r * .45, [0, Math.sin(a) * r, Math.cos(a) * r], [1.1, 1, 1]);
    }
  },
};

const makeFigure = (type, painted = false) => {
  const g = new THREE.Group(), m = makeMats();
  BUILD[type](g, m);
  const paint = Object.fromEntries(ROLES.map(k => [k, new THREE.Color(PAINTS[type][k])]));
  if (painted) for (const k of ROLES) { m[k].color.copy(paint[k]); m[k].roughness = .62; }
  g.userData = { mats: m, paint, p: painted ? 1 : 0, target: 0, hold: 0 };
  return g;
};

// Boya kavanozu (kapağı açık)
const makeJar = color => {
  const g = new THREE.Group();
  const plastic = new THREE.MeshStandardMaterial({ color: '#F7F4EF', roughness: .3, envMapIntensity: .8 });
  const paint = new THREE.MeshStandardMaterial({ color, roughness: .22, envMapIntensity: .9 });
  cyl(g, paint, .3, .27, .42, [0, .21, 0]);
  cyl(g, plastic, .33, .33, .06, [0, .45, 0]);
  cyl(g, paint, .29, .29, .02, [0, .47, 0]);
  cyl(g, plastic, .35, .35, .07, [0, .62, -.42], [-1.15, 0, 0]);
  return g;
};

// Fırça (ahşap sap)
const makeBrush = color => {
  const g = new THREE.Group();
  cyl(g, new THREE.MeshStandardMaterial({ color: '#C79A6B', roughness: .55 }), .04, .06, 1.8, [0, -.6, 0]);
  cyl(g, new THREE.MeshStandardMaterial({ color: '#CFC9C0', roughness: .25, metalness: .85 }), .06, .045, .3, [0, .44, 0]);
  cone(g, new THREE.MeshStandardMaterial({ color, roughness: .5 }), .055, .32, [0, .74, 0]);
  return g;
};

const makeSet = () => {
  const g = new THREE.Group();
  JAR_COLORS.slice(0, 6).forEach((c, i) => { const j = makeJar(c); j.position.set((i - 2.5) * .75, 0, (i % 2) * .3); j.rotation.y = .3 - i * .1; g.add(j); });
  const b = makeBrush('#B9573C'); b.rotation.set(0, 0, 1.35); b.position.set(.2, .1, .9); g.add(b);
  return g;
};

/* ---------------- Işık / ortam ---------------- */
const light = (scene, renderer) => {
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture;
  scene.add(new THREE.HemisphereLight('#FFF4E2', '#E7A574', .9));
  const key = new THREE.DirectionalLight('#FFF0DC', 2.4); key.position.set(-5, 7, 6); scene.add(key);
  const rim = new THREE.DirectionalLight('#FFC08C', 1.3); rim.position.set(5, 1, -4); scene.add(rim);
};
const setup = r => {
  r.outputColorSpace = THREE.SRGBColorSpace;
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.0;
};

/* ---------------- Kartlar için tek seferlik 3B görseller ---------------- */
const snapshots = () => {
  const els = [...document.querySelectorAll('[data-snap]')];
  if (!els.length) return;
  const size = 560;
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  r.setSize(size, size); setup(r);
  const scene = new THREE.Scene(); light(scene, r);
  const cam = new THREE.PerspectiveCamera(24, 1, .1, 100);
  const cache = {};
  for (const el of els) {
    const type = el.dataset.snap, key = type + (el.dataset.painted ? '+' : '');
    if (!cache[key]) {
      const obj = type === 'set' ? makeSet() : makeFigure(type, !!el.dataset.painted);
      obj.rotation.y = type === 'set' ? 0 : -.45;
      const wrap = new THREE.Group(); wrap.add(obj); scene.add(wrap);
      const box = new THREE.Box3().setFromObject(wrap), c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3());
      const d = Math.max(s.y, s.x * .95) / (2 * Math.tan(THREE.MathUtils.degToRad(12))) * 1.22;
      cam.position.set(c.x, c.y + d * .2, c.z + d); cam.lookAt(c);
      r.render(scene, cam);
      cache[key] = r.domElement.toDataURL('image/png');
      scene.remove(wrap);
    }
    el.src = cache[key];
    el.classList.add('ready');
  }
  r.dispose();
};

/* ---------------- Arka planda süzülen figürler ---------------- */
// [tür, x (-1 sol … 1 sağ), v (sayfadaki dikey yer, 1 = bir ekran), z (derinlik), boyut]
const FLY = [
  ['turtle', .74, .68, .8, 1.05], ['owl', -.76, .55, 0, 1.15], ['vase', .7, .14, -4, 1.1], ['tree', -.74, .12, -5, 1.25],
  ['jar:0', -.44, .9, -1.5, 1], ['brush:2', .44, .93, -.5, 1.2], ['jar:2', .9, .45, -3.5, .9],
  ['cat', .86, 1.45, -1, 1.1], ['mush', -.86, 1.75, 0, 1.05], ['jar:1', -.92, 1.25, -3, .9],
  ['snail', .88, 2.15, .5, 1.05], ['brush:0', -.9, 2.35, -1.5, 1.2], ['turtle', -.86, 2.8, -3, 1],
  ['jar:3', .92, 2.75, -2.5, .9], ['vase', .86, 3.3, -1, 1.05], ['owl', -.88, 3.4, -2, 1.05],
];
const RANGE = 3.9;

const flyScene = () => {
  const canvas = document.getElementById('three');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.6)); setup(renderer);
  const scene = new THREE.Scene(); light(scene, renderer);
  const cam = new THREE.PerspectiveCamera(30, 1, .1, 100); cam.position.z = 16;
  const tanH = Math.tan(THREE.MathUtils.degToRad(15));

  const items = FLY.map(([key, x, v, z, s], i) => {
    const [type, arg] = key.split(':');
    const obj = type === 'jar' ? makeJar(JAR_COLORS[+arg]) : type === 'brush' ? makeBrush(JAR_COLORS[+arg]) : makeFigure(type);
    const holder = new THREE.Group(); holder.add(obj);
    obj.position.y = type === 'jar' ? -.3 : type === 'brush' ? 0 : -.9;
    scene.add(holder);
    return {
      holder, obj, x, v, z, s, fig: !!BUILD[type], ph: i * 1.9,
      speed: .72 + (z + 5) * .06, ry: (x > 0 ? -.6 : .6) + (i % 3) * .15, rz: type === 'brush' ? (x > 0 ? 1 : -1) : 0,
    };
  });

  let W = 0, H = 0, mx = 0, my = 0, cx = 0, cy = 0, lastS = scrollY, vel = 0;
  const resize = () => {
    W = innerWidth; H = innerHeight;
    renderer.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix();
  };
  resize(); addEventListener('resize', resize);

  // Üzerine gelince (dokunmatikte dokununca) figür yavaşça renklenir
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
  const figs = items.filter(i => i.fig);
  const tryPaint = e => {
    ptr.set(e.clientX / W * 2 - 1, -(e.clientY / H * 2 - 1)); ray.setFromCamera(ptr, cam);
    const hit = ray.intersectObjects(figs.map(f => f.obj), true)[0];
    if (!hit) return;
    const it = figs.find(f => { let o = hit.object; while (o && o !== f.obj) o = o.parent; return o; });
    if (it) { const d = it.obj.userData; d.target = 1; d.hold = performance.now() + 3500; it.turn = 1; }
  };
  addEventListener('pointermove', e => {
    mx = e.clientX / W * 2 - 1; my = e.clientY / H * 2 - 1;
    if (fine) tryPaint(e);
  }, { passive: true });
  addEventListener('pointerdown', tryPaint, { passive: true });
  if (!fine) { const h = document.querySelector('.hint'); if (h) h.textContent = 'Süzülen figürlere dokun, renklensinler.'; }

  const clock = new THREE.Clock();
  const frame = () => {
    const t = reduce ? 0 : clock.getElapsedTime(), now = performance.now();
    cx += (mx - cx) * .035; cy += (my - cy) * .035;
    if (!reduce) { cam.position.x = cx * .9; cam.position.y = -cy * .55; }
    cam.lookAt(0, 0, 0);
    const sy = scrollY; vel += ((sy - lastS) / H * 4 - vel) * .06; lastS = sy;
    const sf = sy / H, aspect = W / H, narrow = aspect < .8, shrink = narrow ? .55 : Math.min(1, .45 + aspect * .45);
    for (const it of items) {
      const hh = tanH * (cam.position.z - it.z), hw = hh * aspect;
      let vv = it.v - sf * it.speed;
      vv = ((vv + .4) % RANGE + RANGE) % RANGE - .4;
      it.turn = (it.turn || 0) * .985;
      it.holder.position.set((narrow ? Math.sign(it.x) * 1.02 : it.x) * hw, (.5 - vv) * 2 * hh + Math.sin(t * .45 + it.ph) * .14, it.z);
      it.holder.scale.setScalar(it.s * shrink);
      it.holder.rotation.set(
        cy * .15 + Math.sin(t * .3 + it.ph) * .06 + vel * .2,
        it.ry + Math.sin(t * .22 + it.ph) * .3 + cx * .35 + (1 - it.turn) * 0 + it.turn * .8,
        it.rz + Math.sin(t * .35 + it.ph) * .05 - vel * .1
      );
      if (it.fig) {
        const d = it.obj.userData;
        if (now > d.hold) d.target = 0;
        const np = d.p + (d.target - d.p) * (d.target ? .035 : .008);
        if (Math.abs(np - d.p) > .0005) {
          d.p = np;
          for (const k of ROLES) { d.mats[k].color.lerpColors(PLASTER, d.paint[k], d.p); d.mats[k].roughness = .86 - d.p * .24; }
        }
      }
    }
    renderer.render(scene, cam);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  document.body.classList.add('three-on');
};

try { snapshots(); } catch (e) { console.warn('3B görseller oluşturulamadı', e); }
try { flyScene(); } catch (e) { console.warn('3B sahne başlatılamadı', e); }
