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
      'iOS, Android 앱 Inuna를 혼자 개발해 출시했고, 개발 도구 Checkly, Doxen, Native Tab Merge를 공개했습니다.',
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
      period: '2026.01 – 운영 중',
      team: '1인 개발 (초기 Supabase DB 설정은 백엔드 개발자가 도움)',
      role: '앱과 서버 개발, 더빙 음성 처리, 스토어 출시와 운영',
      stack: ['React Native', 'TypeScript', 'TanStack Query', 'NativeWind', 'Supabase', 'Cloudflare Workers', 'Firebase'],
      links: [
        { label: 'App Store', url: 'https://apps.apple.com/kr/app/inuna/id6828375224' },
        { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.inunagram' },
      ],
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
      cases: [
        {
          title: '앱을 쓰지 않아도 서버 호출이 쌓이던 문제',
          problem: '새 작업이 없어도 앱과 작업 서버가 계속 상태를 확인해, 무료 플랜으로 운영하는 서버의 사용량이 늘었습니다.',
          cause:
            '호출 기록을 보니 서버 함수 호출의 약 90%가 할 일이 없는 작업 서버의 확인 요청이었습니다. 앱도 화면마다 짧은 간격으로 목록을 다시 불러오고 있었습니다.',
          decision:
            '모든 확인을 똑같이 늦추지 않고, 진행 중인 작업이 있을 때만 자주 확인하게 했습니다. 대신 평소 목록은 조금 늦게 갱신될 수 있습니다.',
          action:
            '할 일이 있는지만 묻는 가벼운 요청을 먼저 보내고, 있을 때만 서버 함수를 부르게 했습니다. 이미지 주소는 유효 시간이 절반 이상 남으면 재사용하고, 프로필 사진은 더 작게 저장했습니다.',
          result: '할 일이 없을 때의 확인 간격이 길어지고, 같은 이미지를 다시 받는 일이 줄었습니다.',
          metrics: [
            { label: '쉬는 작업 서버의 함수 호출', before: '1분마다', after: '10분마다', how: '코드에 설정한 간격' },
            { label: '스토리 목록 갱신', before: '30초', after: '2분', how: '코드에 설정한 간격' },
            { label: '프로필 사진 크기', before: '1080px', after: '640px', how: '저장할 때의 설정값' },
          ],
        },
        {
          title: '더빙 음성이 대사 구간보다 길면 만들 수 없던 문제',
          problem: 'AI 음성이 대사 구간보다 1.15배 넘게 길면 오류가 나서, 사용자가 대사를 줄이거나 구간을 늘려야 했습니다.',
          cause: '감정 표현을 살리려고 말 사이의 쉼을 그대로 두어, 긴 무음도 음성 길이에 포함됐습니다.',
          decision: '구간에 맞으면 원래 쉼과 속도를 그대로 두고, 넘칠 때만 조정합니다. 지나치게 빨라지는 경우는 계속 거절합니다.',
          action: '긴 무음을 먼저 줄이고, 그래도 길면 음높이는 유지한 채 속도만 맞추게 했습니다.',
          result: '음성이 다음 대사를 침범하지 않고 정해진 구간 안에서 끝납니다. 이 동작은 자동 테스트로 확인합니다.',
          metrics: [],
        },
      ],
      retrospective:
        '만들고 싶은 앱을 완성하는 것과 사람들이 들어오게 하는 것은 다른 문제였습니다. 다이어리나 게임은 혼자서도 즐길 수 있지만, SNS는 함께할 사람이 있어야 해서 새로운 사용자를 모으기가 어려웠습니다. 다음에는 기획할 때부터 처음 온 사용자의 진입장벽을 고려하겠습니다.',
    },
    {
      id: 'checkly',
      name: 'Checkly',
      kind: '개인',
      tagline: '브라우저 시나리오와 API 테스트를 작성하고 실행하는 데스크톱 QA 도구',
      period: '2026.08 – 2026.12',
      team: '개발 3인',
      role: '앱 초기 구현, 시나리오 편집과 실행, 디자인 시스템, 배포 자동화',
      stack: ['TypeScript', 'React', 'Electron', 'Playwright', 'Supabase', 'Storybook'],
      links: [{ label: 'GitHub', url: 'https://github.com/ph-1dnjs/checkly' }],
      images: [{ src: 'projects/checkly-icon.png', alt: 'Checkly 앱 아이콘' }],
      imageShape: 'wide',
      features: [
        'Markdown 시나리오를 편집해 Chromium에서 실행하고, 영상과 HTML/JSON 리포트를 만듭니다.',
        'Swagger/OpenAPI 명세를 불러와 API 요청과 시나리오를 작성하고 실행합니다.',
        'Excel 테스트 케이스를 가져와 AI와 Chromium으로 실행합니다.',
      ],
      cases: [
        {
          title: '두 파일에 몰린 코드를 나눠 여러 명이 함께 개발할 수 있게 만든 일',
          problem:
            '혼자 만들던 앱에 다른 개발자가 합류할 시점이었습니다. 메인 프로세스는 main.ts 660줄, 화면은 App.tsx 1,090줄에 모여 있어 서로 다른 기능을 만들어도 같은 파일을 고쳐야 했습니다.',
          cause:
            '파일 저장, 시나리오 실행, 영상, 업데이트처럼 관심사가 다른 코드가 한 파일에 있었고, 화면 이동과 시나리오 편집, 실행 상태도 한 컴포넌트가 모두 들고 있었습니다.',
          decision:
            '기능 변경과 구조 변경을 섞지 않았습니다. 동작, IPC 채널 이름, 저장 경로는 그대로 두고 코드의 위치만 옮겨, 문제가 생겼을 때 원인을 좁힐 수 있게 했습니다.',
          action:
            '메인 프로세스를 기능별 모듈로, App.tsx를 이동, 시나리오, 실행을 맡는 훅 세 개로 나눴습니다. 한 달 뒤에는 도메인마다 IPC 등록과 preload 연결을 스스로 갖게 하고 main.ts는 도메인 목록만 조립하게 했습니다. 새 파일을 두는 규칙은 문서로 남겼습니다.',
          result:
            '분리한 다음 날부터 API 테스트 메뉴를 시작으로 다른 개발자의 기능이 합쳐졌고, 이후 API 테스트와 화면 테스트가 각자의 폴더에서 개발됐습니다. 두 번째 정리에서도 IPC 채널 39개는 바뀌지 않았습니다.',
          metrics: [
            { label: 'App.tsx', before: '1,090줄', after: '416줄', how: '커밋 전후 파일의 줄 수 (2026.09.07)' },
            { label: 'main.ts', before: '660줄', after: '158줄', how: '커밋 전후 파일의 줄 수 (2026.09.07)' },
            { label: 'preload.ts', before: '161줄', after: '19줄', how: '커밋 전후 파일의 줄 수 (2026.10.06)' },
          ],
        },
        {
          title: '설치한 앱에서도 테스트용 브라우저가 실행되게 한 일',
          problem:
            'Checkly는 Chromium을 직접 띄워 시나리오를 실행합니다. 설치 파일로 배포하려면 사용자의 컴퓨터에 개발 환경이 없어도 브라우저가 실행되어야 했습니다.',
          cause:
            'Playwright는 기본적으로 개발자 컴퓨터의 캐시 폴더에서 브라우저를 찾습니다. 게다가 Electron은 앱 파일을 asar라는 하나의 묶음으로 만드는데, 그 안에 든 실행 파일은 프로세스로 띄울 수 없습니다.',
          decision:
            '브라우저를 앱에 함께 담았습니다. 설치 파일이 커지는 대신, 사용자가 따로 설치할 것이 없고 모두 같은 버전의 브라우저로 테스트합니다.',
          action:
            'Chromium을 프로젝트 안에 설치해 asar 밖으로 꺼내고, 실행 경로를 그 위치로 바꿨습니다. 태그를 올리면 GitHub Actions가 macOS, Windows, Linux 설치 파일을 만들어 릴리스에 올리게 하고, 앱 안에 업데이트 확인과 설치 기능을 넣었습니다. 등록하지 않은 서명 키가 빈 문자열로 전달되어 macOS 빌드가 실패하던 문제도 고쳤습니다.',
          result: 'v1.0.0을 세 운영체제용 설치 파일로 공개했습니다. 사용자는 파일 하나를 설치하면 시나리오를 실행할 수 있습니다.',
          metrics: [],
        },
      ],
      retrospective: todo('다시 한다면 무엇을 다르게 할까요?'),
    },
    {
      id: 'native-tab-merge',
      name: 'Native Tab Merge',
      kind: '개인',
      tagline: '여러 VS Code 창을 macOS 네이티브 탭 하나로 합치는 확장 프로그램',
      period: '2026.12',
      team: '1인 개발',
      role: '기획, 개발, 테스트, 배포 전체',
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
          title: '프로젝트를 여러 개 열면 창이 흩어지는 문제',
          problem: '프론트엔드와 백엔드를 오가며 일하면 VS Code 창이 여러 개 열리고, 필요한 창을 찾는 일이 반복됩니다.',
          cause:
            'VS Code에는 창을 탭으로 합치는 명령이 있지만 직접 실행해야 합니다. 시작할 때는 창이 제각각 늦게 복원되어 한 번 합치는 것으로는 부족했습니다.',
          decision:
            '창에 포커스가 올 때마다 합치지 않고, 시작 후 25초 안의 정해진 네 시점에만 확인합니다. 늦게 연 창은 직접 합쳐야 하지만, 작업 중에 창이 저절로 바뀌는 일이 없습니다.',
          action:
            '새로 복원된 창이 있을 때만 병합하도록 창들이 시작 시각을 공유하게 했습니다. 상태 표시줄 버튼과 단축키를 추가하고, 탭에는 파일 이름 대신 프로젝트 폴더 이름이 보이게 했습니다.',
          result: 'VS Code를 다시 열면 복원된 창이 탭으로 모이고, 프로젝트마다 열린 파일과 터미널은 그대로 유지됩니다.',
          metrics: [],
        },
        {
          title: 'VS Code 설치 파일을 고치면서도 안전하게 되돌리는 문제',
          problem:
            '탭에 색을 입히고 한 줄로 배치하려면 VS Code의 설치 파일을 고쳐야 했습니다. 잘못되면 편집기가 열리지 않을 수 있습니다.',
          cause:
            '확장 API로는 창 탭의 모양을 바꿀 수 없습니다. 또 확장을 지워도 고친 파일은 남고, 원본으로 되돌린 뒤에도 이전에 컴파일된 캐시가 쓰이면 빈 창이 뜰 수 있었습니다.',
          decision:
            '지원 범위를 넓히기보다 확인한 버전만 허용했습니다. 파일의 해시가 검증한 값과 다르면 아무것도 고치지 않습니다. 새 VS Code가 나올 때마다 확인해야 하지만, 기본 탭 병합은 어느 버전에서나 쓸 수 있게 분리했습니다.',
          action:
            '원본을 백업한 뒤 임시 파일에 쓰고 교체하며, 중간에 실패하면 바꾼 파일을 모두 되돌립니다. 확장을 지우면 종료할 때 원본을 복구하고, 테마를 바꿀 때 컴파일 캐시도 함께 비웁니다.',
          result:
            '색상 탭은 선택해서 켜는 실험 기능으로 제공하고, 적용 전에 위험과 복구 방법을 안내합니다. 패치와 복구 과정은 자동 테스트로 확인합니다.',
          metrics: [
            { label: '검증한 VS Code 버전', before: '1개', after: '9개', how: '첫 버전 1.1.0과 1.4.9의 지원 목록 비교' },
          ],
        },
      ],
      retrospective: todo('다시 한다면 무엇을 다르게 할까요?'),
    },
    {
      id: 'doxen',
      name: 'Doxen',
      kind: '개인',
      tagline: '설정 파일 하나로 Markdown 폴더를 검색 가능한 팀 문서 사이트로 만드는 npm 패키지',
      period: '2026.10 – 2026.12',
      team: '개발 3인',
      role: '패키지 초기 구현, 검색, 비공개 배포, 댓글, 문서 도우미, npm 배포',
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
      cases: [
        {
          title: '문서가 많아질수록 문서 도우미의 첫 답변이 늦어지는 문제',
          problem:
            '문서 도우미는 질문과 관련된 문서를 찾아 출처와 함께 답합니다. 첫 버전은 처음 질문할 때 브라우저가 모든 문서를 분석해, 문서가 많을수록 오래 기다려야 했습니다.',
          cause:
            '의미 검색에 쓰는 문서 벡터를 방문자마다, 그것도 질문하는 순간에 계산하고 있었습니다. 탭을 닫으면 결과가 사라져 같은 계산을 반복했습니다.',
          decision:
            '먼저 키워드가 겹치는 후보 24개만 분석해 봤습니다. 계산은 줄지만 표현이 다른 문서를 놓치는 한계가 있었습니다. 그래서 계산을 빌드 시점으로 옮겼습니다. 첫 빌드가 길어지는 대신 모든 문서를 검색 대상으로 둘 수 있습니다.',
          action:
            '빌드할 때 문서 벡터를 만들어 사이트와 함께 배포하고, 내용이 바뀌지 않은 구간은 이전 결과를 재사용하게 했습니다. 답변은 인용문이 원문에 실제로 있는지, 숫자가 근거와 맞는지 확인한 뒤에만 보여 줍니다.',
          result:
            'Workers AI를 연결한 사이트에서는 방문자가 미리 만든 인덱스를 함께 쓰므로, 브라우저는 질문 하나만 분석하면 됩니다. 아직 실험 기능이며, 실패하면 검색, 생성, 근거 확인 중 어느 단계였는지 알려 줍니다.',
          metrics: [],
        },
      ],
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
        { name: 'React Native', evidence: 'iOS와 Android 앱 Inuna를 개발해 두 스토어에 출시했습니다.' },
        { name: 'Electron', evidence: 'macOS, Windows, Linux용 데스크톱 앱 Checkly를 만들었습니다.' },
        { name: 'Playwright', evidence: 'Checkly의 시나리오 실행 엔진과 Doxen의 브라우저 테스트에 썼습니다.' },
        { name: 'Node.js', evidence: '문서 사이트를 만드는 CLI Doxen을 npm에 배포했습니다.' },
        { name: 'GitHub Actions', evidence: 'Checkly의 세 운영체제 설치 파일과 Doxen의 npm 배포를 자동화했습니다.' },
      ],
    },
    {
      group: '협업',
      items: [
        { name: 'Storybook', evidence: 'Checkly의 색상, 글자, 간격, 아이콘 규칙과 공용 컴포넌트를 정리했습니다.' },
        { name: todo('회사에서 쓰는 협업 도구나 프로세스'), evidence: todo('팀에서 어떻게 썼고 무엇이 나아졌는지') },
      ],
    },
  ],

  // 일하는 방식. 형용사보다 실제로 있었던 일을 적습니다.
  principles: [
    {
      title: '함께 일할 자리를 먼저 만듭니다',
      body: 'Checkly에 다른 개발자가 합류하기 전날, 1,000줄이 넘던 화면 파일과 메인 프로세스를 기능별로 나누고 새 파일을 두는 규칙을 문서로 남겼습니다. 동작은 바꾸지 않고 구조만 옮겼습니다.',
    },
    {
      title: '되돌릴 수 있게 만듭니다',
      body: 'Native Tab Merge의 색상 탭은 VS Code 설치 파일을 고칩니다. 그래서 확인한 버전에서만 동작하고, 원본을 백업하며, 실패하거나 확장을 지우면 처음 상태로 돌아가게 했습니다.',
    },
    { title: todo('원칙 3. 성장에 대한 것'), body: todo('최근에 배워서 일에 적용한 것') },
  ],

  education: [{ title: todo('학교, 전공'), period: todo('YYYY.MM – YYYY.MM'), detail: '' }],

  contact: {
    message: '함께 만들고 싶은 것이 있다면 편하게 연락해 주세요.',
    email: todo('공개해도 되는 이메일 주소'),
    links: [{ label: 'GitHub', url: 'https://github.com/ph-1dnjs' }],
  },
}
