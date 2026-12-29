# OVERLOAD Web

OVERLOAD 운동 관리 앱을 소개하고 사용 방법을 안내하는 한국어 정적 웹사이트입니다. 앱의 세션이나 운동 데이터를 읽지 않습니다. 저장소 하나에서 설치와 빌드가 끝나며 브라우저에서 별도 앱 런타임이나 Service Worker를 실행하지 않습니다.

## 시작하기

검증 환경은 Windows, Node.js 24.13.0, npm 11.6.2입니다. Astro 7.5.3과 TypeScript 6.0.3을 사용합니다. `@astrojs/check` 0.9.12의 TypeScript 지원 범위에 맞춰 6.x를 사용합니다. 새 환경에서는 잠금 파일로 설치합니다.

```sh
npm ci
npm run dev
```

[PC 개발 서버](http://127.0.0.1:4321/)에서 확인합니다. PowerShell 실행 정책으로 npm.ps1을 실행할 수 없으면 같은 명령을 `npm.cmd`로 실행합니다.

| 명령 | 용도 |
| --- | --- |
| `npm run check` | Astro 페이지와 컴포넌트, TypeScript 진단 |
| `npm run build` | 정적 페이지와 자산을 `dist/`에 생성 |
| `npm run preview` | 마지막 빌드를 [로컬 4322](http://127.0.0.1:4322/)에서 확인 |

모바일 검수 시에는 빌드 후 로컬 preview 대신 `npm run preview -- --host <PC의 사설 IPv4>`를 실행합니다. 예시의 꺾쇠를 포함한 부분을 실제 주소로 바꿉니다. 같은 Wi-Fi에서 해당 PC의 사설 IP와 포트 4322를 HTTP로 엽니다. 사설망 수신이 허용되어야 하며 검수 서버를 외부에 공개하지 않습니다. 터미널에서 직접 실행했다면 Ctrl+C로 종료합니다. 개발 포트와 검수 포트가 사용 중이면 먼저 소유 프로세스를 확인합니다.

## 구조와 편집 위치

| 경로 | 역할 |
| --- | --- |
| `src/pages/` | 홈, 가이드, 약관, 개인정보 처리방침, 라이선스 페이지 |
| `src/layouts/Page.astro` | 한국어 문서, 기본 SEO, 아이콘, 폰트, 헤더와 푸터 |
| `src/layouts/Document.astro` | 문서 제목, 현재 위치, 본문 조판 |
| `src/components/` | Header, Footer, `home/`의 소개 섹션과 기능 시연, `ui/`의 워드마크와 버튼 링크 |
| `src/content/guide/` | 카테고리, 주제, 팁과 검색어(`catalog.md`), 기기별 설치 안내(`install.md`) |
| `src/styles/global.css` | Onyx 색상, 글꼴, 여백, Safe Area, 포커스, 동작 정책 |
| `src/config/site.ts` | 브랜드명, 공식 앱 주소, 문의 이메일 |
| `public/` | 브랜드, 앱 이미지, 파비콘, 자체 호스팅 폰트와 라이선스 |
| [자산 관리](docs/assets.md) | 원본 경로, 라이선스, 교체 기준 |

페이지는 디렉터리별 `index.html`로 생성됩니다. 내부 링크는 `/guide/`처럼 끝에 슬래시를 씁니다. Astro 개발·검수 환경에서는 슬래시 없이도 접근할 수 있습니다. 운영 호스트를 정할 때 디렉터리 인덱스와 주소 정규화를 확인합니다.

가이드 메인과 탐색은 `src/pages/guide.astro`와 `src/components/guide/`에서 관리합니다. 전체 팁은 `catalog.md` 순서를 따릅니다. 대표 카드의 순서와 시연은 `Featured.astro`의 `demos`에서 정하고 제목과 `caption`은 같은 ID의 팁에서 가져옵니다. 팁의 `topic`은 관련 주제의 고유 ID를 가리킵니다. 검색은 같은 데이터에서 생성한 링크를 브라우저에서 필터링합니다. 설치 링크의 `#install` 식별자와 `install.md`의 기기별 구역을 유지합니다.

대표 카드의 공통 화면과 재생 버튼은 `TipDemo.astro`에 있습니다. 요일 교환·종목 이동·세트 정정은 `tip-playback.ts`에서 선택 상태와 화면 노출, 모달, 동작 줄이기를 확인하고 각 `*Tip.astro`에서 시간에 맞춰 표시합니다. 종목 정보와 저장 상태는 정적인 예시입니다.

사용 팁 14개는 `Library.astro`에서 `TipDetail.astro`에 시각 자료를 넣어 표시합니다. `catalog.md`의 `steps`와 `result`는 모달과 검색 색인이 함께 사용합니다. 적용 범위를 나누려면 결과를 항목명과 설명의 쌍으로 작성합니다. 현재 상세 페이지와 같은 주소의 관련 링크는 생략합니다.

요일 교환·종목 이동·세트 정정은 대표 카드와 모달에서 같은 시연을 사용합니다. `expanded`로 모달용 레이아웃을 선택하고 각 인스턴스 안에서만 표시값을 갱신합니다. 모달을 열면 배경 카드를 멈추고 닫으면 기존 재생 상태를 복원합니다. 나머지는 정적 화면이나 상태 비교 예시입니다. JavaScript를 끄면 본문에서 시연 결과와 설명을 볼 수 있습니다.

가이드는 팁 14개와 6개 카테고리의 주제 17개를 제공합니다. `#tips`, `#tip-{id}`, `#category-{id}`로 직접 진입할 수 있습니다. `catalog.md`에서 `url`이 있는 주제는 카테고리, 팁, 검색 결과에서 해당 페이지로 연결됩니다. 준비 중인 주제의 `#topic-{id}`는 목록 안에서 해당 행을 강조합니다. 검색용 복합 표현은 `keywords`에 어절을 붙여 찾을 수 있는 순서로 적습니다.

WORK 06-B-02의 첫 상세 페이지는 `/guide/routine/schedule/`입니다. `src/content/guide/schedule.md`에서 설명, 목차, 질문, 날짜 예시를 관리하고 `src/pages/guide/routine/schedule.astro`에서 본문 순서를 정합니다. `GuideArticle`과 `GuideSection`은 목차와 구역 ID를 공유합니다. `#swap`, `#weeks`, `#setup`, `#restart`로 직접 이동할 수 있습니다. `GuideFigure`는 캡션과 조작부를 선택적으로 받습니다. 일정 전용 예시와 시연은 `src/components/guide/schedule/`에서 관리합니다.

같은 구조로 `/guide/routine/today/`와 `/guide/routine/share/`를 관리합니다. 본문과 예시 설명은 `today.md`, `share.md`에 두고 앱 화면 예시는 `src/components/guide/routine/`에서 관리합니다. 오늘의 루틴 선택 전후는 라디오 버튼으로 비교합니다. 파일을 가져온 뒤 오늘의 운동을 고르는 경로와 요일 교환 경로는 해당 가이드의 본문 구역으로 연결합니다.

운동 수행 가이드는 `/guide/workout/exercises/`, `/guide/workout/time/`, `/guide/workout/cardio/`입니다. 같은 이름의 Markdown에서 목차와 설명, 단계별 문구를 관리합니다. `src/components/guide/workout/Walkthrough.astro`는 단계 버튼과 좌우 방향키를 지원합니다. 종목 이동 예시에서만 화면을 좌우로 밀 수 있습니다.

중량과 기구 관리 가이드는 `/guide/weight/equipment/`, `/guide/weight/approval/`, `/guide/weight/advice/`입니다. `src/components/guide/weight/`에서 앱 화면과 추천 예시를 관리합니다. 추천 예시는 60kg 원판식 8~10회 3세트로 고정한 설명용 계산입니다. 기준을 바꾸면 `advice.md`의 예시와 `AdviceExample.astro`의 판정을 함께 확인합니다.

운동 기록과 분석 가이드는 `/guide/records/volume/`, `/guide/records/growth/`, `/guide/records/correction/`입니다. 같은 이름의 Markdown에서 설명을 관리합니다. `src/components/guide/records/`의 주간 달성률, 운동량 추이, 겹친 승인 기록, 정정 단계는 각각 독립된 예시입니다. 수치를 바꿀 때는 본문과 단계 설명, 접근성 레이블도 함께 확인합니다.

디로딩 가이드는 `/guide/deload/eligibility/`, `/guide/deload/intensity/`, `/guide/deload/return/`입니다. 같은 이름의 Markdown과 `src/components/guide/deload/`에서 관리합니다. 추천 주수와 당일 시작 자격을 구분합니다. 중량 적용률 예시는 원판식 60kg 한 종목에 한정하며, 기간 예시는 12월 7일을 1일차로 계산합니다.

운동 기록 보호 가이드는 `/guide/protection/offline/`과 `/guide/protection/handoff/`입니다. 같은 이름의 Markdown과 `src/components/guide/protection/`에서 관리합니다. 자동 저장 예시에서는 첫 세트 뒤에 연결이 끊기고 재연결 후 총 3세트가 전송됩니다. 저장 상태 확인과 기기 인계 예시에서는 두 세트만 완료하고 세 번째 세트에 9회를 입력해 둡니다. 기기 변경 후에는 이전 운동의 8회가 다시 표시됩니다.

### 상세 가이드 작성 원칙

- 자동으로 처리되는 기능은 사용자가 무엇을 계속할 수 있고 어떤 결과가 남는지 먼저 설명합니다. 선택적인 상태 확인과 직접 조치가 필요한 경우를 구분합니다.
- 시연은 조작 방법부터 실제 변화와 최종 결과까지 보여 줍니다. 결과를 알아볼 수 있도록 충분히 표시하고 재생이 끝나도 마지막 상태를 유지합니다.
- 검색은 빌드할 때 `search-index.ts`가 주제 ID와 같은 이름의 Markdown에서 구역 제목·목차·앱 경로·질문을 읽습니다. 본문과 답변은 색인하지 않습니다. 해당 구역으로 연결할 메뉴명과 유사 표현은 구역의 `aliases` 배열에, 글 전체 검색어는 `catalog.md`의 `keywords`에 적습니다.
- 구역 링크는 `#구역ID`, 질문은 `#구역ID-faq-번호`(1부터 시작)입니다. 질문 순서를 바꾸면 번호도 바뀌므로 함께 확인합니다. 원문과 붙여 쓴 검색어로 도착 위치와 뒤로가기를 확인합니다.

## 연결 및 콘텐츠 정책

1. 주소 확정 전에는 `src/config/site.ts`의 `appUrl`을 `null`, `appLinksEnabled`를 `false`로 둡니다. 승인된 HTTPS 도메인 루트만 입력합니다. 포트, 인증 정보, 경로, 쿼리와 해시를 제외합니다. 검수 주소를 입력하지 않습니다.
2. DNS 등록 후에도 공개 승인 전에는 `false`를 유지합니다. `npm run build` 후 홈페이지와 가이드에 앱 링크나 QR이 없고 `dist/`에 앱 주소가 없는지 확인합니다. 이 설정은 앱 자체의 직접 접근 권한에 영향을 주지 않습니다.
3. 공개 승인 후에만 `true`로 바꾸고 다시 빌드합니다. 미리보기에서 모바일 앱 링크의 목적지와 PC 하단·안내창의 QR을 대조합니다. 빌드 시 qrcode-generator로 두 위치에서 공유하는 SVG 한 개를 생성합니다. PC에서 계속하기를 선택하면 해당 탭의 세션에만 선택을 저장합니다.
4. 공개 전 연결 검수는 저장소 밖 복사본에서만 진행합니다. 별도 폴더에 소스와 빌드 설정, 잠금 파일을 복사한 뒤 `npm ci`를 실행합니다. 복사본에만 검수용 HTTPS 루트와 공개 설정을 적용하고 `npm run build` 후 `npx --no-install astro preview --host 127.0.0.1 --port 4323`으로 엽니다. 검수용 외부 요청은 브라우저 테스트에서 가로챕니다.

- `contactEmail`은 확정 전까지 `null`로 유지합니다.
- 앱 열기는 앱 루트로만 이동합니다. 로그인과 공동 DEMO는 앱의 기존 진입 화면에서 처리합니다. 소개 웹에 인증 요청, DEMO 전용 주소, 설치 프롬프트를 추가하지 않습니다. 문의는 `mailto:`로 연결합니다.
- 공식 웹 도메인이 정해지기 전에는 절대 주소를 요구하는 canonical·공유 URL을 생성하지 않습니다.

## WORK 05-E 범위

`/`에서 첫 소개, 운동 전·중·후 흐름, 핵심 기능 4종, 주요 특징 6종, 앱 설치 안내를 제공합니다. `/guide/`는 설치 안내와 사용 가이드, `/licenses/`는 라이선스 원문 링크를 제공합니다. `/terms/`와 `/privacy/`는 공식 본문이 확정될 때까지 준비 안내만 표시하고 검색 색인을 제외합니다.

설치 안내는 기기 버튼으로 전환하며 스크립트 없이도 모든 단계를 읽을 수 있습니다. 공개된 앱 링크는 스크립트가 없을 때 일반 링크로 이동합니다. `src/components/home/demo.ts`에 운동 사례가 모여 있습니다. `HomePreview.astro`와 기능별 `*Demo.astro`는 이 데이터로 화면을 구성합니다. 탭과 스와이프는 `features.ts`, 화면 노출과 재생 시간은 `playback.ts`에서 처리합니다. 선택한 카드가 45% 이상 보이는 동안 한 번 재생한 뒤 결과를 유지합니다. 화면을 벗어나면 일시 정지하고 탭을 전환하면 이전 재생을 종료합니다. 동작 줄이기에서는 두 번째 주간 일정, 벤치 프레스 3세트 완료, 8주 그래프, 디로딩 적용 상태를 보여 줍니다. 각 카드의 대체 설명에서 전환 전후를 확인할 수 있습니다. 상세 사용 가이드는 WORK 06에서 다룹니다.

## 수동 확인

1. 모든 경로를 직접 열고 헤더, 푸터, 본문 건너뛰기와 설치 안내를 키보드 및 터치로 확인합니다.
2. 320·393·768·1440px, 가로 화면, 글자 확대에서 넘침과 조작 영역을 확인합니다. iPhone Safari에서 주소창이 접힐 때 이미지와 제목이 움직이지 않는지 확인합니다.
3. 브라우저 콘솔 및 네트워크에서 글꼴과 이미지, 라이선스 파일의 로딩을 점검합니다. 미설정 상태에서 운영 링크와 인증 요청이 없어야 합니다.
4. `/#features`에서 좌우 방향키와 Home·End, 터치 및 빠른 연속 선택으로 네 기능을 전환합니다. 설명과 이미지가 맞는지, 페이지 높이와 스크롤이 유지되는지 확인합니다.
5. 주 5일 PPL 루틴과 등 우선 3분할 루틴의 순환, 월·화·수 수행 표시와 날짜, 두 번째 세트의 휴식과 세 번째 완료 후 다음 종목 준비, 7·8주의 감소·증가와 디로딩 시작 확정 후 0/2를 확인합니다. 시연 중 일시 정지·이어서 재생, 화면 이탈과 복귀, 완료 후 다시 재생과 동작 줄이기를 확인합니다.
