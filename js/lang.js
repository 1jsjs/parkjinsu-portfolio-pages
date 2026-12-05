// KR/EN 전환. data.js·data.en.js 다음, 다른 스크립트보다 먼저 불러온다.
// 고른 언어는 브라우저에 기억해 두고, 바꾸면 페이지를 다시 연다.
// 페이지에 직접 적힌 글은 data-en="영어 글"을 달아 두면 영어판에서 바뀐다(그림은 data-en-src).
(() => {
  const P = window.PF, E = window.PF_EN;
  let lang = 'ko';
  try {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'en' || q === 'ko') localStorage.setItem('pf-lang', q);
    lang = localStorage.getItem('pf-lang') || 'ko';
  } catch (e) { /* 저장소를 못 쓰면 한국어 */ }
  if (lang !== 'en' || !E) lang = 'ko';

  P.lang = lang;
  P.t = (ko, en) => (lang === 'en' ? en : ko);

  if (lang === 'en') {
    // 작업: id가 같은 것에 영어 글을 덮어쓴다
    [...P.cases, ...(P.more || [])].forEach((c) => {
      const e = E.cases[c.id];
      if (!e) return;
      const { captions, links, images, ...rest } = e;
      Object.assign(c, rest);
      if (captions) c.images = c.images.map(([src, cap, shape], i) => [src, captions[i] || cap, shape]);
      if (images) c.images = c.images.map((img, i) => images[i] || img);
      if (links) c.links = c.links.map(([label, url], i) => [links[i] || label, url]);
    });
    P.skills = E.skills;
    P.activity = E.activity;
    P.record = E.record;

    document.documentElement.lang = 'en';
    document.querySelectorAll('[data-en]').forEach((el) => { el.innerHTML = el.dataset.en; });
    document.querySelectorAll('[data-en-src]').forEach((el) => { el.src = el.dataset.enSrc; });
    document.querySelectorAll('[data-en-alt]').forEach((el) => { el.alt = el.dataset.enAlt; });
    document.querySelectorAll('[data-en-label]').forEach((el) => { el.setAttribute('aria-label', el.dataset.enLabel); });
    if (document.documentElement.dataset.enTitle) document.title = document.documentElement.dataset.enTitle;
  }

  // 머리글의 KR / EN 버튼
  document.querySelectorAll('[data-lang]').forEach((b) => {
    const on = b.dataset.lang === lang;
    b.classList.toggle('is-on', on);
    b.setAttribute('aria-pressed', on);
    b.addEventListener('click', () => {
      if (on) return;
      try { localStorage.setItem('pf-lang', b.dataset.lang); } catch (e) { return; }
      try { sessionStorage.setItem('pf-in', '1'); } catch (e) { /* 로더를 다시 보여 줄 뿐 */ }
      const u = new URL(location.href);
      u.searchParams.delete('lang');
      location.replace(u);
    });
  });
})();
