// 첫 페이지 전용
(() => {
  const { $, $$, esc, reduce } = PFX;
  const D = window.PF;
  const mobile = () => innerWidth <= 768;

  /* ---------- 내용 채우기 ---------- */

  // 작업 슬라이드
  const frames = $('#worksFrames'), texts = $('#worksTexts');
  D.cases.forEach((c, i) => {
    const visual = c.cover
      ? `<img src="${c.cover}" alt="${esc(c.name)} ${D.t('화면', 'screen')}">`
      : `<div class="work-frame__nums">${c.numbers.map(([n, l]) => `<div><b>${n}</b><span>${esc(l)}</span></div>`).join('')}</div>`;
    frames.insertAdjacentHTML('beforeend', `<div class="work-frame" data-i="${i}">${visual}</div>`);
    texts.insertAdjacentHTML('beforeend', `
      <article class="work-text" data-i="${i}">
        <h3 class="work-text__name"><span>${esc(c.name)}</span></h3>
        <div class="work-text__info">
          <span class="mono gray">${esc(c.kind)}</span>
          <p>${esc(c.summary)}</p>
          <dl>
            <div><dt>PERIOD</dt><dd>${esc(c.period)}</dd></div>
            <div><dt>ROLE</dt><dd>${esc(c.role)}</dd></div>
          </dl>
        </div>
        <a class="work-text__link" href="case.html?p=${c.id}" data-nav>VIEW CASE <i>↗</i></a>
      </article>`);
  });
  // 큰 그림이나 제목을 눌러도 상세로 간다 (작은 VIEW CASE 글자만 눌리면 놓치기 쉽다)
  // 빈 바탕을 눌렀을 때는 넘어가지 않도록, 그림과 제목 위에서만 받는다
  const overWork = (e) => {
    const art = e.target.closest('.work-text.is-active');
    if (!art) return null;
    const hit = (el) => { if (!el) return false; const r = el.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; };
    const frame = frames.querySelector('.work-frame.is-active');
    return hit(frame && (frame.firstElementChild || frame)) || hit(art.querySelector('.work-text__name span')) ? art : null;
  };
  texts.addEventListener('mousemove', (e) => { texts.style.cursor = overWork(e) ? 'pointer' : ''; });
  texts.addEventListener('click', (e) => {
    if (e.target.closest('a')) return;
    const art = overWork(e);
    if (art) art.querySelector('.work-text__link').click();
  });
  const heroImg = $('#heroImg'), heroLink = $('.hero__recent');
  if (heroImg && heroLink) { heroImg.style.cursor = 'pointer'; heroImg.addEventListener('click', () => heroLink.click()); }
  $('#worksAll').textContent = D.cases.length;
  // 앞의 0.6화면은 방이 일어서는 도입, 그 뒤로 작업마다 한 화면씩 쓴다
  const WORK_INTRO = 0.6;
  $('#worksTrack').style.height = `${(D.cases.length + 1 + WORK_INTRO) * 100}vh`;

  // 활동 분류 칸
  // 스킬 칸: 넓은 화면에서는 올린 칸이 넓어지고, 좁은 화면에서는 누른 칸이 펼쳐진다
  const skillsRow = $('#skillsRow');
  if (skillsRow && D.skills) {
    skillsRow.innerHTML = D.skills.map((s) => `
      <article class="skill" tabindex="0">
        <div class="skill__top"><span class="skill__no mono">${esc(s.no)}</span><span class="skill__plus mono">+</span></div>
        <h3 class="skill__name">${esc(s.name)}</h3>
        <ul class="skill__list mono">${s.list.map((l) => `<li>/ ${esc(l)}</li>`).join('')}</ul>
        <div class="skill__body">
          <p>${esc(s.text)}</p>
          ${s.case ? `<a class="skill__link mono" href="case.html?p=${s.case}" data-nav>${esc(s.caseName)} <i>↗</i></a>` : ''}
        </div>
      </article>`).join('');
    skillsRow.addEventListener('click', (e) => {
      if (innerWidth > 768 || e.target.closest('a')) return;
      const el = e.target.closest('.skill');
      if (!el) return;
      const open = el.classList.contains('is-open');
      $$('.skill', skillsRow).forEach((x) => x.classList.remove('is-open'));
      if (!open) el.classList.add('is-open');
    });
  }

  const cols = $('#activityCols');
  D.activity.forEach((a, i) => {
    const items = a.items.map(([name, result, when, id]) => {
      const inner = `<b>${esc(name)}</b><span>${esc(result)}</span><span class="mono">${esc(when)}</span><i>${id ? '↗' : ''}</i>`;
      // 네 번째 값이 그림 경로면 인증서 같은 근거 그림이다. 페이지를 떠나지 않고 그 자리에서 띄운다
      if (id && id.startsWith('img/')) return `<a class="act-item" href="${esc(id)}" data-proof aria-label="${esc(name)}, ${esc(result)}, ${D.t('인증서 보기', 'view certificate')}">${inner}</a>`;
      return id ? `<a class="act-item" href="case.html?p=${id}" data-nav>${inner}</a>` : `<div class="act-item">${inner}</div>`;
    }).join('');
    cols.insertAdjacentHTML('beforeend', `
      <div class="act-col${i === 0 ? ' is-open' : ''}" tabindex="0" role="button" aria-expanded="${i === 0}">
        <span class="act-col__plus" aria-hidden="true">+</span>
        <div class="act-col__no">${esc(a.no)}</div>
        <h3 class="act-col__name">${esc(a.name)}</h3>
        <p class="act-col__ko">${esc(a.ko)}</p>
        <div class="act-col__body">
          <p class="act-col__text">${esc(a.text)}</p>
          ${items}
        </div>
      </div>`);
  });
  // 근거 그림(인증서) 크게 보기: 바탕이나 닫기 버튼을 누르거나 Esc를 누르면 닫힌다
  cols.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-proof]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    const box = document.createElement('div');
    box.className = 'proof';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', D.t('인증서', 'Certificate'));
    box.innerHTML = `<button class="proof__close mono" type="button">CLOSE ×</button><img src="${a.getAttribute('href')}" alt="${esc(a.querySelector('b').textContent)} ${D.t('인증서', 'certificate')}">`;
    const onKey = (ev) => { if (ev.key === 'Escape') close(); };
    // 로더용 잠금(body 높이를 100vh로 묶음)은 페이지 중간에서 쓰면 맨 위로 튀므로, 여기서는 스크롤 입력만 막는다
    const hold = (ev) => ev.preventDefault();
    function close() { box.remove(); if (PFX.lenis) PFX.lenis.start(); removeEventListener('keydown', onKey); a.focus({ preventScroll: true }); }
    box.addEventListener('wheel', hold, { passive: false });
    box.addEventListener('touchmove', hold, { passive: false });
    box.addEventListener('click', close);
    addEventListener('keydown', onKey);
    document.body.appendChild(box);
    if (PFX.lenis) PFX.lenis.stop();
    box.querySelector('button').focus();
  });

  let openedAt = 0;
  const open = (col) => $$('.act-col', cols).forEach((c) => {
    const on = c === col;
    if (on && !c.classList.contains('is-open')) openedAt = performance.now();
    c.classList.toggle('is-open', on);
    c.setAttribute('aria-expanded', on);
  });
  // 칸이 막 펼쳐지는 동안에는 아직 보이지 않는 항목이 대신 눌리지 않게 막는다
  cols.addEventListener('click', (e) => {
    if (e.target.closest('a.act-item') && performance.now() - openedAt < 700) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  $$('.act-col', cols).forEach((col) => {
    col.addEventListener('mouseenter', () => { if (!mobile()) open(col); });
    col.addEventListener('click', (e) => { if (!e.target.closest('a')) open(col); });
    col.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target === col) { e.preventDefault(); open(col); } });
  });

  // 기록
  $('#recordList').innerHTML = D.record.map(([n, r, y]) => `<li><b>${esc(n)}</b><span>${esc(r)}</span><em>${esc(y)}</em></li>`).join('');

  /* ---------- 공통 준비 ---------- */
  PFX.split();
  PFX.smooth();
  PFX.anchors();
  PFX.navLinks();
  PFX.clock();

  /* ---------- 첫 화면 등장 ---------- */
  function heroIn() {
    const tl = gsap.timeline();
    tl.to('.hero__word .letter', { y: 0, duration: 1.6, ease: 'power4.inOut', stagger: { each: 0.03, from: 'center' } })
      .to('.hero-fade', { opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.06 }, '-=0.8');
    return tl;
  }

  const fromNav = document.documentElement.classList.contains('from-nav');
  const viaLink = !!sessionStorage.getItem('pf-nav'); // 새로 고침이 아니라 링크를 눌러 들어온 경우
  if (reduce) {
    gsap.set('.loader', { display: 'none' });
    gsap.set('.hero__word .letter', { y: 0 });
    gsap.set('.hero-fade', { opacity: 1 });
    sessionStorage.setItem('pf-in', '1');
    if (fromNav) PFX.arrive();
  } else if (fromNav) {
    // 이미 들어온 적이 있으면 로더는 다시 보이지 않는다
    gsap.set('.loader', { display: 'none' });
    PFX.arrive(heroIn);
    // 주소에 #works 같은 자리가 붙어 있으면 그 자리로 내려간다
    const spot = viaLink && location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (spot) [60, 400].forEach((ms) => setTimeout(() => scrollTo(0, spot.getBoundingClientRect().top + scrollY), ms));
  } else {
    // 로더: 이름이 올라오고, 숫자가 100까지 센 뒤, 판이 위로 빠진다
    PFX.lock(true);
    scrollTo(0, 0);
    const count = { v: 0 };
    // 글자를 원통 둘레에 한 자씩 세워 둥근 띠 두 개를 만든다
    $$('.loader .ring').forEach((ring) => {
      const spin = ring.firstElementChild;
      const one = ring.dataset.text, text = one.repeat(Math.max(1, Math.round(44 / one.length)));
      const slot = parseFloat(getComputedStyle(ring).fontSize) * 0.6; // 글자 한 칸 너비
      const radius = (text.length * slot) / (2 * Math.PI);
      spin.innerHTML = [...text].map((ch, i) => `<span style="transform:rotateY(${(i / text.length) * 360}deg) translateZ(${radius.toFixed(1)}px)">${ch === ' ' ? '&nbsp;' : ch}</span>`).join('');
    });
    const sway = gsap.to('#loaderTilt', { rotationX: '+=5', rotationZ: '-=4', duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    gsap.timeline()
      .fromTo('.ring--a', { y: '120vh' }, { y: '-0.74em', duration: 1.5, ease: 'power4.out' }, 0.1)
      .fromTo('.ring--b', { y: '120vh' }, { y: '0.74em', duration: 1.3, ease: 'power4.out' }, 0.35)
      .to('.loader__count', { opacity: 1, duration: 0.4 }, 0.9)
      .to(count, { v: 100, duration: 1.7, ease: 'power3.out', onUpdate: () => { $('#loaderCount').textContent = Math.round(count.v); } }, 0.9)
      .to('.loader__count', { opacity: 0, duration: 0.25 }, '+=0.1')
      .to('.ring--b', { y: '120vh', duration: 0.8, ease: 'power4.in' }, '<')
      .to('.ring--a', { y: '120vh', duration: 0.8, ease: 'power4.in' }, '<0.08')
      .to('.loader', { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '-=0.3')
      .add(() => { sway.kill(); PFX.lock(false); gsap.set('.loader', { display: 'none' }); sessionStorage.setItem('pf-in', '1'); })
      .add(heroIn(), '-=0.55');
  }

  // 마우스를 따라 살짝 움직이는 그림
  if (!reduce && matchMedia('(hover: hover)').matches) {
    const img = $('#heroImg');
    const tx = gsap.quickTo(img, 'x', { duration: 0.9, ease: 'power3.out' });
    const ty = gsap.quickTo(img, 'y', { duration: 0.9, ease: 'power3.out' });
    const tr = gsap.quickTo(img, 'rotation', { duration: 0.9, ease: 'power3.out' });
    addEventListener('mousemove', (e) => {
      const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
      tx(nx * 46); ty(ny * 30); tr(nx * 3);
    });
  }

  /* ---------- 스크롤 ---------- */
  PFX.reveals();

  // 어두운 구간에 들어가면 바탕이 뒤집힌다
  ScrollTrigger.create({
    trigger: '.dark-zone', start: 'top 55%', end: 'bottom 45%',
    toggleClass: { targets: document.body, className: 'is-dark' }
  });

  // 작업: 스크롤 위치로 몇 번째 작업인지 정한다
  const n = D.cases.length;
  let current = -1;
  function setWork(i) {
    if (i === current) return;
    current = i;
    $$('.work-frame, .work-text').forEach((el) => {
      const k = Number(el.dataset.i);
      el.classList.toggle('is-active', k === i);
      el.classList.toggle('is-past', k < i);
    });
    $('#worksNow').textContent = i + 1;
    window.PFX.work = i;
    document.dispatchEvent(new CustomEvent('pf:work', { detail: i }));
  }
  ScrollTrigger.create({
    trigger: '#worksTrack', start: 'top top', end: 'bottom bottom',
    onUpdate: (self) => {
      setWork(Math.max(0, Math.min(n - 1, Math.floor(self.progress * (n + WORK_INTRO) - WORK_INTRO))));
      gsap.set('#worksBar', { scaleX: self.progress });
    }
  });
  // 구간이 보이기 시작할 때 첫 작업을 켠다. 중간으로 바로 뛰어든 경우(새로 고침, 스크롤 막대 끌기)에는
  // 위에서 이미 정한 작업을 첫 작업으로 되돌리지 않는다
  ScrollTrigger.create({ trigger: '#worksTrack', start: 'top 70%', once: true, onEnter: () => { if (current < 0) setWork(0); } });

  /* ---------- 소개: 타자 치듯 한 자씩 나오는 글 ---------- */
  if (!reduce) {
    $$('.about__name, .about__block p').forEach((el) => {
      // 글자를 한 자씩 감싸 둔다. 자리는 처음부터 차지하므로 치는 동안 줄이 밀리지 않는다
      const wrap = (node) => {
        [...node.childNodes].forEach((c) => {
          if (c.nodeType === 3) {
            const frag = document.createDocumentFragment();
            [...c.textContent].forEach((ch) => { const s = document.createElement('span'); s.className = 'tw'; s.textContent = ch; frag.appendChild(s); });
            c.replaceWith(frag);
          } else if (c.nodeType === 1 && c.tagName !== 'BR') wrap(c);
        });
      };
      el.setAttribute('aria-label', el.textContent);
      wrap(el);
      const chars = $$('.tw', el), pos = { i: 0 };
      let shown = 0;
      ScrollTrigger.create({
        trigger: el, start: 'top 82%', once: true,
        onEnter: () => gsap.to(pos, {
          i: chars.length, duration: Math.min(2.4, chars.length * 0.022), ease: 'none',
          onUpdate: () => {
            const k = Math.floor(pos.i);
            for (; shown < k; shown++) chars[shown].classList.add('is-on');
            const old = el.querySelector('.is-caret'); if (old) old.classList.remove('is-caret');
            if (k > 0 && k < chars.length) chars[k - 1].classList.add('is-caret');
          },
          onComplete: () => { chars.forEach((c) => c.classList.add('is-on')); const last = chars[chars.length - 1]; last.classList.add('is-caret', 'is-blink'); setTimeout(() => last.classList.remove('is-caret', 'is-blink'), 1400); }
        })
      });
    });
  }

  /* ---------- 떨어지는 이름표 ---------- */
  function stack() {
    const field = $('#stackField');
    if (typeof Matter === 'undefined' || reduce) { $('.stack__hint').style.display = 'none'; return; }
    const { Engine, Bodies, Body, Composite, Mouse, MouseConstraint, Events } = Matter;
    const engine = Engine.create();
    engine.gravity.y = 1.1;
    // 프레임 수가 아니라 실제 흐른 시간만큼 물리를 진행한다(느린 화면에서도 같은 속도)
    let running = false, acc = 0;
    const STEP = 1000 / 60;
    gsap.ticker.add((time, delta) => {
      if (!running) return;
      acc += Math.min(delta, 1000);
      while (acc >= STEP) { Engine.update(engine, STEP); acc -= STEP; }
    });
    let W = field.clientWidth, H = field.clientHeight, started = false, walls = [];

    const makeWalls = () => {
      Composite.remove(engine.world, walls);
      const t = 200;
      walls = [
        Bodies.rectangle(W / 2, H + t / 2, W * 2, t, { isStatic: true }),
        Bodies.rectangle(-t / 2, H / 2, t, H * 4, { isStatic: true }),
        Bodies.rectangle(W + t / 2, H / 2, t, H * 4, { isStatic: true })
      ];
      Composite.add(engine.world, walls);
    };

    const pairs = D.stack.map((name) => {
      const el = document.createElement('div');
      el.className = 'tag';
      el.textContent = name;
      field.appendChild(el);
      return { el };
    });

    function drop() {
      if (started) return;
      started = true;
      W = field.clientWidth; H = field.clientHeight;
      makeWalls();
      pairs.forEach((p, i) => {
        const w = p.el.offsetWidth, h = p.el.offsetHeight;
        p.w = w; p.h = h;
        p.body = Bodies.rectangle(
          W * (0.12 + 0.76 * Math.random()), -h - i * (h * 1.4), w, h,
          { chamfer: { radius: h / 2 - 1 }, restitution: 0.35, friction: 0.4, angle: (Math.random() - 0.5) * 0.9 }
        );
        Composite.add(engine.world, p.body);
        p.el.style.visibility = 'visible';
      });
      // 잡아서 던지기(스크롤은 막지 않는다)
      if (matchMedia('(hover: hover)').matches) {
        const mouse = Mouse.create(field);
        ['wheel', 'mousewheel', 'DOMMouseScroll'].forEach((ev) => mouse.element.removeEventListener(ev, mouse.mousewheel));
        Composite.add(engine.world, MouseConstraint.create(engine, { mouse, constraint: { stiffness: 0.2, render: { visible: false } } }));
      } else {
        $('.stack__hint').style.display = 'none';
      }
      Events.on(engine, 'afterUpdate', () => {
        pairs.forEach((p) => {
          const { x, y } = p.body.position;
          p.el.style.transform = `translate(${x - p.w / 2}px, ${y - p.h / 2}px) rotate(${p.body.angle}rad)`;
        });
      });
    }

    ScrollTrigger.create({
      trigger: '#stack', start: 'top 35%', end: 'bottom top',
      onEnter: () => { drop(); running = true; },
      onEnterBack: () => { running = true; },
      onLeave: () => { running = false; },
      onLeaveBack: () => { running = false; }
    });

    let rt;
    addEventListener('resize', () => {
      clearTimeout(rt);
      rt = setTimeout(() => {
        if (!started) return;
        W = field.clientWidth; H = field.clientHeight;
        makeWalls();
        pairs.forEach((p) => { if (p.body.position.y > H || p.body.position.x > W) Body.setPosition(p.body, { x: W / 2, y: H / 3 }); });
      }, 200);
    });
  }
  stack();

  // 문의 폼: 글을 문의 서버로 보내면 서버가 메일로 전달한다. 실패하면 메일 주소로 안내한다.
  const form = $('#contactForm');
  if (form) {
    const T = D.t, status = $('#contactStatus'), btn = $('button', form);
    const say = (text, bad) => { status.textContent = text; status.classList.toggle('is-bad', !!bad); };
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = new FormData(form);
      const body = { name: f.get('name').trim(), email: f.get('email').trim(), message: f.get('message').trim(), website: f.get('website') };
      if (!body.name) return say(T('이름을 적어 주세요.', 'Please enter your name.'), true);
      if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(body.email)) return say(T('회신 받을 메일 주소를 확인해 주세요.', 'Please check your email address.'), true);
      if (body.message.length < 5) return say(T('내용을 조금 더 적어 주세요.', 'Please write a little more.'), true);
      btn.disabled = true;
      say(T('보내는 중입니다…', 'Sending…'));
      try {
        const r = await fetch('https://portfolio-contact.jinsu-build.workers.dev', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
        if (r.status === 429) { say(T('잠시 뒤에 다시 보내 주세요.', 'Please try again in a minute.'), true); return; }
        if (!r.ok) throw new Error(r.status);
        form.reset();
        say(T('보냈습니다. 적어 주신 메일로 답장하겠습니다.', 'Sent. I will reply to the email you gave.'));
      } catch (err) {
        say(T('보내지 못했습니다. jinsu.build@gmail.com 으로 메일을 보내 주세요.', 'Could not send. Please email jinsu.build@gmail.com instead.'), true);
      } finally { btn.disabled = false; }
    });
  }

  addEventListener('load', () => ScrollTrigger.refresh());
})();
