/*
 * 포트폴리오의 모든 내용이 이 파일에 있습니다. 작성법은 ../GUIDE.md를 보세요.
 *
 *   todo('안내')  → 실제 문장('...')으로 바꾸면 됩니다.
 *   ''            → 그 항목을 화면에서 숨깁니다.
 *   []            → 그 묶음 전체를 숨깁니다.
 */
import { type Case, type Content, todo } from './types.ts'

const emptyCase = (): Case => ({
  title: todo('해결한 문제를 한 문장으로. 예: "목록 첫 화면이 늦게 떠서 이탈이 생기던 문제"'),
  problem: todo('누가, 어떤 상황에서, 얼마나 불편했나요? 문제의 크기를 숫자로 적으세요.'),
  cause: todo('원인을 어떻게 추적했나요? 의심한 것, 확인한 도구, 찾아낸 진짜 원인 순서로.'),
  decision: todo('검토한 대안 2~3개와 하나를 고른 이유. 포기한 것(트레이드오프)도 함께.'),
  action: todo('내가 직접 구현한 것. "우리"가 아니라 "저"를 주어로, 핵심 구현 2~3가지.'),
  result: todo('사용자와 팀에게 무엇이 달라졌나요? 바로 아래 수치와 이어지게.'),
  metrics: [
    {
      label: todo('지표 이름'),
      before: todo('이전'),
      after: todo('이후'),
      how: todo('측정 도구, 기간, 표본'),
    },
  ],
})

export const content: Content = {
  profile: {
    name: 'Una',
    role: '프론트엔드 엔지니어',
    intro: '생각을 현실로 만들고, 그 결과를 세상에 보여주는 것을 좋아합니다.',
    summary: [
      todo('1줄: 연차와 도메인. 예: "N년차, OO 서비스의 웹 프론트엔드를 만들어 왔습니다."'),
      todo('2줄: 가장 큰 성과 하나를 숫자와 함께.'),
      'iOS 앱 Inuna를 App Store에 출시했고, 개발 도구 Checkly, Doxen, Native Tab Merge를 공개했습니다.',
    ],
    facts: [
      { label: '경력', value: todo('총 N년 N개월') },
      { label: '현재', value: todo('회사명, 직함') },
      { label: '관심사', value: '인터랙션, 사용자 경험' },
      { label: '지원 분야', value: todo('지원하는 직무와 도메인') },
    ],
  },

  // 맨 위 프로젝트가 가장 먼저 읽힙니다. 지원하는 회사에 맞춰 순서를 바꾸세요. 3~4개를 권합니다.
  projects: [
    {
      id: 'work',
      name: todo('회사 대표 프로젝트'),
      kind: '회사',
      tagline: todo('누구를 위한 무엇인지 한 문장'),
      period: todo('YYYY.MM – YYYY.MM'),
      team: todo('예: 프론트엔드 2, 백엔드 3, 디자이너 1'),
      role: todo('맡은 범위와 기여도. 예: "결제 화면 전체 설계와 구현"'),
      stack: [todo('실제로 쓴 기술만')],
      links: [],
      images: [],
      imageShape: 'wide',
      features: [],
      cases: [emptyCase(), emptyCase()],
      retrospective: todo('다시 한다면 무엇을 다르게 할까요? 한두 문장.'),
    },
    {
      id: 'inuna',
      name: 'Inuna',
      kind: '개인',
      tagline: '내 목소리로 영상과 텍스트를 더빙하고, 일상과 작품을 함께 나누는 소셜 앱',
      period: todo('YYYY.MM – 운영 중'),
      team: todo('1인 개발인지, 함께한 사람이 있는지'),
      role: todo('기획, 디자인, 개발, 출시 중 직접 한 것'),
      stack: [todo('앱, 서버, AI 음성에 쓴 기술')],
      links: [{ label: 'App Store', url: 'https://apps.apple.com/kr/app/inuna/id6828375224' }],
      images: [
        { src: 'projects/inuna-1.jpg', alt: 'Inuna 시작 화면' },
        { src: 'projects/inuna-2.jpg', alt: 'Inuna 앱 화면 두 번째' },
        { src: 'projects/inuna-3.jpg', alt: 'Inuna 앱 화면 세 번째' },
      ],
      imageShape: 'phone',
      features: [
        '직접 녹음하거나 내 목소리로 만든 AI 음성으로 영상과 텍스트를 더빙합니다.',
        '다른 사람과 역할을 나눠 하나의 장면을 완성합니다.',
        '완성한 더빙과 사진, 영상을 피드와 스토리에 올리고 좋아요와 댓글로 소통합니다.',
      ],
      cases: [emptyCase()],
      retrospective: todo('출시하고 나서 사용자에게 배운 것'),
    },
    {
      id: 'checkly',
      name: 'Checkly',
      kind: '개인',
      tagline: '브라우저 시나리오와 API 테스트를 작성하고 실행하는 데스크톱 QA 도구',
      period: todo('YYYY.MM – YYYY.MM'),
      team: todo('참여 인원'),
      role: todo('맡은 범위와 기여도'),
      stack: ['TypeScript', 'React', 'Electron', 'Playwright', 'Supabase', 'Storybook'],
      links: [{ label: 'GitHub', url: 'https://github.com/ph-1dnjs/checkly' }],
      images: [{ src: 'projects/checkly-icon.png', alt: 'Checkly 앱 아이콘' }],
      imageShape: 'wide',
      features: [
        'Markdown 시나리오를 편집해 Chromium에서 실행하고, 영상과 HTML/JSON 리포트를 만듭니다.',
        'Swagger/OpenAPI 명세를 불러와 API 요청과 시나리오를 작성하고 실행합니다.',
        'Excel 테스트 케이스를 가져와 AI와 Chromium으로 실행합니다.',
      ],
      cases: [emptyCase()],
      retrospective: todo('다시 한다면 무엇을 다르게 할까요?'),
    },
    {
      id: 'native-tab-merge',
      name: 'Native Tab Merge',
      kind: '개인',
      tagline: '여러 VS Code 창을 macOS 네이티브 탭 하나로 합치는 확장 프로그램',
      period: todo('YYYY.MM – YYYY.MM'),
      team: todo('참여 인원'),
      role: todo('맡은 범위와 기여도'),
      stack: ['JavaScript', 'VS Code Extension API', 'macOS'],
      links: [{ label: 'GitHub', url: 'https://github.com/ph-1dnjs/native-tab-merge' }],
      images: [{ src: 'projects/native-tab-merge.png', alt: '프로젝트 다섯 개가 상단 탭으로 합쳐진 VS Code 화면' }],
      imageShape: 'wide',
      features: [
        '클릭이나 단축키 한 번으로 열린 창을 모두 합칩니다.',
        '탭에 프로젝트 폴더 이름을 표시해 이름이 같은 파일도 구분됩니다.',
        '프로젝트마다 열린 파일과 터미널 세션이 그대로 유지됩니다.',
      ],
      cases: [
        {
          ...emptyCase(),
          title: '프로젝트를 여러 개 열면 창이 흩어지는 문제',
          problem:
            '프론트엔드와 백엔드를 오가며 일하면 VS Code 창이 여러 개 열리고, 필요한 창을 찾는 일이 반복됩니다.',
        },
      ],
      retrospective: todo('다시 한다면 무엇을 다르게 할까요?'),
    },
    {
      id: 'doxen',
      name: 'Doxen',
      kind: '개인',
      tagline: '설정 파일 하나로 Markdown 폴더를 검색 가능한 팀 문서 사이트로 만드는 npm 패키지',
      period: todo('YYYY.MM – YYYY.MM'),
      team: todo('참여 인원'),
      role: todo('맡은 범위와 기여도'),
      stack: ['Node.js', 'esbuild', 'markdown-it', 'Cloudflare Pages', 'Playwright'],
      links: [
        { label: 'npm', url: 'https://www.npmjs.com/package/@unana_dev/doxen' },
        { label: 'GitHub', url: 'https://github.com/ph-1dnjs/doxen' },
      ],
      images: [],
      imageShape: 'wide',
      features: [
        '탭, 자동 목차, 한국어 전체 검색과 섹션 안 검색을 제공합니다.',
        'Mermaid 다이어그램과 Excel 파일을 문서 안에서 바로 봅니다.',
        'Cloudflare Pages와 Access로 팀 문서를 비공개로 배포합니다.',
      ],
      cases: [emptyCase()],
      retrospective: todo('다시 한다면 무엇을 다르게 할까요?'),
    },
  ],

  // 최근 회사부터 적습니다.
  jobs: [
    {
      company: todo('현재 회사'),
      title: todo('직함, 소속 팀'),
      period: todo('YYYY.MM – 재직 중'),
      about: todo('어떤 서비스를 하는 회사인지 한 문장. 사용자 규모가 있으면 함께.'),
      achievements: [
        todo('성과 1: 무엇을 해서 → 지표가 얼마에서 얼마로'),
        todo('성과 2: 팀에 남긴 것(디자인 시스템, 자동화, 문서)'),
        todo('성과 3: 협업이나 의사결정을 이끈 일'),
      ],
      scope: todo('입사 후 맡은 범위가 어떻게 넓어졌나요?'),
    },
    {
      company: todo('이전 회사'),
      title: todo('직함, 소속 팀'),
      period: todo('YYYY.MM – YYYY.MM'),
      about: todo('어떤 서비스를 하는 회사인지 한 문장'),
      achievements: [todo('성과 1'), todo('성과 2')],
      scope: '',
    },
  ],

  // 숙련도 막대 대신 어디에 썼는지 근거를 적습니다.
  skills: [
    {
      group: '주력',
      items: [
        { name: 'TypeScript', evidence: 'Checkly를 TypeScript로 작성했습니다.' },
        { name: 'React', evidence: 'Checkly의 화면과 이 포트폴리오를 만들었습니다.' },
        { name: todo('회사에서 주로 쓰는 기술'), evidence: todo('어떤 문제를 푸는 데 썼는지') },
      ],
    },
    {
      group: '제품과 도구',
      items: [
        { name: 'Electron', evidence: 'macOS, Windows, Linux용 데스크톱 앱 Checkly를 만들었습니다.' },
        { name: 'Playwright', evidence: 'Checkly의 시나리오 실행 엔진과 Doxen의 브라우저 테스트에 썼습니다.' },
        { name: 'Node.js', evidence: '문서 사이트를 만드는 CLI Doxen을 npm에 배포했습니다.' },
      ],
    },
    {
      group: '협업',
      items: [{ name: todo('협업 도구나 프로세스'), evidence: todo('팀에서 어떻게 썼고 무엇이 나아졌는지') }],
    },
  ],

  // 일하는 방식. 형용사보다 실제로 있었던 일을 적습니다.
  principles: [
    { title: todo('원칙 1. 예: "추측보다 측정을 먼저 합니다"'), body: todo('이 원칙이 드러난 실제 사례 두세 문장') },
    { title: todo('원칙 2. 협업에 대한 것'), body: todo('의견이 갈렸을 때 어떻게 풀었는지') },
    { title: todo('원칙 3. 성장에 대한 것'), body: todo('최근에 배워서 일에 적용한 것') },
  ],

  education: [{ title: todo('학교, 전공'), period: todo('YYYY.MM – YYYY.MM'), detail: '' }],

  contact: {
    message: '함께 만들고 싶은 것이 있다면 편하게 연락해 주세요.',
    email: todo('공개해도 되는 이메일 주소'),
    links: [{ label: 'GitHub', url: 'https://github.com/ph-1dnjs' }],
  },
}
