// 이력서 페이지: 작업과 스킬은 data.js에서 그대로 가져온다. 수상과 학력만 여기에 적는다.
(() => {
  const { $, esc } = PFX;
  const D = window.PF;

  // 수상만 적는다(탈락·순위 기록은 넣지 않음)
  const awards = D.t([
    ['SW캡스톤디자인 경진대회', '우수상 · Vispresso', '2026'],
    ['JBNU AI·SW 경진대회', 'SW부문 동상 · SpeakUp', '2026'],
    ['호남권 SW중심대학 LLM 해커톤', '장려상 · 소비 재판소', '2026']
  ], [
    ['SW Capstone Design Competition', 'Excellence Award · Vispresso', '2026'],
    ['JBNU AI·SW Competition', 'Bronze Prize, SW track · SpeakUp', '2026'],
    ['Honam SW Universities LLM Hackathon', 'Encouragement Award · Sobi Court', '2026']
  ]);
  const education = D.t([
    ['전북대학교', 'IT정보공학과 (컴퓨터인공지능학부) · 휴학 중', ''],
    ['Pre-SKALA', '온라인 부트캠프 · 최종 과제 제출', '2026'],
    ['정보처리기사', '필기 합격', '2026']
  ], [
    ['Jeonbuk National University', 'Department of Information Technology (Computer Science & Artificial Intelligence) · On leave', ''],
    ['Pre-SKALA', 'Online bootcamp · Final project submitted', '2026'],
    ['Engineer Information Processing', 'Passed the written exam', '2026']
  ]);

  const rows = (list) => list.map(([a, b, y]) =>
    `<li><b>${esc(a)}</b><p>${esc(b)}</p><em class="mono gray">${esc(y)}</em></li>`).join('');

  const block = (label, body) =>
    `<section class="resume__sec"><h2 class="mono gray">${label}</h2><div class="resume__body">${body}</div></section>`;

  $('#resume').innerHTML = `
    <div class="resume__top">
      <h1 class="resume__name">${D.t('박진수', 'Park Jinsu')}</h1>
      <button class="resume__print mono" type="button" id="printBtn">${D.t('PDF로 저장', 'Save as PDF')} ↓</button>
    </div>
    ${block('PROFILE', `
      <p class="resume__lead">${D.t('기획부터 디자인, 개발, 출시까지 혼자 끝까지 만들어서 내놓습니다.', 'I plan, design, build and ship things on my own, from start to finish.')}</p>
      <ul class="resume__contact mono">
        <li><a href="mailto:jinsu.build@gmail.com">jinsu.build@gmail.com</a></li>
        <li><a href="https://github.com/1jsjs" target="_blank" rel="noopener">github.com/1jsjs</a></li>
        <li><a href="https://parkjinsu.com">parkjinsu.com</a></li>
      </ul>`)}
    ${block('WORKS', `<ul class="resume__works">${D.cases.map((c) => `
      <li>
        <div><b><a href="case.html?p=${c.id}" data-nav>${esc(c.name)}</a></b><em class="mono gray">${esc(c.period)}</em></div>
        <p>${esc(c.summary)}</p>
        <span class="mono gray">${esc(c.role)} · ${esc(c.fact)}</span>
      </li>`).join('')}</ul>`)}
    ${block('AWARDS', `<ul class="resume__rows">${rows(awards)}</ul>`)}
    ${block('SKILLS', `<ul class="resume__rows">${D.skills.map((s) =>
      `<li><b>${esc(s.name)}</b><p>${s.list.map(esc).join(' · ')}</p><em></em></li>`).join('')}</ul>`)}
    ${block('EDUCATION', `<ul class="resume__rows">${rows(education)}</ul>`)}`;

  $('#printBtn').addEventListener('click', () => window.print());

  PFX.smooth();
  PFX.navLinks();
  PFX.clock();
  PFX.arrive();
  addEventListener('load', () => ScrollTrigger.refresh());
})();
