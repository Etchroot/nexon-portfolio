export const profile = {
  name: '차명근',
  role: '웹 프론트엔드 엔지니어 지원',
  applyFor: '넥슨코리아 AI본부 웹 프론트엔드 엔지니어 (인턴) 지원',
  /** 첫 화면 맨 위의 소개 세 줄. 명근님 확정 문장 그대로 */
  headline: '사용자가 직접 고쳐 쓸 수 있는 AI 화면 컴포넌트를 만듭니다.',
  introLines: ['웹 프론트엔드 개발자 차명근입니다.', '직접 만든 서비스를 출시하고 운영합니다.'],
  email: 'jjamyeong@gmail.com',
  github: 'https://github.com/Etchroot',
  pdf: '/chamyeonggeun-portfolio.pdf',
}

export const highlights = [
  {
    id: 'ai-ui',
    kicker: '생성형 AI 화면',
    title: 'AI가 만든 결과를 사용자가 고르고 고치는 화면',
    body: '글을 쓰면 AI가 카드 그림을 그리고 사용자는 후보 중에서 고릅니다. 그림의 일부만 기준에 걸리면 그 부분만 AI 이미지 편집으로 다시 그립니다. 사용자가 쓴 글은 바꾸지 않습니다.',
    caseId: 'imaginarena',
    image: '/img/imagine-create-still.jpg',
  },
  {
    id: 'design-system',
    kicker: '컴포넌트 디자인 시스템',
    title: '공용 UI 부품 34개와 디자인 규칙 자동 검사',
    body: '색과 글자 크기와 모서리를 토큰 한 곳에 모으고 다크와 라이트 두 벌을 만들었습니다. 토큰에 없는 값을 쓰면 테스트가 실패합니다.',
    stat: '공용 UI 부품 34개를 123개 파일에서 다시 씀',
    caseId: 'imaginarena',
    image: '/img/imagine-leaderboard.png',
  },
  {
    id: 'three',
    kicker: '3D 로딩 최적화',
    // \n 자리에서 줄을 바꾼다
    title: '3D 모델을 4,058KB에서 888KB로\n첫 로딩을 22.4초에서 7.8초로',
    body: '빌드할 때 3D 모델을 자동 압축하고 화면 코드보다 모델을 먼저 받게 했습니다. 느린 4G와 느린 기기 조건에서 자동 브라우저로 첫 로딩을 쟀습니다.',
    stat: '전송량 약 2.5MB에서 0.35MB',
    caseId: 'snowglobe',
    image: '/img/snow-og-newyear.jpg',
  },
] as const

export const history = {
  education: [
    '경상국립대학교 신소재공학부 고분자공학과 졸업 (2013.03 ~ 2020.02)',
  ],
  career: [
    '대한고분자 연구원 (2020.10 ~ 2023.03). 발수제를 연구하고 만들었고 품질 검수와 성분 분석을 맡았습니다. 팀에 없던 업무 지침서를 처음 만들었습니다.',
  ],
  training: [
    '원티드 AI 네이티브 커리어 캠프 (2026.10 ~ 2027.02 수료 예정)',
    '청년취업사관학교 Microsoft AI 엔지니어 과정 (2025.12 ~ 2026.03)',
    '메디치 교육센터 프로젝트 기반 VR 콘텐츠 개발 과정 (2024.09 ~ 2025.02)',
  ],
  certificates: ['AI-900 (2026.03)', '위험물산업기사 (2018.08)'],
  awards: [
    '잔향으로 MS AI 엔지니어 과정 파이널 프로젝트 최종 발표 우승 (2026.08)',
    '모두의 창업 1차 예선 선발 (2026)',
    'U300 학생 창업유망팀 본선 300팀 (2018)',
    '경남학생발명 창의력대전 팀 은상 (2019)',
  ],
}
