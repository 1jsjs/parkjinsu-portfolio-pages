// 사이트에 들어가는 내용은 전부 이 파일에 있습니다. 글을 고칠 때는 여기만 고치면 됩니다.
window.PF = {
  // screen은 3D 방의 모니터에, phone은 휴대폰에 뜨는 그림입니다. screen이 없으면 이름으로 화면을 만듭니다.
  cases: [
    {
      id: 'reeltime',
      name: 'REELTIME',
      title: '영화 한 편만큼',
      summary: '영화 한 편의 상영 시간만큼 휴대폰을 잠그는 iOS 집중 앱',
      kind: 'iOS 앱 · 개인',
      period: '2026.10 – 11',
      role: '기획 · 디자인 · 개발 · 출시',
      fact: 'App Store 출시',
      cover: 'img/screen/reeltime.jpg',
      screen: 'img/screen/reeltime.jpg', screenPad: 0, phone: 'img/draw/rt_home.jpg',
      intro: '영화 한 편만큼 휴대폰을 잠급니다. 끝까지 버티면 그 시간이 포스터 한 장으로 남습니다.',
      process: [
        ['컨셉', '첫 화면은 흔한 AI풍이었습니다. 먹색과 크림색의 조용한 앱으로 다시 잡았습니다.'],
        ['포스터', '세 가지 방식을 버리고, 집중한 분을 큰 숫자로 찍기로 했습니다.'],
        ['검증', '영화 검색 1만 건에서 첫 결과 정답 91.1%. 강제 종료·재부팅·앱 삭제는 실기기로 시험했습니다.']
      ],
      lesson: '디자인은 물어볼 사람이 있었다면 더 빨랐을 겁니다.',
      images: [
        ['img/draw/rt_home.jpg', '홈 화면', 'tall'],
        ['img/draw/rt_screening.jpg', '상영 중 화면', 'tall'],
        ['img/rt_poster.jpg', '숫자 포스터 시안', 'wide']
      ],
      links: []
    },
    {
      id: 'vispresso',
      name: 'VISPRESSO',
      title: '긴 영상을 짧게',
      summary: '긴 방송 영상에서 쇼츠 후보를 찾아 주고, 사람이 검수해 내보내는 편집 시스템',
      kind: '4인 팀 · 전주MBC 산학 연계',
      period: '2026.03 – 06',
      role: '기획 · 검토 화면 개발 · 회의 정리',
      fact: 'SW캡스톤디자인 경진대회 우수상',
      cover: 'img/screen/vispresso.jpg',
      screen: 'img/screen/vispresso.jpg', screenPad: 0,
      intro: '긴 방송 영상을 넣으면 AI가 쇼츠 후보를 고릅니다. 사람이 구간과 자막을 고쳐서 내보냅니다.',
      process: [
        ['문제', '방송사는 긴 영상을 쇼츠로 빨리 바꿔야 하는데, 구간을 찾고 검수하는 일은 손으로 반복하고 있었습니다.'],
        ['구조', 'AI는 후보와 초안까지만 만듭니다. 마지막 판단은 사람이 합니다.'],
        ['맡은 일', '기획에 참여했고, 긴 영상을 받아 작업을 구성하고 결과를 검토하는 화면을 만들었습니다. 전주MBC와의 회의를 포함해 모든 회의의 회의록과 할 일을 정리했고, 결과 포스터를 만들었습니다.'],
        ['결과', '예선을 거쳐 본선에서 발표했고 우수상을 받았습니다.']
      ],
      lesson: '코드보다 정리와 조율을 더 많이 맡았습니다. 무엇을 맡을지는 처음에 정해야 한다는 걸 배웠습니다.',
      images: [
        ['img/draw/vp_flow.jpg', '작업 단계와 추천 구간 화면', 'wide'],
        ['img/vp_award.jpg', '2026학년도 1학기 SW캡스톤디자인 경진대회 우수상', 'wide']
      ],
      links: [['팀 저장소', 'https://github.com/Me1e/jbnu_capstone_vispresso']]
    },
    {
      id: 'thumbstap',
      name: 'THUMBSTAP',
      title: '엄지 두 번',
      summary: '트랙패드를 엄지로 두 번 두드리면 앱 격자가 뜨는 맥 실행기',
      kind: 'macOS 앱 · 개인 · 오픈소스',
      period: '2026.07',
      role: '전부',
      fact: 'MIT 공개 · Homebrew 배포',
      cover: 'img/screen/thumbstap.jpg',
      screen: 'img/screen/thumbstap.jpg', screenPad: 0,
      intro: '맥에서 Launchpad가 사라져서 만들었습니다. 엄지로 트랙패드를 두 번 두드리면 앱 격자가 뜹니다.',
      process: [
        ['제스처', '세 손가락, 네 손가락 동작은 맥이 이미 씁니다. 아무도 안 쓰는 엄지 두드림을 골랐습니다.'],
        ['구분', '손가락이 닿은 모양이 얼마나 길쭉한지로 엄지를 가립니다. 재 보니 손끝은 1.09~1.57, 엄지는 1.64~1.95로 겹치지 않았습니다.'],
        ['오작동', '실제 클릭과 그 직후 0.15초는 인식을 멈춥니다. 아이콘을 끌다가 격자가 뜨는 일을 막았습니다.'],
        ['배포', 'Homebrew로 설치할 수 있게 했습니다. 판별 로직은 기기 없이도 시험할 수 있게 따로 떼었습니다.']
      ],
      lesson: '비공개 프레임워크 위에 지은 도구라 맥이 바뀌면 깨질 수 있습니다. 그 위험은 README에 그대로 적었습니다.',
      images: [],
      links: [['GitHub', 'https://github.com/1jsjs/thumbstap']]
    },
    {
      id: 'apps',
      name: 'IDEA TO APP',
      title: '아이디어를 앱으로',
      summary: '떠오른 생각을 며칠 안에 누를 수 있는 앱으로 만들어 내놓은 기록',
      kind: '개인 · 일부 팀',
      period: '2026.05 – 11',
      role: '기획 · 디자인 · 개발 · 출시',
      fact: '토스 미니앱 출시 · 해커톤 수상',
      cover: 'img/screen/apps.jpg',
      screen: 'img/screen/apps.jpg', screenPad: 0, phone: 'img/screen/sobi.jpg',
      intro: '생각이 떠오르면 며칠 안에 누를 수 있는 것으로 만듭니다. 그렇게 만든 앱들입니다.',
      // 네 번째 값이 작업 이름이면 그 상세 페이지로, 주소면 새 창으로 갑니다.
      items: [
        ['소비 재판소', 'LLM 해커톤 장려상 · 토스 미니앱으로 새롭게 출시', '2026.08 · 10', 'sobi'],
        ['미니카 그랑프리', '3D 경주 게임 · 원스토어·토스 미니앱 출시', '2026.10', null],
        ['SpeakUp', '발표 코치 · JBNU AI·SW 경진대회 동상', '2026.06', 'speakup'],
        ['Sourcenote', '근거 붙이는 강의 노트 · Meta 해커톤 제출', '2026.11', 'sourcenote'],
        ['MyUI', '고령층 쇼핑 앱 · Pre-SKALA 해커톤', '2026.11', null]
      ],
      process: [
        ['시작', '해커톤이나 대회의 주제에서 시작한 것이 많습니다.'],
        ['만들기', '며칠 안에 눌러 볼 수 있는 데까지 만듭니다.'],
        ['내놓기', '끝난 뒤에도 쓸 만하면 혼자 다듬어 스토어에 올립니다. 소비 재판소가 그렇게 토스에 나갔습니다.']
      ],
      lesson: '빨리 만드는 것보다, 만든 것을 끝까지 내놓고 디벨롭하거나 유지보수하는 것이 더 어려웠습니다.',
      images: [
        ['img/screen/sobi.jpg', '소비 재판소', 'tall'],
        ['img/draw/su_web.jpg', 'SpeakUp', 'wide'],
        ['img/draw/sn_check.jpg', 'Sourcenote', 'wide']
      ],
      links: []
    },
    {
      id: 'opensource',
      name: 'OPEN SOURCE',
      title: '남의 코드 고치기',
      summary: '남이 만든 프로젝트에서 문제를 찾아 고쳐 보낸 기록',
      kind: '오픈소스 기여 · 개인',
      period: '2026.06',
      role: '원인 찾기 · 수정 · PR',
      fact: 'PR 3건 병합',
      cover: 'img/screen/opensource.jpg',
      screen: 'img/screen/opensource.jpg', screenPad: 0,
      intro: '화제가 된 저장소를 읽거나 직접 쓰다가 문제를 찾아 고쳐 보냈습니다. 세 건이 받아들여졌습니다.',
      items: [
        ['apple/coremltools', 'layer_norm beta shape 검증 오류 수정', '2026.06', 'https://github.com/apple/coremltools/pull/2736'],
        ['odysseus', '세션 정리 기준 시각의 타임존 버그 수정', '2026.06', 'https://github.com/odysseus-dev/odysseus/pull/2488'],
        ['alhangeul-macos', '코드 리뷰 지침 문서 정리', '2026.06', 'https://github.com/postmelee/alhangeul-macos/pull/328']
      ],
      process: [
        ['coremltools', 'layer_norm의 beta 모양 검사가 잘못돼 있었습니다. 파일 두 개, 12줄을 고쳤습니다.'],
        ['odysseus', '세션을 정리할 때 기준 시각의 타임존이 어긋나 있었습니다. 36줄을 고쳤습니다.'],
        ['alhangeul-macos', '자동 코드 리뷰가 문서 형식을 되풀이해 지적하지 않도록 리뷰 지침을 나눴습니다.'],
        ['반응', 'coremltools 관리자가 "Thanks for fixing this."라고 답했습니다.']
      ],
      lesson: '고친 양은 작습니다. 남의 코드를 읽고 그 프로젝트의 방식에 맞춰 보내는 연습이었습니다.',
      images: [],
      links: []
    },
    {
      id: 'sobi',
      name: 'SOBI COURT',
      title: '후회한 소비의 재판',
      summary: '후회되는 결제 한 건을 AI 판사가 심문하고 판결하는 서비스',
      kind: '5인 팀 해커톤 → 개인 출시',
      period: '2026.08 · 10',
      role: '기획 · 서버 환경 · 재판 버전 개발',
      fact: 'LLM 해커톤 장려상 · 토스 미니앱으로 새롭게 출시',
      cover: 'img/screen/sobi.jpg',
      phone: 'img/screen/sobi.jpg',
      intro: '후회한 결제 한 건을 법정에 세웁니다. AI 판사가 묻고, 유죄인지 무죄인지 판결합니다.',
      process: [
        ['전환', '첫날은 가계부였습니다. 둘째 날, 한 번 써도 기억에 남는 쪽으로 바꾸자고 했습니다.'],
        ['합의', '팀원의 스무고개 방식에 "재판"이라는 틀을 얹었습니다.'],
        ['규칙', '유·무죄는 서버 규칙이 정합니다. AI는 질문과 판결문만 씁니다.'],
        ['배포', '그날 밤 배포했고, 새벽에 한 번 더 고쳐 냈습니다.']
      ],
      lesson: '방향은 맞았지만 바꾼 시점이 늦었습니다. 바꿀지 말지는 첫날에 정합니다.',
      images: [
        ['img/draw/cj_day1.jpg', '해커톤 첫날의 판결문 화면', 'tall'],
        ['img/screen/sobi.jpg', '토스 미니앱의 판결 화면', 'tall']
      ],
      links: [['GitHub', 'https://github.com/1jsjs/sobi-tribunal']]
    },
    {
      id: 'speakup',
      name: 'SPEAKUP',
      title: '연습하는 동안',
      summary: '발표를 연습하는 동안 그 자리에서 알려 주는 코치',
      kind: '3인 팀 · 웹 서비스',
      period: '2026.05 – 06',
      role: '음성 분석 · 실시간 코칭 엔진',
      fact: 'JBNU AI·SW 경진대회 동상',
      cover: 'img/draw/su_web.jpg',
      screen: 'img/draw/su_web.jpg', screenBg: '#f2efe8',
      intro: '발표를 연습하는 동안 옆에서 듣습니다. 말이 빨라지면 그 자리에서 알려 줍니다.',
      process: [
        ['문제', '녹화를 다시 봐도 어디서 빨라졌는지 짚기 어려웠습니다.'],
        ['규칙', '말 속도·침묵·"어…"·시선이 기준을 넘을 때만, 한 번에 문구 하나만 띄웁니다.'],
        ['맡은 일', '음성 인식 연동, 실시간 코칭 엔진, 리포트, 영상 내보내기.']
      ],
      lesson: '무엇을 알려 줄지보다 언제, 얼마나 알려 줄지가 더 어려웠습니다.',
      images: [
        ['img/draw/su_web.jpg', '연습 설정 화면', 'wide'],
        ['img/draw/su_trigger.jpg', '코칭 조건표', 'wide']
      ],
      links: [['GitHub', 'https://github.com/eecczz/speech-coach']]
    },
    {
      id: 'sourcenote',
      name: 'SOURCENOTE',
      title: '근거 있는 요약',
      summary: '요약 문장마다 근거를 붙이는 강의 노트 데스크톱 앱',
      kind: '데스크톱 앱 · 개인',
      period: '2026.09 – 11',
      role: '전부 · 맥용 서명과 공증까지',
      fact: 'Meta Global AI Developer Hackathon 제출',
      cover: 'img/draw/sn_check.jpg',
      screen: 'img/draw/sn_check.jpg', screenPad: 0,
      intro: '강의를 요약하고, 문장마다 근거를 붙입니다. 근거가 없으면 없다고 말합니다.',
      process: [
        ['실패', '노트북 안에서만 요약하는 앱을 만들다 멈췄습니다. 16GB로는 긴 강의가 안 됐습니다.'],
        ['다시 묻기', '필요한 것은 "기기 안에서 다"가 아니라 "믿을 수 있는 요약"이었습니다.'],
        ['근거', '요약은 외부 모델에 맡기고 문장마다 근거를 붙였습니다. 시간을 누르면 그 대목이 재생됩니다.'],
        ['속도', '76분 강의 받아쓰기를 10분에서 3분 51초로 줄였습니다.']
      ],
      lesson: '안 되는 방법을 버티기보다, 문제가 맞는지 다시 묻는 편이 빨랐습니다.',
      images: [
        ['img/draw/sn_check.jpg', '근거 없는 문장이 표시된 화면', 'wide'],
        ['img/draw/sn_release.jpg', '공개 배포 페이지', 'wide']
      ],
      links: [
        ['GitHub', 'https://github.com/1jsjs/sourcenote'],
        ['데모 영상', 'https://youtu.be/_HBXvpVbhfg']
      ]
    },
    {
      id: 'contests',
      name: '22 CONTESTS',
      title: '수상 없이 남은 기록',
      summary: '두 달 동안 대회 22개에 나가고 전부 복기한 기록',
      kind: '개인 · 일부 팀',
      period: '2026.10 – 11',
      role: '참가 · 기록 · 복기',
      cover: null,
      numbers: [['22', '참가'], ['16', '제출'], ['0', '수상']],
      intro: '두 달 동안 나간 대회를 전부 적었습니다. 안 된 이유까지 같이 적었습니다.',
      process: [
        ['겹침', '같은 두 주에 열 개쯤 잡았습니다. 둘은 내지도 못했습니다.'],
        ['장면', '계산은 맞았는데 심사자가 볼 장면이 약했습니다.'],
        ['한 단계', '가장 앞은 2,916명 중 상위 10%. 그 위 한 단계를 못 넘었습니다.'],
        ['바꾼 것', '같은 주 마감은 두 개까지. 첫날에 "보는 사람이 무엇을 보는가"를 한 줄로 정합니다. 칭찬만 들으면 약점을 묻습니다.']
      ],
      lesson: '많이 하는 것과 잘 전하는 것은 다른 일이었습니다.',
      images: [],
      links: []
    }
  ],

  // 스킬 칸. list는 늘 보이는 줄, text는 칸이 넓어졌을 때 나오는 글, case는 이어지는 작업입니다.
  skills: [
    {
      no: '00-1', name: 'PLAN',
      list: ['Research', 'Planning', '회의 정리'],
      text: '만들기 전에 비슷한 서비스부터 조사하고 기획서로 정리합니다. 팀에서는 회의록과 할 일 정리를 맡았습니다.',
      case: 'vispresso', caseName: 'Vispresso'
    },
    {
      no: '00-2', name: 'DESIGN',
      list: ['Figma', 'UI/UX Design', 'Poster'],
      text: '화면 시안부터 포스터까지 직접 만듭니다. ReelTime은 앱 화면과 숫자 포스터를 모두 그렸습니다.',
      case: 'reeltime', caseName: 'ReelTime'
    },
    {
      no: '00-3', name: 'APP',
      list: ['Swift', 'iOS · macOS', 'App Store'],
      text: 'iOS 앱 ReelTime은 App Store에, 맥 앱 Thumbstap은 Homebrew로 냈습니다. ReelTime의 화면 잠금은 FamilyControls로, 기록 저장은 SwiftData로 만들었습니다.',
      case: 'thumbstap', caseName: 'Thumbstap'
    },
    {
      no: '00-4', name: 'WEB',
      list: ['TypeScript', 'React', '토스 미니앱'],
      text: '웹 서비스와 토스 미니앱을 만들어 내놓았습니다. 해커톤에서는 며칠 안에 실제로 눌러 볼 수 있는 화면까지 만듭니다.',
      case: 'apps', caseName: '아이디어를 앱으로'
    },
    {
      no: '00-5', name: 'AI AGENT',
      list: ['Python', 'LLM', '규칙 엔진'],
      text: '판단은 규칙에 맡기고 AI는 글만 쓰게 나눕니다. 요약은 문장마다 근거를 붙이고, 근거가 없으면 없다고 표시합니다.',
      case: 'sobi', caseName: '소비 재판소'
    }
  ],



  // 활동 분류. case 값이 있으면 눌렀을 때 상세 페이지로 갑니다.
  activity: [
    {
      no: '00-1', name: 'APP', ko: '만들어서 내놓은 것',
      text: '기획부터 출시까지 혼자 끝낸 것들입니다.',
      items: [
        ['ReelTime', 'iOS · App Store 출시', '2026.11', 'reeltime'],
        ['소비 재판소', '토스 미니앱으로 새롭게 출시', '2026.10', 'sobi'],
        ['미니카 그랑프리', '3D 경주 게임 · 원스토어·토스 미니앱 출시', '2026.10', null],
        ['Sourcenote', '맥·윈도우 데스크톱 앱 공개', '2026.11', 'sourcenote'],
        ['Thumbstap', '맥 앱 실행기 · 공개 저장소', '2026.07', 'thumbstap']
      ]
    },
    {
      no: '00-2', name: 'HACKATHON', ko: '짧은 시간에 만든 것',
      text: '며칠 안에 팀이나 혼자서 만든 것들입니다.',
      items: [
        ['SpeakUp', 'JBNU AI·SW 경진대회 동상', '2026.06', 'speakup'],
        ['소비 재판소', '호남권 SW중심대학 LLM 해커톤 장려상', '2026.08', 'sobi'],
        ['Sourcenote', 'Meta Global AI Developer Hackathon 제출', '2026.11', 'sourcenote'],
        ['MyUI', 'Pre-SKALA 해커톤 · 참가자 선정', '2026.11', null]
      ]
    },
    {
      no: '00-3', name: 'COMPETITION', ko: '점수로 겨룬 것',
      text: '데이터와 AI 대회입니다. 결과는 있는 그대로 적었습니다.',
      items: [
        ['SCPC AI 챌린지', '1차 예선 51위 / 1,842명 · 본선 미진출', '2026.07', null],
        ['AX 인재전쟁 1기', '예선 상위 약 10% · 본선 미진출', '2026.07', null],
        ['Traffic Flow Bench', '비공개 순위 99위', '2026.11', null],
        ['AX 인재전쟁 온라인', '삼일PwC 출제 · 상위 10% / 2,916명 · 면접 미선발', '2026.11', 'img/cert_axwar_online.jpg'],
        ['두 달의 대회 22개', '복기 기록', '2026.12', 'contests']
      ]
    },
    {
      no: '00-4', name: 'STUDY', ko: '배운 것',
      text: '과정과 자격입니다.',
      items: [
        ['Pre-SKALA', '온라인 부트캠프 · 최종 과제 제출', '2026.11', null],
        ['정보처리기사', '필기 합격', '2026', null],
        ['전북대학교', 'IT정보공학과 (컴퓨터인공지능학부)', '', null]
      ]
    }
  ],

  record: [
    ['JBNU AI·SW 경진대회', 'SW부문 동상 · SpeakUp', '2026'],
    ['SW캡스톤디자인 경진대회', '우수상 · Vispresso', '2026'],
    ['호남권 SW중심대학 LLM 해커톤', '장려상 · 소비 재판소', '2026'],
    ['App Store', 'ReelTime 출시 · 138개 국가·지역', '2026'],
    ['Meta Global AI Developer Hackathon', '선발 · 제출', '2026'],
    ['SCPC AI 챌린지', '2차 예선 진출', '2026'],
    ['Pre-SKALA 해커톤', '참가자 선정', '2026']
  ],

  stack: ['Swift', 'TypeScript', 'React', 'Python', 'AI', 'Figma', 'UI/UX Design', 'Planning', 'Research']
};

// 작업 구간에 나오는 다섯 개와 그 순서입니다. 여기에 없는 작업은 상세 페이지만 남고,
// 묶음(아이디어를 앱으로)이나 활동 목록에서 들어갑니다.
(() => {
  const P = window.PF, order = ['reeltime', 'vispresso', 'thumbstap', 'apps', 'opensource'];
  P.more = P.cases.filter((c) => !order.includes(c.id));
  P.cases = order.map((id) => P.cases.find((c) => c.id === id));
})();
