/*
 * 포트폴리오의 모든 내용이 이 파일에 있습니다. 작성법은 ../GUIDE.md를 보세요.
 *
 *   todo('안내')  → 실제 문장('...')으로 바꾸면 됩니다.
 *   ''            → 그 항목을 화면에서 숨깁니다.
 *   []            → 그 묶음 전체를 숨깁니다.
 */
import { type Content, todo } from './types.ts'

export const content: Content = {
  profile: {
    name: 'Una',
    role: '프로덕트 엔지니어 (프론트엔드)',
    intro: '생각을 현실로 만들고, 그 결과를 세상에 보여주는 것을 좋아합니다.',
    summary: [
      '4년 차 프론트엔드 개발자로, 이커머스 상품 분석 서비스와 파마리서치 B2B 플랫폼을 만들어 왔습니다.',
      'Vue 서비스의 React 전환을 주도해 페이지 로딩과 빌드 속도를 약 40% 개선했습니다.',
      'iOS, Android 앱 Inuna를 혼자 개발해 출시했고, 개발 도구 Checkly, Doxen, Native Tab Merge를 공개했습니다.',
    ],
    facts: [
      { label: '경력', value: '3년 9개월 (2027.01 기준)' },
      { label: '현재', value: '사피엔스 개발 1팀' },
      { label: '관심사', value: '인터랙션, 사용자 경험' },
      { label: '지원 분야', value: 'AI 네이티브 프로덕트 엔지니어, 프론트엔드' },
    ],
  },

  // 맨 위 프로젝트가 가장 먼저 읽힙니다. 지원하는 회사에 맞춰 순서를 바꾸세요. 3~4개를 권합니다.
  projects: [
    {
      id: 'work',
      name: '파마리서치 B2B 플랫폼',
      kind: '회사',
      tagline: '파마리서치의 기업 고객용 플랫폼 사이트와 이를 운영하는 백오피스 2개를 구축한 프로젝트',
      period: todo('YYYY.MM – YYYY.MM'),
      team: todo('예: 프론트엔드 2, 백엔드 3, 디자이너 1'),
      role: '1차 구축 PL, 2차부터 메인 프론트엔드',
      stack: ['React', 'Vite'],
      links: [],
      images: [],
      imageShape: 'wide',
      features: ['기업 고객이 쓰는 플랫폼 사이트와 운영자가 쓰는 백오피스 2개를 만들었습니다.'],
      cases: [
        {
          title: '문서가 흩어져 어떤 것이 맞는 자료인지 알기 어렵던 문제',
          problem:
            '프로젝트가 길어지면서 결정의 이유가 사라지고 문서가 여러 곳에 흩어졌습니다. 기능마다 어떤 자료가 올바른 것인지 찾기 어려웠습니다.',
          cause: '문서의 기준이 되는 장소가 없었고, 비개발자는 필요한 문서를 찾아가기도 어려웠습니다.',
          decision:
            '문서 관리를 GitHub 한 곳으로 통일했습니다. 다만 비개발자가 저장소를 직접 보기는 어려우므로, 문서를 읽기 쉬운 사이트로 바꿔 주는 도구를 만들기로 했습니다.',
          action:
            '저장소의 파일을 폴더별로 보여 주는 문서 사이트 도구 Doxen을 개인 프로젝트로 만들어 팀에 도입했습니다. 질문하면 관련 문서를 찾아 주는 무료 AI 검색을 넣고, 회사 문서인 만큼 권한이 있는 사람만 볼 수 있게 했습니다.',
          result: '개발자와 비개발자가 같은 문서를 기준으로 일하고, 비개발자도 필요한 문서를 직접 찾을 수 있게 됐습니다.',
          metrics: [],
        },
      ],
      retrospective: '',
    },
    {
      id: 'react-migration',
      name: '상품 분석 서비스 React 전환',
      kind: '회사',
      tagline: '스마트스토어 상품의 트렌드를 분석하고 예측하는 서비스를 Vue에서 React로 옮긴 프로젝트',
      period: todo('YYYY.MM – YYYY.MM (문리버 재직 2022.12 – 2025.03 중)'),
      team: todo('예: 프론트엔드 3, 백엔드 2'),
      role: '프레임워크 전환 주도, 구조 설계, 차트 고도화',
      stack: ['Vue.js', 'React', 'TanStack Query', 'Chart.js'],
      links: [],
      images: [],
      imageShape: 'wide',
      features: [],
      cases: [
        {
          title: '짧은 기간 안에 Vue 서비스를 React로 옮긴 일',
          problem:
            '기존 Vue 서비스는 컴포넌트끼리 강하게 얽혀 있어 재사용하기 어려웠습니다. 유지보수와 새 기능 개발이 모두 느려졌고, 전환에 쓸 수 있는 기간도 짧았습니다.',
          cause:
            '문제는 프레임워크만이 아니라 구조에 있었습니다. 화면, 데이터 요청, 공통 기능의 경계가 없어 한 곳을 고치면 다른 곳까지 영향을 받았습니다.',
          decision:
            '화면을 그대로 옮기면 빠르지만 얽힌 구조도 함께 따라옵니다. 그래서 코드의 자리를 정하는 규칙부터 세우고, 그 규칙에 맞춰 옮겼습니다.',
          action:
            '클린 아키텍처를 바탕으로 FSD 구조를 설계해 기능별 경계를 나눴습니다. 서버에서 받는 데이터는 TanStack Query로 관리해 화면 코드에서 분리했습니다.',
          result:
            '페이지 로딩과 빌드 속도가 약 40% 개선되고, 새 기능 개발 생산성은 약 30% 높아졌습니다. 새로 합류한 사람의 온보딩 기간도 약 25% 줄었습니다.',
          metrics: [],
        },
        {
          title: '데이터가 많아지면 느려지던 키워드 차트',
          problem: 'DOM을 직접 조작해 그리던 차트는 데이터가 많아지면 느려졌고, 기능을 더하기도 어려웠습니다.',
          cause: '데이터를 가공하는 코드와 화면에 그리는 코드가 섞여 있었습니다.',
          decision: '직접 그리던 방식을 고쳐 쓰는 대신 Chart.js를 도입해, 그리는 일은 라이브러리에 맡기고 데이터 처리에 집중했습니다.',
          action: '데이터 처리와 시각화 로직을 나누고 렌더링 코드를 정리했습니다. 필터링과 엑셀, 이미지 다운로드 기능도 추가했습니다.',
          result: '데이터가 많아도 안정적으로 동작하고, 이후의 기능 요청에도 구조를 바꾸지 않고 대응할 수 있게 됐습니다.',
          metrics: [],
        },
      ],
      retrospective: '',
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
      id: 'doxen',
      name: 'Doxen',
      kind: '개인',
      tagline: '설정 파일 하나로 Markdown 폴더를 검색 가능한 팀 문서 사이트로 만드는 npm 패키지',
      period: '2026.10 – 2026.12',
      team: '개인 프로젝트 (개발자 2인 기여)',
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
        '허용한 사람만 볼 수 있게 배포합니다. 회사 프로젝트의 문서 관리에 도입했습니다.',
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
      retrospective: '',
    },
    {
      id: 'checkly',
      name: 'Checkly',
      kind: '개인',
      tagline: '브라우저 시나리오와 API 테스트를 작성하고 실행하는 데스크톱 QA 도구',
      period: '2026.08 – 2026.12',
      team: '개인 프로젝트 (개발자 2인 기여)',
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
      retrospective: '',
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
      retrospective: '',
    },
  ],

  // 최근 회사부터 적습니다.
  jobs: [
    {
      company: '사피엔스',
      title: '개발 1팀 1챕터',
      period: '2025.08 – 재직 중',
      about: 'SI 솔루션을 제공하고 자사 서비스를 운영하는 회사입니다.',
      achievements: [
        '파마리서치 B2B 플랫폼 사이트와 백오피스 2개를 구축했습니다.',
        '흩어진 프로젝트 문서를 GitHub로 통일하고, 직접 만든 문서 사이트 도구 Doxen을 도입했습니다.',
        'React Native 사내 스터디를 스터디장으로 이끌며, 앱 개발이 처음인 동료들과 기획부터 출시까지 경험했습니다.',
      ],
      scope: '1차 구축에서는 PL을 맡았고, 2차부터는 메인 프론트엔드 개발자로 일했습니다.',
    },
    {
      company: '(주)문리버',
      title: '프론트엔드 챕터',
      period: '2022.12 – 2025.03',
      about: '스마트스토어 상품의 트렌드를 분석하고 예측하는 서비스를 운영하는 회사입니다.',
      achievements: [
        'Vue 서비스의 React 전환을 주도해 페이지 로딩과 빌드 속도를 약 40% 개선했습니다.',
        '클린 아키텍처 기반의 FSD 구조를 설계해 기능 개발 생산성을 약 30% 높이고, 온보딩 기간을 약 25% 줄였습니다.',
        '백오피스의 프론트엔드 전체를 설계하고 구현했습니다. 인증과 권한 검증을 라우팅에 두고 공통 컴포넌트로 화면을 정리했습니다.',
        'FCM으로 실시간 웹 알림을 도입하고, 사용자가 받을 알림을 고르는 설정을 만들었습니다.',
        '지도 기반 모바일 앱의 초기 개발에서 카카오 로그인과 커스텀 지도 마커를 구현했습니다.',
      ],
      scope: '',
    },
  ],

  // 숙련도 막대 대신 어디에 썼는지 근거를 적습니다.
  skills: [
    {
      group: '주력',
      items: [
        { name: 'TypeScript', evidence: 'Checkly를 TypeScript로 작성했습니다.' },
        { name: 'React', evidence: '문리버의 Vue 서비스를 React로 옮겼고, 파마리서치 B2B 플랫폼과 Checkly를 만들었습니다.' },
        { name: 'TanStack Query', evidence: 'React 전환과 Inuna에서 서버 데이터를 관리하는 데 썼습니다.' },
        { name: 'Vue.js, Next.js, Flutter', evidence: '문리버에서 웹과 앱을 개발하는 데 썼습니다.' },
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
      group: 'AI',
      items: [
        { name: 'AI 코딩 도구', evidence: '개인 프로젝트의 설계, 구현, 테스트에 쓰고 결과는 직접 실행하고 테스트해 확인합니다.' },
        { name: 'AI 기능 개발', evidence: 'Doxen의 문서 도우미, Checkly의 AI 테스트 실행, Inuna의 음성 더빙을 만들었습니다.' },
      ],
    },
    {
      group: '협업',
      items: [
        { name: 'Storybook', evidence: 'Checkly의 색상, 글자, 간격, 아이콘 규칙과 공용 컴포넌트를 정리했습니다.' },
        { name: 'GitHub', evidence: '회사 프로젝트의 코드와 문서를 한 곳에서 관리하도록 통일했습니다.' },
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
    {
      title: '함께 만들며 배웁니다',
      body: '사내 React Native 스터디를 스터디장으로 이끌었습니다. 앱을 만들어 본 적 없는 동료와 더 배우고 싶은 동료가 모여, 기획부터 출시까지 거치고 실제 사용자에게 앱을 제공해 봤습니다.',
    },
  ],

  education: [{ title: '마이스터고등학교 졸업', period: '', detail: '' }],

  contact: {
    message: '함께 만들고 싶은 것이 있다면 편하게 연락해 주세요.',
    email: 'unana.dev@gmail.com',
    links: [{ label: 'GitHub', url: 'https://github.com/ph-1dnjs' }],
  },
}
