import type { CaseStudy } from './types'

// 문제, 내 역할, 판단 표, 과정은 개조식으로 쓴다. 명사로 끝내고 마침표를 찍지 않는다.
// 소개 문장(summary), 그림 설명, 배운 점은 문장으로 쓴다.

export const imaginarena: CaseStudy = {
  id: 'imaginarena',
  title: '이매진아레나',
  // 넓은 화면에서는 \n 자리에서 줄을 바꾼다. 좁은 화면과 PDF에서는 그냥 띄어쓰기가 된다
  summary:
    '사용자가 글로 쓴 캐릭터를 AI가 카드 그림으로 그리고\n두 캐릭터가 맞붙는 전투 이야기까지 써서 보여 주는 웹 게임입니다.',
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
    '글이 그대로 그림이 되면 서비스 기준을 넘는 그림 포함',
    '차단 범위를 넓히면 정상 캐릭터까지 거절',
    '출시 전 테스트서버 기록(10월 17~18일): 캐릭터 생성 시도 170건 중 그림 완성 42건',
    '대결 결과 확인까지 86~97초 대기',
    '대기 중 빈 화면 노출',
  ],
  role: [
    '기획, 화면과 서버 개발, 출시와 운영까지 1인 담당',
    '코드 작성: AI 코딩 도구인 Claude Code',
    '본인 담당: 설계, 결과 판단, 검증',
  ],
  decisions: [
    {
      situation: 'AI 에이전트가 수영복과 속옷, 노출 자세 전면 차단을 제안',
      choice: '중요 부위가 드러나거나 그렇게 보이는 경우만 금지하도록 범위 축소',
      result: '문제 그림 12회 모두 차단, 정상 그림 53장 모두 통과',
    },
    {
      situation: '기준에 걸린 글을 바로 거절하면 사용자 이탈',
      choice: 'AI가 문제 표현만 고친 수정안 제시, 바뀐 곳 표시, 사용자 승인',
      result: '막혀도 수정안 그대로 그리기와 직접 수정 후 다시 그리기 가능',
    },
    {
      situation: '수정안 승인보다 사용자 직접 수정이 대부분',
      choice: '사용자는 자기 글을 지키려 한다고 판단, 거절된 항목만 골라 고치는 팝업 추가',
      result: '글 전체가 아닌 걸린 칸만 재작성',
    },
    {
      situation: '그림의 손톱만 한 부분 때문에 사용자가 쓴 옷 전체가 변경',
      choice: '글은 유지하고 막힌 그림의 해당 부분만 AI 이미지 편집으로 주변 색에 맞춰 다시 그리기',
      result: '해당 부분 외 원래 그림 유지',
    },
    {
      situation: '카드 검수를 비싼 모델로 바꾸자는 제안',
      choice: '비용 약 14배라 거절, 싼 모델에 확인할 칸을 지정하는 방식 선택',
      result: '체크 칸 방식으로 검수 비용을 낮게 유지',
    },
  ],
  process: {
    ai: [
      '기능마다 설계 문서와 구현 계획 작성, 승인 후 구현',
      '모델 교체 때마다 같은 사례로 여러 번 돌린 비교 결과 제출',
    ],
    me: [
      '콘텐츠 기준을 말로 정의, 기준을 피해 가는 글을 직접 써서 시험',
      '검수 통과로 보고된 그림에서 문제 그림을 직접 찾아 수정',
      '에이전트가 8원으로 추정한 그림 단가를 사용량 화면으로 실측, 0.7센트로 정정',
      '실제 이용자 서버를 바꾸는 명령은 직접 실행',
    ],
    frontend: [
      {
        label: '디자인 시스템',
        points: [
          'Tailwind v4 테마 한 곳에 색, 글자 크기, 모서리, 그림자 토큰 집중',
          '다크와 라이트 두 벌 구성',
          '공용 UI 부품 34개를 123개 파일에서 재사용',
          '버튼은 87개 파일에서 같은 부품 사용, 화면마다 모양과 동작 동일',
          '안내 문구 부품은 66개 파일, 팝업 부품은 28개 파일에서 사용',
          '개발 모드 전용 부품 확인 화면 제공',
        ],
      },
      {
        label: '규칙 검사',
        points: ['토큰에 없는 값이나 인라인 스타일 사용 시 실패하는 테스트 추가'],
      },
      {
        label: '접근성',
        points: [
          '누르는 영역 44px 이상',
          '팝업이 열리면 키보드 초점을 팝업 안에 유지',
          '기기의 움직임 줄이기 설정 반영',
        ],
      },
      {
        label: '상태 관리',
        points: [
          '라이브러리 없이 관리',
          '로그인과 앱 설정처럼 앱 전체가 쓰는 값 8곳은 React Context',
          '소리와 다크 모드 같은 설정 8곳은 useSyncExternalStore로 만든 작은 스토어에 두고 브라우저에 저장',
        ],
      },
      {
        label: 'Vite 빌드 모드',
        points: ['같은 코드에서 환경값만 바꿔 개발용부터 실서비스용과 앱 스토어용까지 다섯 가지 앱 생성'],
      },
      {
        label: '애니메이션',
        points: [
          '라이브러리 없이 CSS 키프레임과 transition으로 구현',
          '전투 이야기가 한 글자씩 나오는 순서와 스킬 카드는 requestAnimationFrame으로 제어',
          '사용자가 기록을 직접 스크롤하면 자동 따라가기 중지, 화면 떨림 제거',
        ],
      },
    ],
  },
  metrics: [
    { label: '대결 1판 대기 시간', before: '86~97초', after: '약 11초', note: '모델 4단계 교체 누적' },
    { label: '대결 1판 AI 비용', before: '약 46원', after: '약 4.5원' },
    { label: '글 검수 모델 교체', after: '비용 46% 절감, 속도 2.4배', note: '같은 93개 사례에서 두 모델 모두 93/93' },
    { label: '출시 후 약 2주 (11.24 ~ 12.10)', after: '실제 플레이 47명이 대결 1,379판', note: '그중 10판 이상 28명' },
    { label: '등급분류', after: '게임물관리위원회 15세이용가', note: '2026.11.14' },
  ],
  lessons: [
    '기준에 걸린 글에 AI 수정안을 보여 줬더니 사용자는 대부분 수정안을 받지 않고 직접 고쳤습니다. AI 결과를 고치는 화면에서는 사용자가 쓴 원래 글을 지키는 것이 먼저라는 점을 배웠습니다.',
    '콘텐츠 기준은 넓게 막을수록 정상 캐릭터까지 거절됩니다. 금지 범위를 좁게 정하고 실제 그림으로 확인하는 방법을 배웠습니다.',
    '모델을 바꿀 때마다 같은 사례로 여러 번 돌려 비교했습니다. 대기 시간과 비용은 감이 아니라 같은 조건의 비교 결과로 줄여야 한다는 것을 배웠습니다.',
    '에이전트의 완료 보고와 추정치는 실제 화면과 사용량 기록으로 다시 확인해야 한다는 것을 배웠습니다.',
  ],
  links: [
    { label: '실서비스', href: 'https://imaginarena.com' },
    { label: '개발자 사이트', href: 'https://aloeturtle.pages.dev/' },
  ],
  figures: [
    { src: '/img/imagine-review-blocked.jpg', alt: '이매진아레나 검수에서 막힌 화면', caption: '검수에서 막힌 화면입니다. 외형만 고치거나 전체를 고쳐 다시 그릴 수 있습니다.', portrait: true },
    { src: '/img/imagine-revision-approve.jpg', alt: '이매진아레나 외형 수정안 확인 화면', caption: 'AI가 고친 곳을 표시한 수정안입니다. 그대로 그릴지 직접 고칠지 고릅니다.', portrait: true },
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
    '캠프 동기 15명 중 8명은 받은 축하 메시지를 다시 찾아본 경험 없음',
    '그중 7명은 다시 볼 계기가 없다고 응답',
    '3D 모델 파일이 무거워 느린 휴대폰에서 첫 화면 표시 지연',
  ],
  role: [
    '백엔드 전반 담당: DB 설계, 로그인과 권한, 공유 기능 개발',
    '3D 모델 최적화와 배포 담당',
    '팀원 코드 리뷰와 병합',
  ],
  decisions: [
    {
      situation: '친구가 남긴 메시지의 타인 노출 방지 필요',
      choice: '테이블 직접 접근 차단, 정해진 서버 함수만 공개, 메시지는 주인 확인 후 조회',
      result: '메시지는 스노우볼 주인만 조회 가능',
    },
    {
      situation: '한 ID로 테마별 스노우볼을 여러 개 만들 때 데이터 중복 가능',
      choice: 'ID와 테마, 번호를 묶은 조합에 중복 금지 규칙 적용, 동시 생성 시 중복 오류 처리',
      result: '한 ID로 최대 20개까지 중복 없이 생성',
    },
    {
      situation: '첫 화면에서 쓰지 않는 모델까지 함께 다운로드',
      choice: '빌드 시 모델 자동 압축, 주제에 맞는 모델만 화면 코드보다 먼저 다운로드',
      result: '느린 4G 첫 로딩 22.4초에서 7.8초로 단축',
    },
  ],
  process: {
    ai: [
      'Claude Code가 DB 설계 파일과 서버 함수, 3D 압축 설정 코드 작성',
      '자동 브라우저로 느린 4G와 느린 기기 조건의 첫 로딩 측정',
    ],
    me: [
      '권한 구조와 중복 금지 규칙의 범위 결정',
      'main 직접 push, 기록 없는 push, 개인 이메일 커밋을 막는 팀 규칙을 Git 훅으로 적용',
      'PR을 임시 브랜치에서 먼저 합쳐 빌드와 확인 후 병합',
      '이 과정에서 팀원 PR의 오류를 병합 전에 발견',
    ],
    frontend: [
      {
        label: '로그인',
        points: ['비밀번호는 해시로 저장', '5번 틀리면 10분 잠금', '토스 미니앱에서는 토스 계정 로그인으로 연결'],
      },
      {
        label: '입력 검사',
        points: ['글자 수, 색상값, 금칙어 등 이상한 입력 22가지를 화면과 DB 양쪽에서 차단'],
      },
      {
        label: '3D',
        points: [
          '셰이더를 고쳐 털, 비단, 한지 같은 질감을 텍스처 이미지 없이 표현',
          '장식 모델 용량은 77KB에서 82KB로 소폭 증가',
        ],
      },
      {
        label: '공유',
        points: ['링크 미리보기 이미지와 카카오톡 공유 구현'],
      },
    ],
  },
  metrics: [
    { label: '크리스마스 3D 모델 용량', before: '4,058KB', after: '888KB', note: '전송량 약 2.5MB에서 0.35MB' },
    { label: '느린 4G 첫 로딩', before: '22.4초', after: '7.8초', note: '자동 브라우저 측정' },
    { label: '실사용 (발표 시점)', after: '친구 장식을 받은 스노우볼 65%', note: '전체 63개 기준' },
    { label: '개발 기간', after: '7일 만에 토스 미니앱 출시' },
  ],
  lessons: [
    '3D 모델을 빌드 단계에서 압축하고 주제에 맞는 모델만 화면 코드보다 먼저 받게 했습니다. 느린 휴대폰에서는 모델 용량과 받는 순서가 첫 로딩을 좌우한다는 것을 배웠습니다.',
    '털이나 한지 같은 질감을 텍스처 이미지 대신 셰이더로 표현했습니다. 이 방법으로 모델 용량을 거의 늘리지 않고 질감을 내는 법을 배웠습니다.',
    '테이블 직접 접근을 막고 정해진 서버 함수만 열어 두었습니다. 로그인과 권한을 화면이 아니라 DB에서 지키면 친구 메시지는 주인만 읽는다는 것을 배웠습니다.',
    'ID와 테마, 번호 조합에 중복 금지 규칙을 걸고 동시에 만들 때 나는 오류를 처리했습니다. 데이터가 겹치지 않게 하는 일은 DB 규칙에 맡기는 것이 확실하다는 것을 배웠습니다.',
  ],
  links: [
    { label: '체험', href: 'https://snowglobe-rolling-paper.vercel.app/globe/demo' },
    { label: 'GitHub', href: 'https://github.com/campteam3/Team-Project-2' },
    { label: '개발자 사이트', href: 'https://aloeturtle.pages.dev/snowglobe' },
  ],
  figures: [
    { src: '/img/snow-home-birthday.jpg', alt: '스노우볼 꾸미기 생일 테마 첫 화면', caption: '생일 테마 첫 화면 (화면 디자인은 모두 팀 디자이너 작업)', portrait: true },
    { src: '/img/snow-customize.jpg', alt: '스노우볼 꾸미기 화면', caption: '주인이 스노우볼을 꾸미는 화면', portrait: true },
    { src: '/img/snow-pick-ornament.jpg', alt: '장식 고르기 화면', caption: '친구가 달아 줄 장식을 고르는 화면', portrait: true },
    { src: '/img/snow-read-message.jpg', alt: '장식에 담긴 메시지를 읽는 화면', caption: '주인이 장식을 눌러 메시지를 읽는 화면', portrait: true },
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
    '향료 2,387개, 향 카테고리 약 161개',
    '목록만으로는 추천된 향이 전체에서 어디쯤인지 파악 불가',
  ],
  role: [
    '웹 화면과 3D 시각화 담당',
    'MediaPipe 손동작 입력과 미니게임 제작',
    'Python 크롤링으로 향료 데이터 수집',
    '클라우드의 향 데이터와 화면 연결',
  ],
  decisions: [
    {
      situation: '많은 향료를 한눈에 보여 줄 필요',
      choice: '향료와 카테고리를 3D 지도에 배치, 문장을 입력하면 후보가 좁혀지는 과정을 3D 파티클로 표현',
      result: '추천 결과가 전체 향 지도 안에서 어디인지 확인 가능',
    },
  ],
  process: {
    ai: ['3D 지도와 파티클, 손동작 입력, 미니게임의 화면 코드를 AI 코딩 도구인 Claude Code가 작성'],
    me: [
      '무엇을 어떻게 보여 줄지 결정, 결과를 화면에서 확인하고 수정',
      'Python 크롤링으로 모은 향료 데이터를 분석 가능한 형태로 정리',
      'MediaPipe의 실시간 동작 인식 결과를 웹 화면 입력과 연결, 손동작으로 화면 조작',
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
