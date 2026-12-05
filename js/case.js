// 상세 페이지: 주소의 ?p=이름 으로 어떤 작업인지 정하고 data.js 내용으로 채운다
(() => {
  const { $, esc, reduce } = PFX;
  const list = window.PF.cases, more = window.PF.more || [];
  const id = new URLSearchParams(location.search).get('p');
  // 작업 구간에 없는 작업(묶음 안의 앱 등)은 번호 없이 보여 주고, 다음 작업은 묶음으로 돌아간다
  const extra = more.find((x) => x.id === id);
  const at = extra ? -1 : Math.max(0, list.findIndex((x) => x.id === id));
  const c = extra || list[at];
  const next = extra ? (list.find((x) => x.id === 'apps') || list[0]) : list[(at + 1) % list.length];
  const pad = (n) => String(n).padStart(2, '0');

  document.title = `${c.name} · ${window.PF.t('박진수', 'Park Jinsu')}`;

  const cover = c.cover
    ? `<img src="${c.cover}" alt="${esc(c.name)} ${window.PF.t('대표 화면', 'cover')}">`
    : `<div class="work-frame__nums">${c.numbers.map(([n, l]) => `<div><b>${n}</b><span>${esc(l)}</span></div>`).join('')}</div>`;

  const gallery = c.images.length
    ? `<div class="case__gallery">${c.images.map(([src, cap, shape]) =>
        `<figure class="${shape}" data-reveal><img src="${src}" alt="${esc(cap)}" loading="lazy"><figcaption class="mono gray">${esc(cap)}</figcaption></figure>`).join('')}</div>`
    : '';

  const links = c.links.length
    ? `<div class="case__label mono gray">LINKS</div>
       <div class="case__links">${c.links.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener"><span class="link-line">${esc(t)}</span> ↗</a>`).join('')}</div>`
    : '';

  // 묶음에 든 것들: 작업 이름이면 그 상세로, 주소면 새 창으로
  const items = (c.items || []).length
    ? `<div class="case__label mono gray">LIST</div>
       <ol class="case__steps case__items">${c.items.map(([n, d, when, to]) => {
         const inner = `<span class="mono gray">${esc(when)}</span><b>${esc(n)}</b><p>${esc(d)}${to ? ' <i>↗</i>' : ''}</p>`;
         if (!to) return `<li data-reveal>${inner}</li>`;
         return to.startsWith('http')
           ? `<li data-reveal><a href="${to}" target="_blank" rel="noopener">${inner}</a></li>`
           : `<li data-reveal><a href="case.html?p=${to}" data-nav>${inner}</a></li>`;
       }).join('')}</ol>`
    : '';

  $('#case').innerHTML = `
    <section class="case container">
      <a class="case__back mono" href="index.html#works" data-nav>← INDEX</a>
      <h1 class="case__name${c.name.split(' ').some((w) => w.length >= 10) ? ' is-long' : ''}" data-split>${esc(c.name)}</h1>
      <div class="case__head">
        <p class="case__title case-fade">${esc(c.title)}</p>
        <dl class="case__facts case-fade">
          <div><dt>NO.</dt><dd>${extra ? '—' : `${pad(at + 1)} / ${pad(list.length)}`}</dd></div>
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
      ${items}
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
