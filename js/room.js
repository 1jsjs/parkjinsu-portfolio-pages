// 작업 구간의 3D 방: 책상 위 모니터와 휴대폰에 작업 화면이 뜬다.
// 스크롤하면 방이 일어서며 안개가 걷히고, 그다음부터 작업이 하나씩 바뀐다.
// 화면을 누르면 상세로 가고, 옆으로 끌면 앞뒤 작업으로 넘어간다.
import * as THREE from '../vendor/three-0.160.0/three.module.js';

(() => {
  const D = window.PF, X = window.PFX;
  const stage = document.querySelector('.works__stage');
  const mount = document.getElementById('worksRoom');
  const track = document.getElementById('worksTrack');
  if (!D || !stage || !mount || !track || typeof gsap === 'undefined') return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  } catch (e) { return; } // 3D를 못 쓰는 환경에서는 평면 그림이 그대로 보인다

  const INK = '#14130f', CREAM = '#f2efe8';
  const n = D.cases.length;
  const INTRO = 0.6; // 방이 일어서는 데 쓰는 스크롤(화면 높이 단위)

  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  mount.appendChild(renderer.domElement);
  stage.classList.add('has-room');

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(INK);
  const fog = new THREE.Fog(INK, 0.01, 3.2);
  scene.fog = fog;
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);

  // 방 전체를 눈높이 근처를 축으로 돌린다
  const room = new THREE.Group();
  scene.add(room);
  const holder = new THREE.Group();
  holder.position.y = -1.05;
  room.add(holder);

  /* ---------- 그림으로 만드는 표면 ---------- */
  const canvasTex = (w, h, draw) => {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return t;
  };

  // 옆벽: 바닥 띠 조명에서 위로 갈수록 어두워진다
  const wallTex = canvasTex(64, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, h, 0, 0);
    gr.addColorStop(0, '#6b665a'); gr.addColorStop(0.06, '#4c483f'); gr.addColorStop(0.3, '#37342d'); gr.addColorStop(0.7, '#1f1e1a'); gr.addColorStop(1, '#161511');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
  // 바닥: 큰 타일 줄눈
  const floorTex = canvasTex(1024, 1024, (g, w, h) => {
    g.fillStyle = '#57534a'; g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 3;
    for (let i = 0; i <= 4; i++) { const p = (i / 4) * w; g.beginPath(); g.moveTo(p, 0); g.lineTo(p, h); g.moveTo(0, p); g.lineTo(w, p); g.stroke(); }
  });
  floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
  floorTex.repeat.set(2, 4);

  const W = 5, H = 2.9, DEPTH = 11, BACK = -2.6;
  const std = (color, rough = 0.8, metal = 0) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
  const add = (mesh, x, y, z, parent = holder) => { mesh.position.set(x, y, z); parent.add(mesh); return mesh; };
  const box = (w, h, d, mat) => new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);

  const floor = add(new THREE.Mesh(new THREE.PlaneGeometry(W, DEPTH), new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.55, metalness: 0.1 })), 0, 0, BACK + DEPTH / 2);
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
  const wallMat = new THREE.MeshBasicMaterial({ map: wallTex });
  const wl = add(new THREE.Mesh(new THREE.PlaneGeometry(DEPTH, H), wallMat), -W / 2, H / 2, BACK + DEPTH / 2); wl.rotation.y = Math.PI / 2;
  const wr = add(new THREE.Mesh(new THREE.PlaneGeometry(DEPTH, H), wallMat), W / 2, H / 2, BACK + DEPTH / 2); wr.rotation.y = -Math.PI / 2;
  add(new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ color: '#0d0c0a' })), 0, H / 2, BACK);
  const ceil = add(new THREE.Mesh(new THREE.PlaneGeometry(W, DEPTH), new THREE.MeshBasicMaterial({ color: '#0d0c0a' })), 0, H, BACK + DEPTH / 2); ceil.rotation.x = Math.PI / 2;
  // 바닥과 벽이 만나는 곳의 빛 띠
  const stripMat = new THREE.MeshBasicMaterial({ color: '#a39c89', fog: false });
  add(box(0.03, 0.03, 4.4, stripMat), -W / 2 + 0.02, 0.02, BACK + 2.2);
  add(box(0.03, 0.03, 4.4, stripMat), W / 2 - 0.02, 0.02, BACK + 2.2);

  /* ---------- 책상과 물건 ---------- */
  const wood = std('#3a342b', 0.7), dark = std('#191815', 0.55, 0.3), metal = std('#8d8a83', 0.35, 0.8);
  const deskTop = add(box(2.5, 0.05, 0.95, wood), 0, 0.745, 0); deskTop.castShadow = true; deskTop.receiveShadow = true;
  [[-1.17, -0.4], [1.17, -0.4], [-1.17, 0.4], [1.17, 0.4]].forEach(([x, z]) => { add(box(0.05, 0.72, 0.05, dark), x, 0.36, z).castShadow = true; });

  // 모니터 (16:10)
  const MW = 1.2, MH = 0.75, MY = 0.77 + 0.2 + MH / 2;
  const monitor = new THREE.Group(); monitor.position.set(-0.22, 0, -0.18); holder.add(monitor);
  add(box(MW + 0.05, MH + 0.05, 0.035, dark), 0, MY, -0.02, monitor).castShadow = true;
  add(box(0.07, 0.3, 0.03, metal), 0, 0.77 + 0.13, -0.05, monitor);
  add(box(0.34, 0.015, 0.2, metal), 0, 0.778, -0.02, monitor).castShadow = true;
  // 휴대폰 (거치대에 세움)
  const PW = 0.235, PH = 0.5, PY = 0.77 + 0.06 + PH / 2;
  const phone = new THREE.Group(); phone.position.set(0.74, 0, 0.02); phone.rotation.y = -0.34; holder.add(phone);
  const phoneBody = add(box(PW + 0.022, PH + 0.022, 0.022, dark), 0, PY, -0.012, phone); phoneBody.castShadow = true;
  add(box(0.13, 0.05, 0.1, metal), 0, 0.795, -0.03, phone).castShadow = true;
  phone.rotation.x = -0.12;

  // 자판·마우스·컵
  const kb = add(box(0.52, 0.018, 0.17, std('#24231f', 0.6)), -0.22, 0.779, 0.26); kb.castShadow = true;
  add(box(0.48, 0.004, 0.13, std('#3a3832', 0.9)), -0.22, 0.79, 0.26);
  add(box(0.065, 0.022, 0.105, std('#24231f', 0.5)), 0.22, 0.781, 0.27).castShadow = true;
  const cup = add(new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.04, 0.1, 24), std('#d9d3c4', 0.6)), -0.98, 0.82, 0.18); cup.castShadow = true;
  // 등받이 없는 의자 하나
  const stool = add(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.42, 32), std('#4a473f', 0.95)), 0.55, 0.21, 1.25); stool.castShadow = true; stool.receiveShadow = true;

  // 천장에서 내려온 등
  const LX = -0.1, LY = 2.32, LZ = 0.1;
  add(box(0.012, H - LY, 0.012, dark), LX, (H + LY) / 2, LZ);
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.19, 0.16, 32, 1, true), new THREE.MeshStandardMaterial({ color: '#191815', roughness: 0.5, side: THREE.DoubleSide })), LX, LY, LZ);
  add(new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), new THREE.MeshBasicMaterial({ color: '#fff3d6', fog: false })), LX, LY - 0.05, LZ);
  // 빛줄기
  const beamTex = canvasTex(64, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, 'rgba(255,240,210,.55)'); gr.addColorStop(1, 'rgba(255,240,210,0)');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
  const beam = add(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.5, LY - 1.75, 40, 1, true),
    new THREE.MeshBasicMaterial({ map: beamTex, transparent: true, opacity: 0.03, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false })), LX, (LY + 1.75) / 2, LZ);
  beam.renderOrder = 5;

  /* ---------- 조명 ---------- */
  scene.add(new THREE.AmbientLight('#fff4e0', 0.75));
  const spot = new THREE.SpotLight('#ffe9c4', 34, 7, 0.72, 0.8, 1.4);
  spot.position.set(LX, LY - 0.05, LZ); spot.target.position.set(LX, 0, LZ + 0.1);
  spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.bias = -0.0015;
  holder.add(spot, spot.target);
  const glow = new THREE.PointLight('#dfe8ff', 0.9, 2.2, 1.6); // 화면에서 나오는 빛
  glow.position.set(-0.22, MY - 0.1, 0.35); holder.add(glow);
  [-1, 1].forEach((s) => { const p = new THREE.PointLight('#fff1d8', 3.2, 6, 1.4); p.position.set(s * (W / 2 - 0.3), 0.25, 0.8); holder.add(p); });

  /* ---------- 화면에 띄울 그림 ---------- */
  const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  const loadImg = (src) => new Promise((res) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
  const contain = (g, im, w, h, pad) => {
    const s = Math.min((w - pad * 2) / im.width, (h - pad * 2) / im.height);
    const dw = im.width * s, dh = im.height * s;
    g.imageSmoothingQuality = 'high';
    g.drawImage(im, (w - dw) / 2, (h - dh) / 2, dw, dh);
  };
  // 넓은 그림이 없는 작업은 이름과 숫자로 화면을 만든다
  const card = (g, w, h, c) => {
    g.fillStyle = INK; g.fillRect(0, 0, w, h);
    g.fillStyle = CREAM; g.textBaseline = 'alphabetic';
    g.font = '400 38px "IBM Plex Mono", monospace';
    g.fillText(`${String(D.cases.indexOf(c) + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`, 80, 110);
    if (c.numbers) {
      const step = (w - 160) / c.numbers.length;
      c.numbers.forEach(([num, label], i) => {
        g.textAlign = 'center';
        g.font = '700 400px "Barlow Condensed", sans-serif'; g.fillStyle = CREAM;
        g.fillText(num, 80 + step * (i + 0.5), h / 2 + 150);
        g.font = '500 52px Pretendard, sans-serif'; g.fillStyle = '#8a857b';
        g.fillText(label, 80 + step * (i + 0.5), h / 2 + 230);
      });
      g.textAlign = 'left';
    } else {
      g.font = '700 330px "Barlow Condensed", sans-serif';
      g.fillText(c.name, 72, h / 2 + 90);
      g.font = '500 64px Pretendard, sans-serif'; g.fillStyle = '#8a857b';
      g.fillText(c.title || '', 80, h / 2 + 200);
    }
    g.font = '400 38px "IBM Plex Mono", monospace'; g.fillStyle = '#8a857b';
    g.fillText((c.fact || c.kind || '').toUpperCase(), 80, h - 80);
  };

  const mGeo = new THREE.PlaneGeometry(MW, MH), pGeo = new THREE.PlaneGeometry(PW, PH);
  const screenMat = (map) => new THREE.MeshBasicMaterial({ map, transparent: true, opacity: 0, fog: false, toneMapped: false });
  // 꺼진 유리
  add(new THREE.Mesh(mGeo, new THREE.MeshBasicMaterial({ color: '#070706', fog: false })), 0, MY, -0.001, monitor);
  add(new THREE.Mesh(pGeo, new THREE.MeshBasicMaterial({ color: '#070706', fog: false })), 0, PY, 0, phone);
  const mPlanes = [], pPlanes = [];
  D.cases.forEach((c, i) => {
    const mt = canvasTex(1920, 1200, (g, w, h) => { g.fillStyle = c.screenBg || INK; g.fillRect(0, 0, w, h); });
    const mp = add(new THREE.Mesh(mGeo, screenMat(mt)), 0, MY, 0.0005 + i * 0.0002, monitor);
    mPlanes.push(mp);
    const redraw = (im) => {
      const g = mt.image.getContext('2d'), w = 1920, h = 1200;
      if (im) { g.fillStyle = c.screenBg || INK; g.fillRect(0, 0, w, h); contain(g, im, w, h, c.screenPad == null ? 60 : c.screenPad); }
      else card(g, w, h, c);
      mt.needsUpdate = true;
    };
    if (c.screen) loadImg(c.screen).then((im) => (im ? redraw(im) : fonts.then(() => redraw(null))));
    else fonts.then(() => redraw(null));

    if (c.phone) {
      const pt = canvasTex(700, 1490, (g, w, h) => { g.fillStyle = '#0b0b0a'; g.fillRect(0, 0, w, h); });
      const pp = add(new THREE.Mesh(pGeo, screenMat(pt)), 0, PY, 0.001 + i * 0.0002, phone);
      pPlanes[i] = pp;
      loadImg(c.phone).then((im) => {
        if (!im) return;
        const g = pt.image.getContext('2d');
        // 휴대폰 화면은 가득 채운다(위쪽 기준)
        const s = Math.max(700 / im.width, 1490 / im.height);
        g.drawImage(im, (700 - im.width * s) / 2, 0, im.width * s, im.height * s);
        pt.needsUpdate = true;
      });
    }
  });

  /* ---------- 스크롤과 작업 순서 ---------- */
  let index = Math.max(0, X.work == null ? 0 : X.work);
  document.addEventListener('pf:work', (e) => { index = e.detail; });
  const st = { open: 0 }; // 0: 누운 방, 1: 선 방
  const ease = (t) => t * t * (3 - 2 * t);
  ScrollTrigger.create({
    trigger: track, start: 'top 75%', end: () => `top+=${innerHeight * INTRO} top`,
    onUpdate: (self) => { st.open = self.progress; }, onRefresh: (self) => { st.open = self.progress; }
  });
  const goTo = (k) => {
    k = Math.max(0, Math.min(n - 1, k));
    const y = track.getBoundingClientRect().top + scrollY + innerHeight * (INTRO + k + 0.5);
    if (X.lenis) X.lenis.scrollTo(y, { duration: 1.1 }); else scrollTo({ top: y, behavior: 'smooth' });
  };

  /* ---------- 마우스: 화면 위에서 누르기·끌기 ---------- */
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(), par = { x: 0, y: 0 };
  const pill = document.getElementById('worksPill');
  const pillX = pill && gsap.quickTo(pill, 'x', { duration: 0.45, ease: 'power3.out' });
  const pillY = pill && gsap.quickTo(pill, 'y', { duration: 0.45, ease: 'power3.out' });
  let over = false, down = null;
  const hits = (e) => {
    const r = renderer.domElement.getBoundingClientRect();
    ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ptr, camera);
    const list = [mPlanes[index]]; if (pPlanes[index]) list.push(pPlanes[index]);
    return st.open > 0.95 && ray.intersectObjects(list).length > 0;
  };
  const setOver = (v) => {
    if (v === over) return;
    over = v;
    stage.classList.toggle('is-over', v);
  };
  stage.addEventListener('pointermove', (e) => {
    const r = stage.getBoundingClientRect();
    par.x = ((e.clientX - r.left) / r.width) * 2 - 1; par.y = -(((e.clientY - r.top) / r.height) * 2 - 1);
    if (pill) { pillX(e.clientX - r.left + 18); pillY(e.clientY - r.top + 18); }
    setOver(!e.target.closest('a') && hits(e));
  });
  stage.addEventListener('pointerleave', () => { setOver(false); par.x = par.y = 0; });
  stage.addEventListener('pointerdown', (e) => { if (!e.target.closest('a') && hits(e)) down = { x: e.clientX, y: e.clientY }; });
  addEventListener('pointerup', (e) => {
    if (!down) return;
    const dx = e.clientX - down.x, dy = e.clientY - down.y; down = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { goTo(index + (dx < 0 ? 1 : -1)); return; }
    if (Math.abs(dx) < 8 && Math.abs(dy) < 8) {
      const link = document.querySelector(`.work-text[data-i="${index}"] .work-text__link`);
      if (link) link.click();
    }
  });

  /* ---------- 그리기 ---------- */
  const resize = () => {
    const w = mount.clientWidth, h = mount.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 1 ? 62 : 38; // 세로로 긴 화면에서는 더 넓게 본다
    camera.updateProjectionMatrix();
    stool.visible = w / h >= 1; // 세로 화면에서는 글자 자리를 가리므로 뺀다
  };
  addEventListener('resize', resize); resize();

  const cam = { x: 0, y: 0.1, z: 6.2, tx: 0, ty: 0 };
  const look = new THREE.Vector3();
  let open = 0, active = false, frame = 0;
  const lerp = (a, b, k) => a + (b - a) * k;
  const draw = () => {
    open = lerp(open, st.open, 0.07);
    const o = ease(open);
    room.rotation.x = 1.3 * (1 - o);
    fog.near = lerp(0.01, 5, o); fog.far = lerp(3.2, 16, o);
    stage.classList.toggle('is-ready', st.open > 0.9);

    // 휴대폰 작업이면 카메라가 휴대폰 쪽으로 조금 다가간다
    const onPhone = !!pPlanes[index];
    const gx = (onPhone ? 0.36 : -0.12) + par.x * 0.14;
    const gy = 0.16 + par.y * 0.07;
    const tall = camera.aspect < 1; // 세로 화면: 책상을 위쪽 절반에 두고 아래는 글자 자리로 비운다
    const gz = lerp(6.2, tall ? 3.3 : (onPhone ? 2.75 : 3.1), o);
    cam.x = lerp(cam.x, gx * o, 0.05); cam.y = lerp(cam.y, gy, 0.05); cam.z = lerp(cam.z, gz, 0.07);
    cam.tx = lerp(cam.tx, (onPhone ? 0.3 : -0.16) * o, 0.05); cam.ty = lerp(cam.ty, tall ? -0.5 : 0.12, 0.05);
    camera.position.set(cam.x, cam.y, cam.z);
    camera.lookAt(look.set(cam.tx, cam.ty, 0));

    mPlanes.forEach((p, i) => { const m = p.material; m.opacity += 0.12 * ((i === index ? 1 : 0) - m.opacity); p.visible = m.opacity > 0.004; });
    pPlanes.forEach((p, i) => { if (!p) return; const m = p.material; m.opacity += 0.12 * ((i === index ? 1 : 0) - m.opacity); p.visible = m.opacity > 0.004; });
    glow.intensity = 0.5 + 0.5 * o;
    renderer.render(scene, camera);
  };
  const loop = () => { draw(); frame = active ? requestAnimationFrame(loop) : 0; };
  const setActive = (v) => { active = v; if (v && !frame) frame = requestAnimationFrame(loop); };
  ScrollTrigger.create({
    trigger: '.works', start: 'top bottom', end: 'bottom top',
    onToggle: (self) => setActive(self.isActive), onRefresh: (self) => setActive(self.isActive)
  });
  if (X.reduce) { st.open = 1; open = 1; }
  draw();
  ScrollTrigger.refresh();
})();
