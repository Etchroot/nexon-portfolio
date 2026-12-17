import type { CaseStudy } from './types'

export const imaginarena: CaseStudy = {
  id: 'imaginarena',
  title: '이매진아레나',
  summary:
    '사용자가 글로 쓴 캐릭터를 AI가 카드 그림으로 그리고 두 캐릭터가 맞붙는 전투 이야기까지 써서 보여 주는 웹 게임입니다.',
  period: '2026.09.13 ~ 운영 중 (2026.11.24 토스 미니앱 출시)',
  team: '1인 개발',
  stack: [
    'React 19',
    'TypeScript',
    'Vite',
    'Tailwind CSS 4',
    'Vitest',
    'Testing Library',
    'Supabase',
    'Cloudflare Workers',
    'OpenAI API',
    'Capacitor',
  ],
  problem: [
    '누구나 쓰는 글이 그대로 그림이 되면 서비스 기준을 넘는 그림이 섞입니다. 그렇다고 넓게 막으면 정상 캐릭터까지 거절됩니다. 출시 전 테스트서버의 10월 17~18일 기록을 보니 캐릭터 만들기 시도 170건 중 그림까지 간 것은 42건이었습니다.',
    '대결 결과를 보려면 86~97초를 기다려야 했습니다. 사용자는 그동안 빈 화면을 봅니다.',
  ],
  role: [
    '기획부터 화면과 서버 개발, 출시와 운영까지 혼자 맡았습니다.',
    '코드는 AI 코딩 도구(Claude Code)가 작성했습니다. 저는 무엇을 만들지 설계하고 결과를 판단하고 검증했습니다.',
  ],
  decisions: [
    {
      situation: 'AI 에이전트가 수영복과 속옷, 노출 자세를 모두 막자고 제안',
      choice: '중요 부위가 드러나거나 그렇게 보이는 것만 금지로 좁힘',
      result: '문제 그림 12회는 모두 막고 정상 그림 53장은 모두 통과',
    },
    {
      situation: '기준에 걸린 글을 그냥 거절하면 사용자가 떠남',
      choice: 'AI가 문제 표현만 고친 수정안을 내고 바뀐 곳을 표시해 사용자가 승인하게 함',
      result: '막혀도 사용자가 수정안을 보고 그대로 그리거나 직접 고쳐 다시 그릴 수 있음',
    },
    {
      situation: '수정안을 그대로 승인하기보다 사용자가 직접 고치는 경우가 대부분이었음',
      choice: '사용자는 자기 글을 지키고 싶어 한다고 보고 거절된 항목만 골라 고치는 팝업을 추가',
      result: '글 전체가 아니라 걸린 칸만 다시 쓰게 바뀜',
    },
    {
      situation: '그림의 손톱만 한 부분 때문에 사용자가 쓴 옷이 통째로 바뀜',
      choice: '글은 그대로 두고 막힌 그림의 그 부분만 AI 이미지 편집으로 주변 색과 같게 덮어 다시 그림',
      result: '그 부분 말고는 원래 그림 그대로',
    },
    {
      situation: '카드 검수를 비싼 모델로 바꾸자는 제안',
      choice: '비용이 약 14배라 거절하고 싼 모델에 확인할 칸을 정해 주는 방식을 택함',
      result: '비싼 모델 대신 체크 칸 방식으로 검수 비용을 낮게 유지함',
    },
  ],
  process: {
    ai: [
      '기능마다 설계 문서와 구현 계획을 쓰고 승인받은 뒤 구현했습니다.',
      '모델을 바꿀 때마다 같은 사례로 여러 번 돌린 비교 결과를 냈습니다.',
    ],
    me: [
      '콘텐츠 기준을 말로 정의하고 기준을 피해 가는 글을 직접 써서 시험했습니다.',
      '검수를 통과했다고 보고된 그림에서 문제 그림을 직접 찾아 바로잡았습니다.',
      '에이전트가 8원이라고 추정한 그림 단가를 사용량 화면으로 실측해 0.7센트로 바로잡았습니다.',
      '실제 이용자 서버를 바꾸는 명령은 제가 직접 실행했습니다.',
    ],
    frontend: [
      '디자인 시스템: Tailwind v4 테마 한 곳에 색과 글자 크기, 모서리와 그림자 토큰을 모으고 다크와 라이트 두 벌을 만들었습니다. 공용 UI 부품 34개를 만들어 123개 파일에서 다시 썼습니다. 버튼은 87개 파일에서 같은 부품을 써서 화면마다 모양과 동작이 같습니다. 안내 문구 부품은 66개 파일에서, 팝업 부품은 28개 파일에서 씁니다. 개발 모드에서만 보이는 부품 확인 화면도 두었습니다.',
      '규칙 검사: 토큰에 없는 값을 쓰거나 인라인 스타일을 쓰면 실패하는 테스트를 넣었습니다.',
      '접근성: 누르는 영역은 44px 이상으로 하고 팝업이 열리면 키보드 초점이 팝업 안에 머물게 했습니다. 기기의 움직임 줄이기 설정도 따릅니다.',
      '상태 관리: 라이브러리 없이 관리했습니다. 로그인과 앱 설정처럼 앱 전체가 쓰는 값 8곳은 React Context로 관리했습니다. 소리와 다크 모드 같은 설정 8곳은 useSyncExternalStore로 만든 작은 스토어에 두고 브라우저에 저장했습니다.',
      'Vite 빌드 모드: 같은 코드에서 환경값만 바꿔 개발용부터 실서비스용과 앱 스토어용까지 다섯 가지 앱을 만듭니다.',
      '애니메이션: 라이브러리 없이 CSS 키프레임과 transition으로 만들었습니다. 전투 이야기가 한 글자씩 나오는 순서와 스킬 카드는 requestAnimationFrame으로 제어했습니다. 사용자가 기록을 직접 스크롤하면 자동 따라가기를 멈춰 화면 떨림을 없앴습니다.',
    ],
  },
  metrics: [
    { label: '대결 1판 대기 시간', before: '86~97초', after: '약 11초', note: '모델 4단계 교체 누적' },
    { label: '대결 1판 AI 비용', before: '약 46원', after: '약 4.5원' },
    { label: '글 검수 모델 교체', after: '비용은 46% 줄고 속도는 2.4배', note: '같은 93개 사례에서 두 모델 모두 93/93' },
    { label: '출시 후 약 2주 (11.24 ~ 12.10)', after: '실제 플레이 47명이 대결 1,379판', note: '그중 10판 이상 28명' },
    { label: '등급분류', after: '게임물관리위원회 15세이용가', note: '2026.11.14' },
  ],
  lessons: [
    '수정안 승인 기록을 보고 사용자가 원하는 것은 자기 글을 지키는 것이라는 점을 알았습니다.',
    '에이전트의 완료 보고와 추정치는 실제 결과로 다시 확인해야 했습니다. 다음에는 합격 기준을 숫자로 먼저 적고 시작하겠습니다.',
  ],
  links: [
    { label: '실서비스', href: 'https://imaginarena.com' },
    { label: '개발자 사이트', href: 'https://aloeturtle.pages.dev/' },
  ],
  figures: [
    { src: '/img/imagine-review-blocked.jpg', alt: '이매진아레나 검수에서 막힌 화면', caption: '검수에서 막힌 화면입니다. 외형만 고치거나 전체를 고쳐 다시 그릴 수 있습니다.', portrait: true },
    { src: '/img/imagine-revision-approve.jpg', alt: '이매진아레나 외형 수정안 확인 화면', caption: 'AI가 고친 곳을 표시한 수정안입니다. 그대로 그릴지 직접 고칠지 고릅니다.', portrait: true },
    { src: '/img/imagine-card-preview.jpg', alt: '이매진아레나 그림이 준비된 화면', caption: '그림이 준비된 화면입니다. 아래 후보 칸에서 그림을 고릅니다.', portrait: true },
    { src: '/img/imagine-waiting.png', alt: '이매진아레나 대결 대기 화면', caption: '대결 대기 화면. 상대 카드를 눌러 설정을 읽게 안내합니다', portrait: true },
    { src: '/img/imagine-battle.png', alt: '이매진아레나 대결 진행 화면', caption: 'AI가 쓴 전투 이야기가 한 글자씩 나오는 관전 화면', portrait: true },
    { src: '/img/imagine-leaderboard.png', alt: '이매진아레나 순위표 화면', caption: '순위표. 공용 부품과 토큰으로 만든 화면', portrait: true },
  ],
}

export const snowglobe: CaseStudy = {
  id: 'snowglobe',
  title: '스노우볼 꾸미기',
  summary:
    '내 스노우볼 링크를 보내면 친구들이 메시지를 담은 장식을 하나씩 달아 주는 3D 롤링페이퍼 웹 서비스입니다.',
  period: '2026.11.25 ~ 12.01 (7일) | 11.29 토스 미니앱 출시',
  team: '개발 1명과 디자인 2명의 3인 팀 | 개발 담당이자 팀장',
  stack: ['Next.js 16', 'React 19', 'TypeScript', 'Three.js', 'React Three Fiber', 'drei', 'glTF Transform', 'meshoptimizer', 'Supabase', 'Vercel'],
  problem: [
    '캠프 동기 15명 중 8명은 받은 축하 메시지를 다시 찾아본 적이 없었습니다. 그중 7명은 다시 볼 계기가 없다고 답했습니다.',
    '3D 스노우볼은 모델 파일이 무거워 느린 휴대폰에서 첫 화면이 늦게 떴습니다.',
  ],
  role: [
    '백엔드 전반을 맡아 DB를 설계하고 로그인과 권한, 공유 기능을 만들었습니다.',
    '3D 모델 최적화와 배포를 맡고 팀원 코드를 리뷰해 병합했습니다.',
  ],
  decisions: [
    {
      situation: '친구가 남긴 메시지가 다른 사람에게 보이면 안 됨',
      choice: '테이블 직접 접근을 막고 정해진 서버 함수만 열어 메시지는 주인 확인을 거쳐야 읽히게 함',
      result: '메시지는 스노우볼 주인만 읽을 수 있음',
    },
    {
      situation: '한 ID로 테마별 스노우볼을 여러 개 만들 때 데이터가 겹칠 수 있음',
      choice: 'ID와 테마, 번호를 묶은 조합에 중복 금지 규칙을 걸고 동시에 만들 때 생기는 중복 오류를 처리',
      result: '한 ID로 최대 20개까지 겹치지 않게 생성',
    },
    {
      situation: '첫 화면에서 쓰지 않는 모델까지 함께 받고 있었음',
      choice: '빌드할 때 모델을 자동 압축하고 주제에 맞는 모델만 화면 코드보다 먼저 받게 함',
      result: '느린 4G 첫 로딩 22.4초에서 7.8초',
    },
  ],
  process: {
    ai: [
      'Claude Code가 DB 설계 파일과 서버 함수, 3D 압축 설정 코드를 작성했습니다.',
      '자동 브라우저로 느린 4G와 느린 기기 조건의 첫 로딩을 측정했습니다.',
    ],
    me: [
      '권한 구조와 중복 금지 규칙의 범위를 정했습니다.',
      'main 직접 push와 기록 없는 push, 개인 이메일 커밋을 막는 팀 규칙을 Git 훅으로 걸었습니다.',
      'PR을 임시 브랜치에서 먼저 합쳐 빌드하고 확인한 뒤 병합했습니다. 이 과정에서 팀원 PR의 오류를 병합 전에 찾았습니다.',
    ],
    frontend: [
      '로그인: 비밀번호는 해시로 저장하고 5번 틀리면 10분 잠급니다. 토스 미니앱에서는 토스 계정 로그인으로 이어집니다.',
      '입력 검사: 글자 수와 색상값, 금칙어 같은 이상한 입력 22가지를 화면과 DB 양쪽에서 막았습니다.',
      '3D: 셰이더를 고쳐 털이나 비단, 한지 같은 질감을 텍스처 이미지 없이 표현했습니다. 장식 모델은 77KB에서 82KB로 조금만 늘었습니다.',
      '공유: 링크 미리보기 이미지와 카카오톡 공유를 만들었습니다.',
    ],
  },
  metrics: [
    { label: '크리스마스 3D 모델 용량', before: '4,058KB', after: '888KB', note: '전송량 약 2.5MB에서 0.35MB' },
    { label: '느린 4G 첫 로딩', before: '22.4초', after: '7.8초', note: '자동 브라우저 측정' },
    { label: '실사용 (발표 시점)', after: '스노우볼 63개 중 65%가 친구 장식을 받음' },
    { label: '개발 기간', after: '7일 만에 토스 미니앱 출시' },
  ],
  lessons: [
    '실제 휴대폰의 프레임 수는 재지 못했습니다. 발표 시점 배포 주소의 첫 로딩은 11.6초로 다시 늘었는데 원인을 나눠 보지 못했습니다. 다음에는 측정 환경을 배포 주소 기준으로 고정하겠습니다.',
    '친구들이 동시에 장식을 달 때 39개 한도를 넘지 않게 막는 잠금은 넣지 못했습니다. 동시 요청을 다루는 처리를 처음부터 설계에 넣어야 한다는 것을 배웠습니다.',
  ],
  links: [
    { label: '체험', href: 'https://snowglobe-rolling-paper.vercel.app/globe/demo' },
    { label: 'GitHub', href: 'https://github.com/campteam3/Team-Project-2' },
    { label: '개발자 사이트', href: 'https://aloeturtle.pages.dev/snowglobe' },
  ],
  figures: [
    { src: '/img/snow-demo-mobile.png', alt: '스노우볼 꾸미기 체험 화면', caption: '체험 주소의 3D 스노우볼 화면 (디자인은 팀 디자이너 작업)', portrait: true },
    { src: '/img/snow-og-newyear.jpg', alt: '새해 스노우볼 링크 미리보기 이미지', caption: '링크를 보낼 때 뜨는 미리보기 이미지 (디자인은 팀 디자이너 작업)' },
  ],
}

export const janhyang: CaseStudy = {
  id: 'janhyang',
  title: '잔향',
  summary: '사용자의 일기에서 감정을 분석해 어울리는 향을 추천하는 AI 서비스입니다.',
  period: '2026.03 ~ 2026.08 | MS AI 엔지니어 과정 파이널 프로젝트',
  team: '5인 팀 | 웹 화면과 3D 데이터 시각화 담당',
  stack: ['React', 'Three.js', 'React Three Fiber', 'GSAP', 'MediaPipe', 'Python', 'Azure AI Foundry'],
  problem: [
    '향료는 2,387개이고 향 카테고리는 약 161개입니다. 목록으로만 보여 주면 추천된 향이 전체에서 어디쯤인지 알 수 없습니다.',
  ],
  role: [
    '웹 화면과 3D 시각화를 맡았습니다. MediaPipe 손동작 입력과 미니게임도 만들었습니다.',
    'Python 크롤링으로 향료 데이터를 모으고 클라우드의 향 데이터와 화면을 연결했습니다.',
  ],
  decisions: [
    {
      situation: '많은 향료를 한눈에 보여 줘야 함',
      choice: '향료와 카테고리를 3D 지도에 놓고 문장을 입력하면 후보가 좁혀지는 과정을 3D 파티클로 보여 줌',
      result: '추천 결과가 전체 향 지도 안에서 어디인지 보임',
    },
  ],
  process: {
    ai: ['3D 지도와 파티클, 손동작 입력, 미니게임의 화면 코드는 AI 코딩 도구인 Claude Code가 작성했습니다.'],
    me: [
      '무엇을 어떻게 보여 줄지 정하고 결과를 화면에서 확인해 고쳤습니다.',
      'Python 크롤링으로 향료 데이터를 모아 분석할 수 있는 형태로 정리했습니다.',
      'MediaPipe의 실시간 동작 인식 결과를 웹 화면 입력과 연결해 손동작으로 화면을 조작하게 했습니다.',
    ],
  },
  metrics: [
    { label: '3D 지도에 올린 데이터', after: '향료 2,387개와 향 카테고리 약 161개' },
    { label: '결과', after: 'MS AI 엔지니어 과정 최종 발표 우승' },
  ],
  lessons: [
    'AI 모델의 결과를 글로만 보여 주면 왜 그 향이 추천됐는지 알기 어렵습니다. 후보가 좁혀지는 과정을 사용자가 보고 조작하게 만드는 것이 화면을 만드는 사람의 일이라는 점을 배웠습니다.',
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com/Etchroot/perfume-map' },
    { label: '시연 영상', href: 'https://youtube.com/shorts/nYi8mjsfV_M' },
  ],
  figures: [
    { src: '/img/jan-thumb.jpg', alt: '잔향 시연 영상 첫 장면', caption: '시연 영상 첫 장면. 일기에 어울리는 향을 추천합니다' },
  ],
}

export const cases = [imaginarena, snowglobe, janhyang]
