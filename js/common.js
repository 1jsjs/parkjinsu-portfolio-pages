// 두 페이지가 함께 쓰는 것: 글자 쪼개기, 부드러운 스크롤, 화면 전환, 등장 효과, 시계
window.PFX = (() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let lenis = null;

  gsap.registerPlugin(ScrollTrigger);
  // 전환 판의 위치는 여기서부터 GSAP이 맡는다(CSS의 translateY와 겹치지 않게)
  gsap.set('.transition', { y: 0, yPercent: document.documentElement.classList.contains('from-nav') ? 0 : 100 });

  // "RECENT WORKS" → 낱말마다 가림막, 글자마다 span
  function split(root = document) {
    $$('[data-split]', root).forEach((el) => {
      if (el.dataset.done) return;
      const text = el.textContent.trim();
      el.dataset.done = '1';
      el.setAttribute('aria-label', text);
      el.innerHTML = text.split(' ').map((w) =>
        `<span class="word" aria-hidden="true">${[...w].map((c) => `<span class="letter">${esc(c)}</span>`).join('')}</span>`
      ).join('');
    });
  }

  function smooth() {
    if (reduce || typeof Lenis === 'undefined') return;
    lenis = new Lenis({ lerp: 0.09 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  function lock(on) {
    document.body.classList.toggle('is-locked', on);
    if (lenis) on ? lenis.stop() : lenis.start();
  }

  // 페이지 안 이동
  function anchors() {
    $$('[data-scroll]').forEach((a) => a.addEventListener('click', (e) => {
      const target = $(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { duration: 1.4 });
      else target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    }));
  }

  // 다른 페이지로 갈 때: 먹색 판이 아래에서 올라와 덮은 뒤 이동
  function go(href) {
    sessionStorage.setItem('pf-nav', '1');
    if (reduce) { location.href = href; return; }
    gsap.fromTo('.transition', { yPercent: 100 }, {
      yPercent: 0, duration: 0.75, ease: 'power4.inOut',
      onComplete: () => { location.href = href; }
    });
    // 애니메이션이 멈춰도(가려진 탭 등) 반드시 넘어가도록 한 번 더 건다
    setTimeout(() => { location.href = href; }, 1100);
  }
  function navLinks(root = document) {
    $$('a[data-nav]', root).forEach((a) => {
      if (a.dataset.bound) return;
      a.dataset.bound = '1';
      a.addEventListener('click', (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        go(a.getAttribute('href'));
      });
    });
  }
  // 도착했을 때: 덮고 있던 판이 위로 빠짐
  function arrive(after) {
    sessionStorage.removeItem('pf-nav');
    if (reduce) { gsap.set('.transition', { yPercent: -100 }); after && after(); return; }
    gsap.fromTo('.transition', { yPercent: 0 }, {
      yPercent: -100, duration: 0.85, ease: 'power4.inOut', delay: 0.1,
      onStart: () => after && after(),
      onComplete: () => { document.documentElement.classList.remove('from-nav'); gsap.set('.transition', { yPercent: 100 }); }
    });
  }
  // 뒤로 가기로 돌아왔을 때 판이 덮인 채 남지 않게
  addEventListener('pageshow', (e) => {
    if (e.persisted) { sessionStorage.removeItem('pf-nav'); gsap.set('.transition', { yPercent: 100 }); document.documentElement.classList.remove('from-nav'); }
  });

  // 스크롤해서 보일 때 나타나는 것들
  function reveals() {
    $$('.anim-title').forEach((el) => {
      gsap.from($$('.letter', el), {
        yPercent: 110, duration: 1.2, ease: 'power4.out', stagger: { each: 0.03, from: 'center' },
        scrollTrigger: { trigger: el, start: 'top 88%' }
      });
    });
    $$('[data-reveal]').forEach((el) => {
      gsap.to(el, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 86%' } });
    });
  }

  function clock() {
    const el = $('#clock');
    if (!el) return;
    const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Seoul', hour: '2-digit', minute: '2-digit' });
    const tick = () => { el.textContent = fmt.format(new Date()); };
    tick(); setInterval(tick, 20000);
  }

  // 메뉴 띠: 맨 위에서는 지금처럼 글자만 겹쳐 보이고(blend), 내려가면 아래 화면의 바탕색으로 띠를 깔아
  // 큰 제목 글자와 메뉴 글자가 겹쳐 읽히지 않는 일을 막는다.
  (function headerBar() {
    const h = $('.header');
    if (!h) return;
    const parse = (c) => { const m = c.match(/[\d.]+/g); return m ? m.map(Number) : null; };
    let queued = false;
    const paint = () => {
      queued = false;
      if (window.scrollY < 8) { h.classList.remove('is-bar'); return; }
      const y = h.getBoundingClientRect().bottom + 2;
      let bg = null;
      for (const el of document.elementsFromPoint(window.innerWidth / 2, y)) {
        if (h.contains(el)) continue;
        // body 바탕은 is-dark로 바뀌는 동안 색이 서서히 변하므로, 중간색 대신 도착할 색을 쓴다.
        if (el === document.body) { bg = document.body.classList.contains('is-dark') ? [20, 19, 15] : [242, 239, 232]; break; }
        const c = parse(getComputedStyle(el).backgroundColor);
        if (c && (c.length < 4 || c[3] > 0.5)) { bg = c; break; }
      }
      if (!bg) bg = [242, 239, 232];
      const dark = (0.299 * bg[0] + 0.587 * bg[1] + 0.114 * bg[2]) < 128;
      h.style.setProperty('--hbg', `rgb(${bg[0]}, ${bg[1]}, ${bg[2]})`);
      h.style.setProperty('--hfg', dark ? '#f2efe8' : '#14130f');
      h.classList.add('is-bar');
    };
    const ask = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    new MutationObserver(ask).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    ask();
  })();

  return { $, $$, esc, reduce, split, smooth, lock, anchors, navLinks, go, arrive, reveals, clock, get lenis() { return lenis; } };
})();
