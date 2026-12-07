// 영어판 내용입니다. data.js와 같은 모양으로, 글만 영어로 적습니다.
// cases는 작업 id별로 바뀌는 칸만 적고(그림 주소·링크 주소는 data.js 것을 그대로 씀),
// skills·activity·record는 통째로 바꿉니다. 한국어 글을 고치면 여기도 같이 고쳐야 합니다.
window.PF_EN = {
  cases: {
    reeltime: {
      title: 'One film long',
      summary: 'An iOS focus app that locks your phone for the runtime of one film',
      kind: 'iOS app · Solo',
      role: 'Planning · Design · Development · Release',
      fact: 'Released on the App Store',
      cover: 'img/screen/en/reeltime.jpg', screen: 'img/screen/en/reeltime.jpg',
      intro: 'It locks your phone for the length of one film. Make it to the end and that time is kept as a poster.',
      process: [
        ['Concept', 'The first screens looked like every AI-made app. I started over with a quiet app in ink black and cream.'],
        ['Poster', 'I dropped three approaches and settled on printing the focused minutes as one large number.'],
        ['Testing', 'Across 10,000 film searches, the first result was correct 91.1% of the time. Force quit, reboot and app deletion were tested on a real device.']
      ],
      lesson: 'The design would have gone faster if I had had someone to ask.',
      captions: ['Home screen', 'Screening in progress', 'Number poster drafts']
    },
    vispresso: {
      title: 'Long video, made short',
      summary: 'An editing system that finds short-form candidates in long broadcast footage, then lets a person review and export them',
      kind: 'Team of 4 · With Jeonju MBC',
      role: 'Planning · Review screen development · Meeting notes',
      fact: 'Excellence Award, SW Capstone Design Competition',
      cover: 'img/screen/en/vispresso.jpg', screen: 'img/screen/en/vispresso.jpg',
      intro: 'Feed in a long broadcast video and AI picks short-form candidates. A person fixes the cut points and captions, then exports.',
      process: [
        ['Problem', 'The broadcaster needed to turn long videos into shorts quickly, but finding and reviewing segments was repetitive manual work.'],
        ['Structure', 'AI only produces candidates and drafts. The final call belongs to a person.'],
        ['My part', 'I took part in planning and built the screens that take in a long video, set up the job and review the result. I wrote the minutes and action items for every meeting, including those with Jeonju MBC, and made the final poster.'],
        ['Result', 'We passed the preliminary round, presented in the final and received the Excellence Award.']
      ],
      lesson: 'I did more organizing and coordinating than coding. I learned that who owns what has to be settled at the start.',
      captions: ['Job steps and recommended segments', 'Excellence Award, SW Capstone Design Competition, spring 2026'],
      links: ['Team repository']
    },
    thumbstap: {
      title: 'Two taps of the thumb',
      summary: 'A Mac launcher that shows an app grid when you double-tap the trackpad with your thumb',
      kind: 'macOS app · Solo · Open source',
      role: 'Everything',
      fact: 'MIT licensed · Distributed via Homebrew',
      cover: 'img/screen/en/thumbstap.jpg', screen: 'img/screen/en/thumbstap.jpg',
      intro: 'I made it because Launchpad disappeared from the Mac. Double-tap the trackpad with your thumb and an app grid appears.',
      process: [
        ['Gesture', 'Three-finger and four-finger gestures are already taken by macOS. I picked the thumb tap, which nothing uses.'],
        ['Telling them apart', 'The thumb is identified by how elongated the contact shape is. In my measurements, fingertips came out at 1.09 to 1.57 and thumbs at 1.64 to 1.95, with no overlap.'],
        ['False triggers', 'Recognition pauses during a real click and for 0.15 seconds after it. That stopped the grid from appearing while dragging an icon.'],
        ['Distribution', 'It installs through Homebrew. The detection logic is separated so it can be tested without a device.']
      ],
      lesson: 'The tool is built on a private framework, so a macOS update can break it. The README states that risk plainly.'
    },
    apps: {
      title: 'From idea to app',
      summary: 'Ideas turned into apps you can tap, built within days and then released',
      kind: 'Solo · Some in teams',
      role: 'Planning · Design · Development · Release',
      fact: 'Toss mini app released · Hackathon awards',
      cover: 'img/screen/en/apps.jpg', screen: 'img/screen/en/apps.jpg', phone: 'img/screen/en/sobi.jpg',
      intro: 'When I get an idea, I turn it into something you can tap within a few days. These are the apps that came out of that.',
      items: [
        ['Sobi Court', 'Encouragement Award at an LLM hackathon · Relaunched as a Toss mini app', '2026.08 · 10', 'sobi'],
        ['Minicar Grand Prix', '3D racing game · Released on ONE store and as a Toss mini app', '2026.10', null],
        ['SpeakUp', 'Presentation coach · Bronze Prize, JBNU AI·SW Competition', '2026.06', 'speakup'],
        ['Sourcenote', 'Lecture notes with evidence attached · Submitted to the Meta hackathon', '2026.11', 'sourcenote'],
        ['MyUI', 'Shopping app for older adults · Pre-SKALA Hackathon', '2026.11', null]
      ],
      process: [
        ['Start', 'Many of them began from a hackathon or competition theme.'],
        ['Build', 'I build until it can be tapped and tried, within a few days.'],
        ['Release', 'If it is still worth using afterward, I polish it alone and put it on a store. That is how Sobi Court reached Toss.']
      ],
      lesson: 'Building fast was the easy part. Releasing what I built and then improving and maintaining it was harder.',
      captions: ['Sobi Court', 'SpeakUp', 'Sourcenote'],
      images: [['img/screen/en/sobi.jpg', 'Sobi Court', 'tall'], null, null]
    },
    opensource: {
      title: 'Fixing other people\'s code',
      summary: 'Finding problems in other people\'s projects, fixing them and sending the fix upstream',
      kind: 'Open source contribution · Solo',
      role: 'Finding the cause · Fix · PR',
      fact: '3 PRs merged',
      cover: 'img/screen/en/opensource.jpg', screen: 'img/screen/en/opensource.jpg',
      intro: 'I found problems while reading popular repositories or using them myself, fixed them and sent the fixes. Three were accepted.',
      items: [
        ['apple/coremltools', 'Fixed layer_norm beta shape validation', '2026.06', 'https://github.com/apple/coremltools/pull/2736'],
        ['odysseus', 'Fixed a timezone bug in the session cleanup cutoff', '2026.06', 'https://github.com/odysseus-dev/odysseus/pull/2488'],
        ['alhangeul-macos', 'Reorganized the code review guideline docs', '2026.06', 'https://github.com/postmelee/alhangeul-macos/pull/328']
      ],
      process: [
        ['coremltools', 'The shape check for layer_norm\'s beta was wrong. I changed 12 lines in two files.'],
        ['odysseus', 'The cutoff time used for cleaning up sessions was off because of a timezone mismatch. I changed 36 lines.'],
        ['alhangeul-macos', 'I split the review guidelines so automated code review would stop flagging document formatting over and over.'],
        ['Response', 'A coremltools maintainer replied, "Thanks for fixing this."']
      ],
      lesson: 'The changes are small. It was practice in reading someone else\'s code and sending a fix the way that project does things.'
    },
    sobi: {
      title: 'A trial for a purchase you regret',
      summary: 'A service where an AI judge cross-examines one purchase you regret and delivers a verdict',
      kind: 'Team of 5 at a hackathon → Solo release',
      role: 'Planning · Server setup · Court version development',
      fact: 'Encouragement Award at an LLM hackathon · Relaunched as a Toss mini app',
      cover: 'img/screen/en/sobi.jpg', phone: 'img/screen/en/sobi.jpg',
      intro: 'One purchase you regret goes on trial. An AI judge asks questions and rules guilty or not guilty.',
      process: [
        ['Pivot', 'On day one it was a budgeting app. On day two I suggested switching to something people would remember after one use.'],
        ['Agreement', 'We put the frame of a "trial" on top of a teammate\'s twenty-questions approach.'],
        ['Rules', 'Guilty or not guilty is decided by server rules. AI only writes the questions and the verdict text.'],
        ['Deploy', 'We deployed that night and shipped one more fix before dawn.']
      ],
      lesson: 'The direction was right, but the switch came late. Whether to change course should be decided on day one.',
      captions: ['Verdict screen on hackathon day one', 'Verdict screen in the Toss mini app'],
      images: [null, ['img/screen/en/sobi.jpg', 'Verdict screen in the Toss mini app', 'tall']]
    },
    speakup: {
      title: 'While you practice',
      summary: 'A coach that gives feedback on the spot while you rehearse a presentation',
      kind: 'Team of 3 · Web service',
      role: 'Speech analysis · Real-time coaching engine',
      fact: 'Bronze Prize, JBNU AI·SW Competition',
      intro: 'It listens beside you while you rehearse. When you start speaking too fast, it tells you right then.',
      process: [
        ['Problem', 'Even after rewatching a recording, it was hard to point to where I had sped up.'],
        ['Rules', 'It shows one message at a time, and only when speaking rate, silence, filler words or gaze cross a threshold.'],
        ['My part', 'Speech recognition integration, the real-time coaching engine, the report and video export.']
      ],
      lesson: 'When and how much to tell the speaker was harder than what to tell them.',
      captions: ['Practice setup screen', 'Coaching trigger table']
    },
    sourcenote: {
      title: 'Summaries with evidence',
      summary: 'A desktop app for lecture notes that attaches evidence to every summary sentence',
      kind: 'Desktop app · Solo',
      role: 'Everything, including signing and notarizing for Mac',
      fact: 'Submitted to the Meta Global AI Developer Hackathon',
      intro: 'It summarizes a lecture and attaches evidence to each sentence. If there is no evidence, it says so.',
      process: [
        ['Failure', 'I was building an app that summarized entirely on the laptop, and stopped. 16GB of memory could not handle long lectures.'],
        ['Reframing', 'What I needed was not "everything on device" but "a summary I can trust".'],
        ['Evidence', 'I handed summarization to an external model and attached evidence to each sentence. Tap a timestamp and that part plays.'],
        ['Speed', 'Transcribing a 76-minute lecture went from 10 minutes to 3 minutes 51 seconds.']
      ],
      lesson: 'Questioning whether I had the right problem was faster than holding on to a method that did not work.',
      captions: ['Sentences without evidence are marked', 'Public release page'],
      links: ['GitHub', 'Demo video']
    },
    contests: {
      title: 'A record without awards',
      summary: 'A record of entering 22 contests in two months and reviewing every one',
      kind: 'Solo · Some in teams',
      role: 'Entry · Notes · Retrospective',
      numbers: [['22', 'Entered'], ['16', 'Submitted'], ['0', 'Awards']],
      intro: 'I wrote down every contest I entered over two months, along with why each one did not work out.',
      process: [
        ['Overlap', 'I signed up for about ten in the same two weeks. Two of them I could not even submit.'],
        ['What judges see', 'The numbers held up, but what a judge would actually see was weak.'],
        ['One step short', 'My best result was the top 10% of 2,916 entrants. I could not get past the next cut.'],
        ['What changed', 'At most two deadlines in the same week. On day one I write one line on what the viewer will see. If I hear only praise, I ask for the weak points.']
      ],
      lesson: 'Doing a lot and getting it across turned out to be different jobs.'
    }
  },

  skills: [
    {
      no: '00-1', name: 'PLAN',
      list: ['Research', 'Planning', 'Meeting notes'],
      text: 'Before building, I look at what already exists and write up a plan. On teams I took the minutes and kept the action items.',
      case: 'vispresso', caseName: 'Vispresso'
    },
    {
      no: '00-2', name: 'DESIGN',
      list: ['Figma', 'UI/UX Design', 'Poster'],
      text: 'I draw everything myself, from screen drafts to posters. For ReelTime I made both the app screens and the number posters.',
      case: 'reeltime', caseName: 'ReelTime'
    },
    {
      no: '00-3', name: 'APP',
      list: ['Swift', 'iOS · macOS', 'App Store'],
      text: 'I released ReelTime, an iOS app, on the App Store and Thumbstap, a Mac app, through Homebrew. In ReelTime, screen locking uses FamilyControls and records are stored with SwiftData.',
      case: 'thumbstap', caseName: 'Thumbstap'
    },
    {
      no: '00-4', name: 'WEB',
      list: ['TypeScript', 'React', 'Toss mini app'],
      text: 'I built and released services that run in the browser and Toss mini apps. At hackathons I get to a usable screen within a few days.',
      case: 'apps', caseName: 'Idea to App'
    },
    {
      no: '00-5', name: 'AI AGENT',
      list: ['Python', 'LLM', 'Rule engine'],
      text: 'Rules make the decision and AI only writes the text. Summaries carry evidence for each sentence, and a sentence without evidence is marked as such.',
      case: 'sobi', caseName: 'Sobi Court'
    }
  ],

  activity: [
    {
      no: '00-1', name: 'APP', ko: 'Built and released',
      text: 'Things I finished alone, from planning to release.',
      items: [
        ['ReelTime', 'iOS · Released on the App Store', '2026.11', 'reeltime'],
        ['Sobi Court', 'Relaunched as a Toss mini app', '2026.10', 'sobi'],
        ['Minicar Grand Prix', '3D racing game · ONE store and Toss mini app', '2026.10', null],
        ['Sourcenote', 'Desktop app for Mac and Windows · Public', '2026.11', 'sourcenote'],
        ['Thumbstap', 'Mac app launcher · Public repository', '2026.07', 'thumbstap']
      ]
    },
    {
      no: '00-2', name: 'HACKATHON', ko: 'Built in a short time',
      text: 'Things built in a few days, with a team or alone.',
      items: [
        ['SpeakUp', 'Bronze Prize, JBNU AI·SW Competition', '2026.06', 'speakup'],
        ['Sobi Court', 'Encouragement Award, Honam SW Universities LLM Hackathon', '2026.08', 'sobi'],
        ['Sourcenote', 'Submitted to the Meta Global AI Developer Hackathon', '2026.11', 'sourcenote'],
        ['MyUI', 'Pre-SKALA Hackathon · Selected participant', '2026.11', null]
      ]
    },
    {
      no: '00-3', name: 'COMPETITION', ko: 'Scored against others',
      text: 'Data and AI competitions. Results are written as they are.',
      items: [
        ['SCPC AI Challenge', 'Round 1: 51st of 1,842 · Did not reach the final', '2026.07', null],
        ['AX Talent War, 1st edition', 'About top 10% in the preliminary · Did not reach the final', '2026.07', null],
        ['Traffic Flow Bench', '99th on the private leaderboard', '2026.11', null],
        ['AX Talent War Online', 'Problems set by Samil PwC · Top 10% of 2,916 · Not selected for interview', '2026.11', 'img/cert_axwar_online.jpg'],
        ['22 contests in two months', 'Retrospective', '2026.12', 'contests']
      ]
    },
    {
      no: '00-4', name: 'STUDY', ko: 'What I studied',
      text: 'Programs and certificates.',
      items: [
        ['Pre-SKALA', 'Online bootcamp · Final project submitted', '2026.11', null],
        ['Engineer Information Processing', 'Passed the written exam', '2026', null],
        ['Jeonbuk National University', 'Department of Information Technology (Computer Science & Artificial Intelligence)', '', null]
      ]
    }
  ],

  record: [
    ['JBNU AI·SW Competition', 'Bronze Prize, SW track · SpeakUp', '2026'],
    ['SW Capstone Design Competition', 'Excellence Award · Vispresso', '2026'],
    ['Honam SW Universities LLM Hackathon', 'Encouragement Award · Sobi Court', '2026'],
    ['App Store', 'ReelTime released · 138 countries and regions', '2026'],
    ['Meta Global AI Developer Hackathon', 'Selected · Submitted', '2026'],
    ['SCPC AI Challenge', 'Advanced to round 2', '2026'],
    ['Pre-SKALA Hackathon', 'Selected participant', '2026']
  ]
};
