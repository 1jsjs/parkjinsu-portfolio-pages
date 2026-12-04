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
      role: '기획 · 디자인 · 개발 · 심사 대응',
      fact: 'App Store 출시',
      cover: 'img/rt_poster.jpg',
      screen: 'img/rt_poster.jpg', phone: 'img/rt_home.jpg',
      intro: '영화 한 편만큼 휴대폰을 잠급니다. 끝까지 버티면 그 시간이 포스터 한 장으로 남습니다.',
      process: [
        ['컨셉', '첫 화면은 흔한 AI풍이었습니다. 먹색과 크림색의 조용한 앱으로 다시 잡았습니다.'],
        ['포스터', '세 가지 방식을 버리고, 집중한 분을 큰 숫자로 찍기로 했습니다.'],
        ['심사', '세 번 반려됐습니다. 둘은 증거로 소명했고 하나는 고쳐서 냈습니다.'],
        ['검증', '영화 검색 1만 건에서 첫 결과 정답 91.1%. 강제 종료·재부팅·앱 삭제는 실기기로 시험했습니다.']
      ],
      lesson: '반려는 증명할 것과 고칠 것으로 나누면 빨리 풀렸습니다. 디자인은 물어볼 사람이 있었다면 더 빨랐을 겁니다.',
      images: [
        ['img/rt_home.jpg', '홈 화면', 'tall'],
        ['img/rt_screening.jpg', '상영 중 화면', 'tall'],
        ['img/rt_poster.jpg', '숫자 포스터 시안', 'wide']
      ],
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
      cover: 'img/cj_court.jpg',
      phone: 'img/cj_court.jpg',
      intro: '후회한 결제 한 건을 법정에 세웁니다. AI 판사가 묻고, 유죄인지 무죄인지 판결합니다.',
      process: [
        ['전환', '첫날은 가계부였습니다. 둘째 날, 한 번 써도 기억에 남는 쪽으로 바꾸자고 했습니다.'],
        ['합의', '팀원의 스무고개 방식에 "재판"이라는 틀을 얹었습니다.'],
        ['규칙', '유·무죄는 서버 규칙이 정합니다. AI는 질문과 판결문만 씁니다.'],
        ['배포', '그날 밤 배포했고, 새벽에 한 번 더 고쳐 냈습니다.']
      ],
      lesson: '방향은 맞았지만 바꾼 시점이 늦었습니다. 바꿀지 말지는 첫날에 정합니다.',
      images: [
        ['img/cj_day1.png', '첫날의 가계부 화면', 'tall'],
        ['img/cj_interrogate.jpg', '재판 심문 화면', 'tall'],
        ['img/cj_court.jpg', '법정 화면', 'tall']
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
      cover: 'img/su_web.png',
      screen: 'img/su_web.png', screenBg: '#ffffff',
      intro: '발표를 연습하는 동안 옆에서 듣습니다. 말이 빨라지면 그 자리에서 알려 줍니다.',
      process: [
        ['문제', '녹화를 다시 봐도 어디서 빨라졌는지 짚기 어려웠습니다.'],
        ['규칙', '말 속도·침묵·"어…"·시선이 기준을 넘을 때만, 한 번에 문구 하나만 띄웁니다.'],
        ['맡은 일', '음성 인식 연동, 실시간 코칭 엔진, 리포트, 영상 내보내기.']
      ],
      lesson: '무엇을 알려 줄지보다 언제, 얼마나 알려 줄지가 더 어려웠습니다.',
      images: [
        ['img/su_web.png', '연습 설정 화면', 'wide'],
        ['img/su_trigger.png', '코칭 조건표', 'wide']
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
      cover: 'img/sn_check.jpg',
      screen: 'img/sn_check.jpg', screenPad: 0,
      intro: '강의를 요약하고, 문장마다 근거를 붙입니다. 근거가 없으면 없다고 말합니다.',
      process: [
        ['실패', '노트북 안에서만 요약하는 앱을 만들다 멈췄습니다. 16GB로는 긴 강의가 안 됐습니다.'],
        ['다시 묻기', '필요한 것은 "기기 안에서 다"가 아니라 "믿을 수 있는 요약"이었습니다.'],
        ['근거', '요약은 외부 모델에 맡기고 문장마다 근거를 붙였습니다. 시간을 누르면 그 대목이 재생됩니다.'],
        ['속도', '76분 강의 받아쓰기를 10분에서 3분 51초로 줄였습니다.']
      ],
      lesson: '안 되는 방법을 버티기보다, 문제가 맞는지 다시 묻는 편이 빨랐습니다.',
      images: [
        ['img/sn_check.jpg', '근거 없는 문장이 표시된 화면', 'wide'],
        ['img/sn_release.jpg', '공개 배포 페이지', 'wide']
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
      no: '00-1', name: 'iOS',
      list: ['Swift', 'SwiftUI', 'FamilyControls', 'CloudKit'],
      text: '기획, 디자인, 개발, 심사 대응까지 혼자 해서 App Store에 냈습니다. 화면 잠금은 FamilyControls로, 기록 동기화는 CloudKit으로 만들었습니다.',
      case: 'reeltime', caseName: 'ReelTime'
    },
    {
      no: '00-2', name: 'WEB',
      list: ['TypeScript', 'React', 'Next.js', 'Expo'],
      text: '브라우저에서 바로 쓰는 서비스와 토스 미니앱을 만들었습니다. 발표 코치에서는 음성 분석과 실시간 코칭 엔진을 맡았습니다.',
      case: 'speakup', caseName: 'SpeakUp'
    },
    {
      no: '00-3', name: 'DESKTOP',
      list: ['Electron', '맥 서명 · 공증', '윈도우 배포'],
      text: '맥과 윈도우에서 내려받아 바로 쓰는 앱으로 냈습니다. 맥용은 서명과 공증까지 직접 했습니다.',
      case: 'sourcenote', caseName: 'Sourcenote'
    },
    {
      no: '00-4', name: 'AI',
      list: ['LLM', 'Python', '규칙 엔진', '근거 붙이기'],
      text: '판단은 규칙이 하고, AI는 글만 쓰게 나눕니다. 요약에는 문장마다 근거를 붙이고, 근거가 없으면 없다고 표시합니다.',
      case: 'sobi', caseName: '소비 재판소'
    },
    {
      no: '00-5', name: 'SHIP',
      list: ['App Store 심사', '토스 미니앱 검토', '원스토어'],
      text: '만든 것은 스토어에 올려서 끝냅니다. 반려되면 사유를 증명할 것과 고칠 것으로 나눠 답합니다.',
      case: 'reeltime', caseName: 'ReelTime'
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
        ['Sourcenote', '맥·윈도우 데스크톱 앱 공개', '2026.11', 'sourcenote']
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
    ['JBNU AI·SW 경진대회', 'SW부문 동상', '2026'],
    ['호남권 SW중심대학 LLM 해커톤', '장려상 · 소비 재판소', '2026'],
    ['App Store', 'ReelTime 출시 · 138개 국가·지역', '2026'],
    ['Meta Global AI Developer Hackathon', '선발 · 제출', '2026'],
    ['SCPC AI 챌린지', '2차 예선 진출', '2026'],
    ['Pre-SKALA 해커톤', '참가자 선정', '2026']
  ],

  stack: ['Swift', 'SwiftUI', 'FamilyControls', 'TypeScript', 'React', 'Next.js', 'Electron', 'Expo', 'Python', 'Kotlin', 'LLM', 'CloudKit']
};
