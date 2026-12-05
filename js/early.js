// 첫 화면을 그리기 전에 실행: 이미 들어온 적이 있으면 로더 없이 연다(보안 정책 때문에 페이지 안이 아니라 파일로 둔다)
if (sessionStorage.getItem('pf-nav') || sessionStorage.getItem('pf-in')) document.documentElement.classList.add('from-nav');
