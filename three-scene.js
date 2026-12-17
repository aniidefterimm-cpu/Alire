// Uçuşan 3B alçı figürler + kartlar için 3B görseller.
// Figürler basit şekillerden kurulur; boyanmamış (alçı) halleri ve boyanmış halleri vardır.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;
const PLASTER = new THREE.Color('#F5F0E8');
const ROLES = ['body', 'belly', 'acc', 'eye', 'cheek'];

/* ---------------- Boya renkleri (her figürün boyanmış hali) ---------------- */
const PAINTS = {
  bear:   { body: '#C98A55', belly: '#F6E3C4', acc: '#E9A3A0', eye: '#3A2620', cheek: '#F08F86' },
  turtle: { body: '#6FA67B', belly: '#E8C46A', acc: '#9CCB86', eye: '#2F2A24', cheek: '#F08F86' },
  tree:   { body: '#7DB46C', belly: '#A9744C', acc: '#94C27A', eye: '#3A2620', cheek: '#E0594A' },
  owl:    { body: '#B98258', belly: '#F2DDBA', acc: '#E8A23C', eye: '#2F2A24', cheek: '#F08F86' },
  mush:   { body: '#E0604D', belly: '#F7EAD5', acc: '#FFF9F0', eye: '#3A2620', cheek: '#F08F86' },
  bunny:  { body: '#F4EEE6', belly: '#FFFFFF', acc: '#F3A7A8', eye: '#3A2620', cheek: '#F3A7A8' },
  cat:    { body: '#F0A456', belly: '#FFF3E2', acc: '#F3A7A8', eye: '#3A2620', cheek: '#F08F86' },
};
const JAR_COLORS = ['#E0574A', '#3F7DC4', '#F2C53D', '#4FA66A', '#F28DB2', '#FFFFFF', '#2A2A2A', '#F1C9A5'];

/* ---------------- Yardımcılar ---------------- */
const G = {
  s: new THREE.SphereGeometry(1, 40, 28),
  half: new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2),
  cyl: new THREE.CylinderGeometry(1, 1, 1, 40),
};
const add = (g, geo, mat, p, s = [1, 1, 1], r = [0, 0, 0]) => {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(...p); m.scale.set(...s); m.rotation.set(...r);
  g.add(m); return m;
};
const ball = (g, mat, r, p, k = [1, 1, 1], rot) => add(g, G.s, mat, p, [r * k[0], r * k[1], r * k[2]], rot);
const cyl = (g, mat, rt, rb, h, p, r) => add(g, new THREE.CylinderGeometry(rt, rb, h, 40), mat, p, [1, 1, 1], r);
const cone = (g, mat, r, h, p, rot) => add(g, new THREE.ConeGeometry(r, h, 32), mat, p, [1, 1, 1], rot);
const arc = (g, mat, R, t, p, rot, a = Math.PI) => add(g, new THREE.TorusGeometry(R, t, 10, 24, a), mat, p, [1, 1, 1], rot);

const makeMats = () => Object.fromEntries(ROLES.map(k => [k, new THREE.MeshStandardMaterial({ color: PLASTER.clone(), roughness: .78, metalness: 0, envMapIntensity: .55 })]));

// Yüz: göz, gülümseme, yanak
const face = (g, m, y, z, { spread = .2, eye = .07, smileY = -.12, cheekX = .34, closed = false } = {}) => {
  for (const sx of [-1, 1]) {
    if (closed) arc(g, m.eye, eye, eye * .32, [sx * spread, y, z], [0, 0, 0]);
    else ball(g, m.eye, eye, [sx * spread, y, z], [1, 1.15, .6]);
    ball(g, m.cheek, eye * 1.25, [sx * cheekX, y + smileY * .9, z - .06], [1, .7, .4]);
  }
  arc(g, m.eye, eye * .95, eye * .3, [0, y + smileY, z + .01], [0, 0, Math.PI]);
};

/* ---------------- Figürler (yükseklik ≈ 2, taban y=0) ---------------- */
const BUILD = {
  bear(g, m) {
    ball(g, m.body, .55, [0, .55, 0], [1, .95, .95]);
    ball(g, m.belly, .36, [0, .5, .3], [1, 1.05, .5]);
    for (const s of [-1, 1]) {
      ball(g, m.body, .2, [s * .26, .14, .22], [1, .75, 1.25]);
      ball(g, m.body, .16, [s * .52, .62, .1], [.9, 1.4, .9], [0, 0, s * .5]);
      ball(g, m.body, .2, [s * .46, 1.84, -.05], [1, 1, .6]);
      ball(g, m.acc, .11, [s * .46, 1.85, .05], [1, 1, .4]);
    }
    ball(g, m.body, .62, [0, 1.32, 0], [1.08, .95, 1]);
    ball(g, m.belly, .22, [0, 1.18, .52], [1.25, .85, .7]);
    ball(g, m.eye, .075, [0, 1.27, .67], [1.3, .9, .8]);
    face(g, m, 1.4, .55, { spread: .23, smileY: -.24, cheekX: .38 });
  },
  turtle(g, m) {
    ball(g, m.body, .78, [0, .5, -.1], [1, .7, 1.05]);
    // kabuk desenleri: kabarık küçük plakalar
    const plates = [[0, 1, 0]];
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; plates.push([Math.cos(a) * .62, .62, Math.sin(a) * .62]); }
    for (const [x, y, z] of plates) {
      const v = new THREE.Vector3(x, y, z).normalize();
      ball(g, m.body, .24, [v.x * .7, .5 + v.y * .52, -.1 + v.z * .74], [1, .45, 1]).lookAt(v.x * 3, 3 + v.y * 3, v.z * 3);
    }
    add(g, new THREE.TorusGeometry(.76, .09, 14, 48), m.belly, [0, .3, -.1], [1, 1.05, 1], [Math.PI / 2, 0, 0]);
    ball(g, m.acc, .22, [0, .48, .7]);
    ball(g, m.acc, .44, [0, .82, .95], [1.05, .95, .95]);
    for (const s of [-1, 1]) for (const z of [-.6, .45]) ball(g, m.acc, .19, [s * .58, .14, z], [1, .7, 1.15]);
    cone(g, m.acc, .08, .25, [0, .25, -.95], [-Math.PI / 2.4, 0, 0]);
    face(g, m, .9, 1.33, { spread: .16, eye: .065, smileY: -.17, cheekX: .28 });
  },
  tree(g, m) {
    cyl(g, m.acc, .72, .82, .18, [0, .09, 0]);
    cyl(g, m.belly, .2, .3, 1.05, [0, .68, 0]);
    cyl(g, m.belly, .06, .09, .4, [.28, 1.0, 0], [0, 0, -.9]);
    for (const [r, x, y, z] of [[.62, 0, 1.6, 0], [.46, -.48, 1.32, .08], [.46, .5, 1.35, .02], [.42, -.22, 2.0, -.05], [.4, .3, 1.95, 0], [.38, 0, 1.45, .4]])
      ball(g, m.body, r, [x, y, z]);
    for (const [x, y, z] of [[-.35, 1.75, .45], [.4, 1.55, .5], [.05, 2.15, .3], [-.6, 1.3, .45]]) ball(g, m.cheek, .08, [x, y, z]);
    face(g, m, .72, .27, { spread: .1, eye: .05, smileY: -.12, cheekX: .19 });
  },
  owl(g, m) {
    ball(g, m.body, .64, [0, .75, 0], [1, 1.15, .95]);
    ball(g, m.belly, .4, [0, .62, .34], [1, 1.1, .5]);
    for (const s of [-1, 1]) {
      ball(g, m.body, .3, [s * .6, .75, -.02], [.45, 1.1, .9], [0, 0, s * .15]);
      cone(g, m.body, .14, .34, [s * .36, 1.52, 0], [0, 0, -s * .45]);
      cyl(g, m.belly, .22, .22, .08, [s * .22, 1.08, .5], [Math.PI / 2 - .15, 0, 0]);
      ball(g, m.eye, .1, [s * .22, 1.08, .56], [1, 1, .6]);
      for (const k of [-1, 0, 1]) ball(g, m.acc, .06, [s * .2 + k * .07, .05, .38]);
    }
    cone(g, m.acc, .08, .2, [0, .9, .62], [Math.PI / 2 + .5, 0, 0]);
    for (const [x, y] of [[-.12, .7], [.12, .7], [0, .52], [-.16, .45], [.16, .45]]) arc(g, m.body, .06, .02, [x, y, .53], [0, 0, Math.PI]);
  },
  mush(g, m) {
    cyl(g, m.belly, .32, .42, .85, [0, .42, 0]);
    add(g, G.half, m.body, [0, .78, 0], [.92, .7, .92]);
    cyl(g, m.belly, .9, .9, .05, [0, .78, 0]);
    for (const [a, e, r] of [[0, .55, .13], [1.3, .9, .11], [2.4, .6, .14], [3.6, .8, .1], [4.7, .55, .13], [5.6, .95, .1], [.6, 1.3, .12], [3, 1.35, .1]]) {
      const x = Math.cos(a) * Math.cos(e), z = Math.sin(a) * Math.cos(e), y = Math.sin(e);
      ball(g, m.acc, r, [x * .9, .78 + y * .69, z * .9], [1, .45, 1]).lookAt(x * 9, .78 + y * 9, z * 9);
    }
    face(g, m, .48, .38, { spread: .13, eye: .06, smileY: -.13, cheekX: .24 });
  },
  bunny(g, m) {
    ball(g, m.body, .5, [0, .5, 0], [1, .95, .95]);
    ball(g, m.belly, .32, [0, .46, .28], [1, 1.05, .5]);
    ball(g, m.belly, .14, [0, .4, -.5]);
    for (const s of [-1, 1]) {
      ball(g, m.body, .18, [s * .24, .12, .24], [1, .7, 1.3]);
      add(g, new THREE.CapsuleGeometry(.14, .55, 8, 20), m.body, [s * .2, 1.95, -.05], [1, 1, .6], [0, 0, -s * .15]);
      add(g, new THREE.CapsuleGeometry(.07, .45, 8, 16), m.acc, [s * .2, 1.95, .02], [1, 1, .4], [0, 0, -s * .15]);
    }
    ball(g, m.body, .52, [0, 1.2, 0], [1.08, .95, 1]);
    ball(g, m.acc, .06, [0, 1.17, .5], [1.3, 1, .8]);
    face(g, m, 1.28, .46, { spread: .2, smileY: -.2, cheekX: .33 });
  },
  cat(g, m) {
    ball(g, m.body, .46, [0, .5, 0], [1, 1.05, .95]);
    ball(g, m.belly, .3, [0, .48, .26], [1, 1.1, .5]);
    add(g, new THREE.TorusGeometry(.32, .08, 12, 30, Math.PI * 1.2), m.body, [.3, .45, -.35], [1, 1, 1], [0, -.6, -.4]);
    for (const s of [-1, 1]) {
      ball(g, m.body, .15, [s * .2, .1, .3], [1, .7, 1.2]);
      cone(g, m.body, .19, .34, [s * .36, 1.68, -.02], [0, 0, -s * .35]);
      cone(g, m.acc, .1, .2, [s * .35, 1.64, .08], [0, 0, -s * .35]);
    }
    ball(g, m.body, .55, [0, 1.24, 0], [1.15, .9, 1]);
    ball(g, m.acc, .05, [0, 1.17, .5], [1.3, 1, .8]);
    face(g, m, 1.28, .46, { spread: .22, smileY: -.19, cheekX: .38, closed: true });
  },
};

const makeFigure = (type, painted = false) => {
  const g = new THREE.Group(), m = makeMats();
  BUILD[type](g, m);
  const paint = Object.fromEntries(ROLES.map(k => [k, new THREE.Color(PAINTS[type][k])]));
  if (painted) for (const k of ROLES) m[k].color.copy(paint[k]);
  g.userData = { mats: m, paint, p: painted ? 1 : 0, target: 0, hold: 0 };
  return g;
};

// Boya kavanozu (kapağı açık)
const makeJar = color => {
  const g = new THREE.Group();
  const plastic = new THREE.MeshStandardMaterial({ color: '#FBFAF7', roughness: .35, envMapIntensity: .8 });
  const paint = new THREE.MeshStandardMaterial({ color, roughness: .25, envMapIntensity: .9 });
  cyl(g, paint, .3, .27, .42, [0, .21, 0]);
  cyl(g, plastic, .33, .33, .06, [0, .45, 0]);
  cyl(g, paint, .29, .29, .02, [0, .47, 0]);
  const lid = cyl(g, plastic, .35, .35, .07, [0, .62, -.42], [-1.15, 0, 0]);
  lid.material = plastic;
  return g;
};

// Fırça
const makeBrush = color => {
  const g = new THREE.Group();
  cyl(g, new THREE.MeshStandardMaterial({ color: '#2B2724', roughness: .4 }), .045, .06, 1.7, [0, -.55, 0]);
  cyl(g, new THREE.MeshStandardMaterial({ color: '#D8D4CE', roughness: .25, metalness: .8 }), .06, .05, .28, [0, .43, 0]);
  cone(g, new THREE.MeshStandardMaterial({ color, roughness: .5 }), .06, .32, [0, .72, 0]);
  return g;
};

const makeSet = () => { // kart görselleri için: kavanoz sırası + fırça
  const g = new THREE.Group();
  JAR_COLORS.slice(0, 6).forEach((c, i) => { const j = makeJar(c); j.position.set((i - 2.5) * .75, 0, (i % 2) * .3); j.rotation.y = .3 - i * .1; g.add(j); });
  const b = makeBrush('#E0574A'); b.rotation.set(0, 0, 1.35); b.position.set(.2, .1, .9); g.add(b);
  return g;
};

/* ---------------- Ortak ışık / ortam ---------------- */
const light = (scene, renderer) => {
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture;
  scene.add(new THREE.HemisphereLight('#FFF4E2', '#F3B07A', 1.1));
  const key = new THREE.DirectionalLight('#FFF1DE', 2.1); key.position.set(-4, 6, 7); scene.add(key);
  const rim = new THREE.DirectionalLight('#FFC796', 1.1); rim.position.set(5, 2, -3); scene.add(rim);
};
const setup = r => {
  r.outputColorSpace = THREE.SRGBColorSpace;
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.05;
};

/* ---------------- Kartlar için tek seferlik 3B görseller ---------------- */
const snapshots = () => {
  const els = [...document.querySelectorAll('[data-snap]')];
  if (!els.length) return;
  const size = 520;
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  r.setSize(size, size); setup(r);
  const scene = new THREE.Scene(); light(scene, r);
  const cam = new THREE.PerspectiveCamera(26, 1, .1, 100);
  const cache = {};
  for (const el of els) {
    const key = el.dataset.snap + (el.dataset.painted ? '+' : '');
    if (!cache[key]) {
      const [type] = el.dataset.snap.split(':');
      const obj = type === 'set' ? makeSet() : type === 'jar' ? makeJar(JAR_COLORS[+el.dataset.snap.split(':')[1] || 0]) : makeFigure(type, !!el.dataset.painted);
      obj.rotation.y = type === 'set' ? 0 : -.35;
      const wrap = new THREE.Group(); wrap.add(obj); scene.add(wrap);
      const box = new THREE.Box3().setFromObject(wrap), c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3());
      const d = Math.max(s.y, s.x) / (2 * Math.tan(THREE.MathUtils.degToRad(13))) * 1.18;
      cam.position.set(c.x, c.y + d * .18, c.z + d); cam.lookAt(c);
      r.render(scene, cam);
      cache[key] = r.domElement.toDataURL('image/png');
      scene.remove(wrap);
    }
    el.src = cache[key];
    el.classList.add('ready');
  }
  r.dispose();
};

/* ---------------- Arka planda uçuşan figürler ---------------- */
// x: ekranın yarı genişliğine oran (-1 sol, 1 sağ), v: sayfadaki dikey yer (1 = bir ekran boyu), z: derinlik
const FLY = [
  ['bear', -.74, .62, .5, 1.25], ['turtle', .76, .7, 1.2, 1.1], ['owl', .7, .2, -3, 1.2], ['tree', -.76, .2, -4, 1.4],
  ['jar:0', -.42, .12, -1.5, 1.2], ['jar:1', .46, .95, -1, 1.2], ['brush:2', -.4, .9, 1, 1.3], ['brush:0', .92, .42, -2, 1.3],
  ['mush', .86, 1.35, .5, 1.1], ['bunny', -.86, 1.6, -1, 1.15], ['jar:2', -.9, 1.15, 2, 1], ['cat', .84, 2.0, -.5, 1.1],
  ['jar:3', .9, 1.75, 1.5, 1], ['brush:4', -.88, 2.15, 0, 1.2], ['tree', .88, 2.55, -2, 1.2], ['turtle', -.86, 2.6, -2.5, 1.1],
  ['jar:4', .94, 2.95, 1, 1], ['owl', -.88, 3.1, 1, 1], ['jar:5', -.94, 1.95, -3, 1.1], ['bear', .9, 3.45, -1.5, 1.1],
];
const RANGE = 3.8;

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
    obj.position.y = type === 'jar' ? -.3 : type === 'brush' ? 0 : -1;
    scene.add(holder);
    return {
      holder, obj, x, v, z, s, fig: !!BUILD[type], ph: i * 1.7,
      speed: .7 + (z + 5) * .07, ry: (x > 0 ? -.5 : .5) + (i % 3) * .2, rz: type === 'brush' ? (x > 0 ? .9 : -.9) : 0,
    };
  });

  let W = 0, H = 0, mx = 0, my = 0, cx = 0, cy = 0, lastS = scrollY, vel = 0;
  const resize = () => {
    W = innerWidth; H = innerHeight;
    renderer.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix();
  };
  resize(); addEventListener('resize', resize);

  // Fareyle üstüne gelince figür boyanır
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
  const figs = items.filter(i => i.fig);
  const tryPaint = e => {
    ptr.set(e.clientX / W * 2 - 1, -(e.clientY / H * 2 - 1)); ray.setFromCamera(ptr, cam);
    const hit = ray.intersectObjects(figs.map(f => f.obj), true)[0];
    if (!hit) return;
    const it = figs.find(f => { let o = hit.object; while (o && o !== f.obj) o = o.parent; return o; });
    if (it) { const d = it.obj.userData; d.target = 1; d.hold = performance.now() + 2600; it.hop = 1; }
  };
  addEventListener('pointermove', e => {
    mx = e.clientX / W * 2 - 1; my = e.clientY / H * 2 - 1;
    if (fine) tryPaint(e);
  }, { passive: true });
  addEventListener('pointerdown', tryPaint, { passive: true });
  if (!fine) { const h = document.querySelector('.hint'); if (h) h.textContent = 'Uçuşan figürlere dokun, boyansınlar.'; }

  const clock = new THREE.Clock();
  const frame = () => {
    const t = reduce ? 0 : clock.getElapsedTime(), now = performance.now();
    cx += (mx - cx) * .05; cy += (my - cy) * .05;
    if (!reduce) { cam.position.x = cx * 1.1; cam.position.y = -cy * .7; }
    cam.lookAt(0, 0, 0);
    const sy = scrollY; vel += ((sy - lastS) / H * 6 - vel) * .1; lastS = sy;
    const sf = sy / H, aspect = W / H, shrink = Math.min(1, .45 + aspect * .45);
    for (const it of items) {
      const hh = tanH * (cam.position.z - it.z), hw = hh * aspect;
      let vv = it.v - sf * it.speed;
      vv = ((vv + .4) % RANGE + RANGE) % RANGE - .4;
      it.hop = (it.hop || 0) * .94;
      it.holder.position.set(it.x * hw, (.5 - vv) * 2 * hh + Math.sin(t * .9 + it.ph) * .18 + it.hop * .35, it.z);
      it.holder.scale.setScalar(it.s * shrink);
      it.holder.rotation.set(
        cy * .25 + Math.sin(t * .6 + it.ph) * .08 + vel * .3,
        it.ry + Math.sin(t * .4 + it.ph) * .35 + cx * .6 + it.hop * Math.PI * 2 * .15,
        it.rz + Math.sin(t * .7 + it.ph) * .08 - vel * .15
      );
      if (it.fig) {
        const d = it.obj.userData;
        if (now > d.hold) d.target = 0;
        const np = d.p + (d.target - d.p) * (d.target ? .07 : .012);
        if (Math.abs(np - d.p) > .0005) {
          d.p = np;
          for (const k of ROLES) d.mats[k].color.lerpColors(PLASTER, d.paint[k], d.p);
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
