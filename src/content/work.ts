import type { WorkItem } from './types'

export const workIntro = {
  title: '만들면서 해 온 일',
  lead: '여러 프로젝트에서 직접 해 온 일을 다섯 가지로 묶었습니다. 자세한 과정은 아래 프로젝트 상세에 있습니다.',
}

export const workItems: WorkItem[] = [
  {
    id: 'work-ai',
    title: '생성형 AI 결과를 사용자가 고르고 고치는 화면',
    body:
      'AI가 쓴 글과 그린 그림을 그대로 내보내지 않고 사용자가 고르고 고칠 수 있게 했습니다. 기준에 걸린 글은 AI가 문제 표현만 고친 수정안을 내고 바뀐 곳을 표시해 사용자가 승인합니다. 그림은 후보 중에서 고르고 작은 부분만 걸리면 그 부분만 AI 이미지 편집으로 다시 그립니다.',
    stat: '사용자가 직접 고친 것을 보고 거절된 항목만 고치는 팝업을 더했습니다.',
    images: [
      { src: '/img/imagine-revision-approve.jpg', alt: '이매진아레나 외형 수정안 확인 화면', caption: 'AI가 고친 곳을 표시하고 사용자가 그대로 그릴지 직접 고칠지 고르는 화면입니다.', portrait: true },
      { src: '/img/imagine-card-preview.jpg', alt: '이매진아레나 그림이 준비된 화면', caption: '그림이 준비된 화면입니다. 아래 후보 칸에서 그림을 고릅니다.', portrait: true },
    ],
    links: [{ label: '이매진아레나 상세', href: '#imaginarena' }],
  },
  {
    id: 'work-design',
    title: '여러 화면을 같은 모양으로 묶는 디자인 시스템',
    body:
      '색과 글자 크기와 모서리를 토큰 한 곳에 모으고 다크와 라이트 두 벌을 만들었습니다. 공용 UI 부품 34개를 만들어 123개 파일에서 다시 썼습니다. 토큰에 없는 값을 쓰면 테스트가 실패해서 규칙이 깨지지 않습니다.',
    stat: '버튼 하나를 87개 파일에서 같은 부품으로 써서 화면마다 모양과 동작이 같습니다.',
    images: [{ src: '/img/imagine-leaderboard.png', alt: '이매진아레나 순위표 화면', caption: '공용 부품과 토큰으로 만든 순위표 화면', portrait: true }],
    links: [{ label: '이매진아레나 상세', href: '#imaginarena' }],
  },
  {
    id: 'work-3d',
    title: '3D 화면과 로딩 속도',
    body:
      '스노우볼 꾸미기에서 빌드할 때 3D 모델을 자동 압축하고 주제에 맞는 모델만 먼저 받게 했습니다. 잔향에서는 향료 2,387개를 3D 지도에 놓고 문장을 입력하면 후보가 좁혀지는 과정을 보여 줬습니다.',
    stat: '3D 모델을 4,058KB에서 888KB로 줄여 느린 4G 첫 로딩을 22.4초에서 7.8초로 줄였습니다.',
    images: [{ src: '/img/snow-og-newyear.jpg', alt: '새해 스노우볼 3D 화면', caption: '스노우볼 꾸미기의 3D 스노우볼 (디자인은 팀 디자이너 작업)' }],
    links: [
      { label: '스노우볼 상세', href: '#snowglobe' },
      { label: '잔향 상세', href: '#janhyang' },
    ],
  },
  {
    id: 'work-realtime',
    title: '실시간 연결과 서버 데이터',
    body:
      '심해 원정대에서는 모든 접속자가 하나의 잠수정을 30초씩 이어 조종합니다. WebSocket(서버와 브라우저가 연결을 열어 두고 바로 주고받는 방식)으로 모든 화면을 실시간으로 맞췄습니다. 스노우볼 꾸미기에서는 테이블 직접 접근을 막고 정해진 서버 함수만 열어 친구 메시지는 주인만 읽게 했습니다.',
    stat: '글자 수와 금칙어 같은 이상한 입력 22가지를 화면과 DB 양쪽에서 막았습니다.',
    images: [{ src: '/img/deep-sea-6010m.jpg', alt: '심해 원정대 게임 화면', caption: '심해 원정대. 모든 접속자가 같은 잠수정을 봅니다' }],
    links: [
      { label: '스노우볼 상세', href: '#snowglobe' },
      { label: '전체 프로젝트', href: '#projects' },
    ],
  },
  {
    id: 'work-ops',
    title: '출시하고 운영하기',
    body:
      '이매진아레나를 혼자 만들어 2026.11.24 토스 미니앱으로 출시했고 지금도 운영합니다. 개발과 테스트와 심사용과 실서비스 서버 4개를 나눠 운영합니다. 출시 후 약 2주 동안 실제 플레이 47명이 대결 1,379판을 했습니다.',
    stat: '출시 후 2주 동안 앱을 v0.3.6까지 업데이트했습니다.',
    images: [{ src: '/img/imagine-thumbnail.jpg', alt: '이매진아레나 대표 이미지', caption: '이매진아레나 앱인토스 등록 이미지' }],
    links: [{ label: '이매진아레나 상세', href: '#imaginarena' }],
  },
]
