// 상세 페이지: 주소의 ?p=이름 으로 어떤 작업인지 정하고 data.js 내용으로 채운다
(() => {
  const { $, esc, reduce } = PFX;
  const list = window.PF.cases;
  const id = new URLSearchParams(location.search).get('p');
  const at = Math.max(0, list.findIndex((c) => c.id === id));
  const c = list[at];
  const next = list[(at + 1) % list.length];
  const pad = (n) => String(n).padStart(2, '0');

  document.title = `${c.name} · 박진수`;

  const cover = c.cover
    ? `<img src="${c.cover}" alt="${esc(c.name)} 대표 화면">`
    : `<div class="work-frame__nums">${c.numbers.map(([n, l]) => `<div><b>${n}</b><span>${esc(l)}</span></div>`).join('')}</div>`;

  const gallery = c.images.length
    ? `<div class="case__gallery">${c.images.map(([src, cap, shape]) =>
        `<figure class="${shape}" data-reveal><img src="${src}" alt="${esc(cap)}" loading="lazy"><figcaption class="mono gray">${esc(cap)}</figcaption></figure>`).join('')}</div>`
    : '';

  const links = c.links.length
    ? `<div class="case__label mono gray">LINKS</div>
       <div class="case__links">${c.links.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener"><span class="link-line">${esc(t)}</span> ↗</a>`).join('')}</div>`
    : '';

  $('#case').innerHTML = `
    <section class="case container">
      <a class="case__back mono" href="index.html#works" data-nav>← INDEX</a>
      <h1 class="case__name" data-split>${esc(c.name)}</h1>
      <div class="case__head">
        <p class="case__title case-fade">${esc(c.title)}</p>
        <dl class="case__facts case-fade">
          <div><dt>NO.</dt><dd>${pad(at + 1)} / ${pad(list.length)}</dd></div>
          <div><dt>TYPE</dt><dd>${esc(c.kind)}</dd></div>
          <div><dt>PERIOD</dt><dd>${esc(c.period)}</dd></div>
          <div><dt>ROLE</dt><dd>${esc(c.role)}</dd></div>
        </dl>
      </div>
    </section>
    <div class="case__cover case-fade">${cover}</div>
    <section class="case__body container">
      <div class="case__label mono gray">ABOUT</div>
      <p class="case__intro" data-reveal>${esc(c.intro)}</p>
      <div class="case__label mono gray">PROCESS</div>
      <ol class="case__steps">${c.process.map(([k, v], i) =>
        `<li data-reveal><span class="mono gray">${pad(i + 1)}</span><b>${esc(k)}</b><p>${esc(v)}</p></li>`).join('')}</ol>
      ${gallery}
      <div class="case__label mono gray">LESSON</div>
      <p class="case__lesson" data-reveal>${esc(c.lesson)}</p>
      ${links}
    </section>
    <a class="case__next" href="case.html?p=${next.id}" data-nav>
      <span class="mono">NEXT CASE ↗</span>
      <b>${esc(next.name)}</b>
    </a>`;

  PFX.split();
  PFX.smooth();
  PFX.navLinks();
  PFX.clock();

  gsap.set('.case-fade', { opacity: 0 });
  const enter = () => {
    gsap.to('.case__name .letter', { y: 0, duration: 1.5, ease: 'power4.inOut', stagger: { each: 0.03, from: 'center' } });
    gsap.to('.case-fade', { opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.08, delay: 0.7 });
  };
  if (reduce) { gsap.set('.case__name .letter', { y: 0 }); gsap.set('.case-fade', { opacity: 1 }); PFX.arrive(); }
  else PFX.arrive(enter);

  PFX.reveals();
  addEventListener('load', () => ScrollTrigger.refresh());
})();
