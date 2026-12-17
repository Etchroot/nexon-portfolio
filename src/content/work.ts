import type { WorkItem } from './types'

export const workIntro = {
  title: '만들면서 해 온 일',
  lead: '여러 프로젝트에서 직접 해 온 일을 다섯 가지로 묶었습니다. 자세한 과정은 아래 프로젝트 상세에 있습니다.',
}

export const workItems: WorkItem[] = [
  {
    id: 'work-ai',
    title: '생성형 AI 결과를 사용자가 고르고 고치는 화면',
    points: [
      'AI가 쓴 글과 그린 그림을 그대로 내보내지 않고 사용자가 선택과 수정',
      '기준에 걸린 글은 AI가 문제 표현만 고친 수정안 제시, 바뀐 곳 표시, 사용자 승인',
      '그림은 후보 중 선택, 작은 부분만 걸리면 그 부분만 AI 이미지 편집으로 다시 그리기',
    ],
    stat: '사용자의 직접 수정을 확인하고 거절된 항목만 고치는 팝업 추가',
    images: [
      { src: '/img/imagine-revision-approve.jpg', alt: '이매진아레나 외형 수정안 확인 화면', caption: 'AI가 고친 곳을 표시하고 사용자가 그대로 그릴지 직접 고칠지 고르는 화면입니다.', portrait: true },
    ],
    links: [{ label: '이매진아레나 상세', href: '#imaginarena' }],
  },
  {
    id: 'work-design',
    title: '여러 화면을 같은 모양으로 묶는 디자인 시스템',
    points: [
      '색, 글자 크기, 모서리를 토큰 한 곳에 집중',
      '다크와 라이트 두 벌 구성',
      '공용 UI 부품 34개를 123개 파일에서 재사용',
      '토큰에 없는 값을 쓰면 테스트 실패, 규칙 유지',
    ],
    stat: '버튼 하나를 87개 파일에서 같은 부품으로 사용, 화면마다 모양과 동작 동일',
    images: [{ src: '/img/imagine-leaderboard.png', alt: '이매진아레나 순위표 화면', caption: '공용 부품과 토큰으로 만든 순위표 화면', portrait: true }],
    links: [{ label: '이매진아레나 상세', href: '#imaginarena' }],
  },
  {
    id: 'work-3d',
    title: '3D 화면과 로딩 속도',
    points: [
      '스노우볼 꾸미기: 빌드 시 3D 모델 자동 압축, 주제에 맞는 모델만 먼저 다운로드',
      '잔향: 향료 2,387개를 3D 지도에 배치, 문장을 입력하면 후보가 좁혀지는 과정 표현',
    ],
    stat: '3D 모델 4,058KB에서 888KB로 축소, 느린 4G 첫 로딩 22.4초에서 7.8초로 단축',
    images: [{ src: '/img/snow-og-newyear.jpg', alt: '새해 스노우볼 3D 화면', caption: '스노우볼 꾸미기의 3D 스노우볼 (디자인은 팀 디자이너 작업)' }],
    links: [
      { label: '스노우볼 상세', href: '#snowglobe' },
      { label: '잔향 상세', href: '#janhyang' },
    ],
  },
  {
    id: 'work-realtime',
    title: '실시간 연결과 서버 데이터',
    points: [
      '심해 원정대: 모든 접속자가 하나의 잠수정을 30초씩 이어 조종',
      'WebSocket(서버와 브라우저가 연결을 열어 두고 바로 주고받는 방식)으로 모든 화면 실시간 동기화',
      '스노우볼 꾸미기: 테이블 직접 접근 차단, 정해진 서버 함수만 공개, 친구 메시지는 주인만 조회',
    ],
    stat: '글자 수와 금칙어 같은 이상한 입력 22가지를 화면과 DB 양쪽에서 차단',
    images: [{ src: '/img/deep-sea-6010m.jpg', alt: '심해 원정대 게임 화면', caption: '심해 원정대. 모든 접속자가 같은 잠수정을 봅니다' }],
    links: [
      { label: '스노우볼 상세', href: '#snowglobe' },
      { label: '전체 프로젝트', href: '#projects' },
    ],
  },
  {
    id: 'work-ops',
    title: '출시하고 운영하기',
    points: [
      '이매진아레나 1인 개발, 2026.11.24 토스 미니앱 출시 후 운영 중',
      '개발, 테스트, 심사용, 실서비스 서버 4개 분리 운영',
      '출시 후 약 2주 동안 실제 플레이 47명, 대결 1,379판',
    ],
    stat: '출시 후 2주 동안 앱을 v0.3.6까지 업데이트',
    images: [{ src: '/img/imagine-thumbnail.jpg', alt: '이매진아레나 대표 이미지', caption: '이매진아레나 앱인토스 등록 이미지' }],
    links: [{ label: '이매진아레나 상세', href: '#imaginarena' }],
  },
]
