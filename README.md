# 차명근 포트폴리오 (넥슨 AI본부 웹 프론트엔드 엔지니어 인턴 지원)

웹 프론트엔드 개발자 차명근의 포트폴리오입니다.
첫 화면 맨 위에는 아래 소개 세 줄이 가장 큰 글씨로 있습니다.

> **사람이 고쳐 쓰는 AI 화면을 만듭니다.**
> 웹 프론트엔드 개발자 차명근입니다.
> 직접 만든 서비스를 출시하고 운영합니다.
 React와 Vite, TypeScript로 만들었습니다.
전체 프로젝트 섹션의 필터와 보기 방식은 Zustand(상태 관리 라이브러리)로 관리합니다. Zustand는 이 포트폴리오에서 처음 썼습니다.

- 웹: https://nexon-portfolio.pages.dev (Cloudflare Pages. main에 푸시하면 자동 배포)
- PDF: `public/chamyeonggeun-portfolio.pdf` (A4 12쪽, 웹과 같은 내용)
- 연락: jjamyeong@gmail.com, https://github.com/Etchroot

## 화면 구성

| 순서 | 섹션 | 내용 |
|---|---|---|
| 0 | 소개 세 줄 | 상단 바 바로 아래에 가장 큰 제목과 설명 두 줄을 둡니다 |
| 1 | 소개 배너 | 생성형 AI 화면과 디자인 시스템, 3D 로딩 세 가지 강점이 6초마다 넘어갑니다. 마우스를 올리거나 움직임 줄이기 설정이면 멈춥니다 |
| 2 | 하는 일 | 생성형 AI 화면과 디자인 시스템, 3D 로딩, 실시간 연결, 출시와 운영 다섯 가지를 제목과 화면과 대표 숫자로 보여 줍니다. 링크를 누르면 해당 상세로 갑니다 |
| 3~5 | 상세 | 이매진아레나와 스노우볼 꾸미기, 잔향을 캠프 케이스 형식 6단계로 씁니다 |
| 6 | 전체 프로젝트 | 기술 태그 필터와 격자/목록 전환. 상태는 Zustand 스토어에 두고 주소창에도 남깁니다 |
| 7 | 이력과 연락 | 이메일과 GitHub |

`/print`는 PDF용 A4 화면입니다. 종이에서는 클릭과 영상을 쓸 수 없으니 캡처와 전후 숫자를 넣고 주소는 글자로 적었습니다.

## 실행

```bash
npm install
npm run dev        # 개발 서버
npm test           # 필터 스토어 테스트 (Vitest)
npm run build      # 타입 검사와 빌드
npx vite preview --port 4173
node scripts/shots.mjs http://localhost:4173 docs/screenshots after   # 1440px, 390px 스크린샷
node scripts/pdf.mjs http://localhost:4173 public/chamyeonggeun-portfolio.pdf
node scripts/orphans.mjs      # 마지막 줄에 어절 하나만 남은 곳 찾기
node scripts/pdf-check.mjs    # PDF 쪽마다 넘침 재기
```

Cloudflare Pages 설정: 빌드 명령 `npm run build`, 출력 폴더 `dist`. `public/_redirects`가 `/print` 같은 주소를 앱으로 보냅니다.

## 폴더

```
src/content/    글과 숫자 (사실자료 기준). 화면 코드와 분리
src/store/      Zustand 필터 스토어와 테스트
src/components/ 공용 부품(ui)과 섹션
src/pages/      첫 화면, 인쇄용 화면, 없는 주소 안내
scripts/        스크린샷, PDF, 캡처 자동화
docs/           스크린샷, 위임 로그, 화면 수정 기록, 확인 필요 목록
prompts/        주요 프롬프트 기록
```

## 디자인 규칙

- 색과 글자 크기, 여백은 `src/index.css`의 토큰만 씁니다.
- 한글은 어절 단위로 줄을 바꿉니다. 제목은 줄 길이를 고르게 맞춥니다.
- 넥슨 홈페이지에서는 분위기와 배치만 참고했습니다. 흰 상단 바와 대표 배너 아래의 탭, 카드 줄 옆의 프로필 상자, OPEN 배지와 해시태그 필터가 그것입니다. 넥슨 로고와 게임 이미지, 문구, 전용 글꼴은 쓰지 않았습니다. 글꼴은 무료 글꼴 Pretendard입니다.
- 이미지는 모두 제 프로젝트 화면입니다. 스노우볼 화면의 디자인은 같은 팀 디자이너의 작업이라 캡션에 밝혔습니다.

## AI 사용 지도

| 부분 | 만든 도구 | 쓴 프롬프트와 스킬 | 사람이 결정한 것 |
|---|---|---|---|
| 구성과 소개 강조점 | Claude | 직무 분석과 구성안 (`prompts/`) | 강조점 3개와 하는 일 다섯 가지 구성, 넥슨 톤 참고 범위, 넣을 본인 정보 |
| 화면 코드 | Claude Code | `prompts/01_넥슨포트폴리오_구현.md` | 계획 승인, Zustand 사용, 노션 캡처 사용 |
| 글 | Claude Code | 사실자료와 노션만 쓰기, 없으면 확인 필요 | 한 줄 소개 2안, 잔향 팀 인원 |
| 확인 | Playwright | 1440px, 390px 스크린샷, PDF 쪽 넘침 측정 | 최종 확인과 제출 |
