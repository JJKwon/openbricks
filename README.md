# OPENBRICKS 메인 페이지 프로토타입

오픈브릭스 회사 홈페이지 메인 리뉴얼을 위한 인터랙션 프로토타입입니다.
디자인은 피그마에서, 퍼블리싱은 바이브 코딩으로 만들고, 최종 구현은 퍼블리셔에게 전달합니다.

## 현재 상태

**1단계: 현재 사이트 메인 첫 화면 재현** (2026-12-09)

- 첫 화면 로딩 연출 (참고: sula.ink): 흰 배경에 심볼이 위에서 아래로 채워지듯 나타남 → 블록 색 위로 빛이 지나감 → 심볼이 그대로 커지며 사라지고, 흰 배경도 걷히며 메인이 드러남
- 헤더 GNB: 1단 메뉴에 마우스를 올리면 하위 메뉴판이 펼쳐짐
- 인트로 문구 애니메이션: 제목이 왼쪽부터 드러나고, 슬로건과 소개 문구가 차례로 떠오름
- 모바일, 태블릿(1280px 이하): 메뉴 버튼으로 전체 메뉴 열기
- **프로토타입이라 링크를 눌러도 다른 페이지로 이동하지 않음** (실제 주소는 코드에 그대로 남겨둠)

## 미리보기

- 내 컴퓨터: `index.html` 파일을 더블클릭하면 브라우저에서 바로 열림
- 온라인: GitHub Pages 설정 후 주소가 생기면 여기에 기록

## 폴더 구조

```
openbricks/
├── index.html          메인 페이지
├── css/
│   ├── common.css      공통 (초기화, 레이아웃, 헤더 GNB, 퀵 버튼)
│   ├── main.css        메인 첫 화면 (인트로 애니메이션)
│   └── intro-loader.css 첫 화면 로딩 연출 (심볼 등장, 빛, 메인 드러내기)
├── js/
│   ├── common.js       헤더 메뉴 동작, 퀵 버튼, 링크 이동 막기
│   └── intro-loader.js 로딩 연출 순서와 시간
└── images/
    └── common/         로고, 심볼, 퀵 버튼 아이콘 (SVG)
```

## 직접 만져볼 수 있는 곳

| 바꾸고 싶은 것 | 파일 | 위치 |
|---|---|---|
| 포인트 색, 배경 그라데이션, 헤더 높이 | css/common.css | 맨 위 `:root` |
| 제목이 드러나는 속도, 시작 시간 | css/main.css | `.tit .text` 의 `animation` |
| 슬로건, 소개 문구 등장 시간 | css/main.css | `animation-delay` |
| 메뉴판이 닫히는 시간 | js/common.js | 맨 위 `MENU_CLOSE_DELAY` |
| 로딩 연출 시간 (등장, 빛, 커지기) | js/intro-loader.js | 맨 위 `IN_TIME`, `FLOW_TIME`, `ZOOM_TIME` |
| 심볼 크기, 커지는 배율 | css/intro-loader.css | 맨 위 `--loader-logo-width`, `--loader-zoom-scale` |
| 빛 띠 밝기 | css/intro-loader.css | `.logoFlow` 의 rgba 투명도 숫자 |

## 사용 기술

- HTML, CSS, JavaScript (프레임워크 없음)
- 폰트: Montserrat(영문), Pretendard(한글)
- 원본 출처: openbricks.kr 2026-12-09 저장본의 style.css, app.css, common.bundle.js

## 작업 규칙

- 원본 소스(영상, 이미지 원본)는 올리지 않고 웹용 변환본만 올림 (`.gitignore` 참고)
- 웹에 올라가는 파일 이름은 영문 소문자와 하이픈만 사용 (예: `hero-bg.mp4`)
