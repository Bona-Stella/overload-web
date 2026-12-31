# 브랜드와 화면 자산

초기 기준은 PWA 리비전 `1d62842`의 Visual Theme Spec v0.9, UI Decision Log v0.9, 브랜드 자산 문서입니다. 아래 경로는 출처 기록입니다. 필요한 파일은 웹 저장소에 독립된 복사본으로 보관합니다.

| 웹 경로 | 원본 |
| --- | --- |
| `public/brand/wordmark.png` | PWA `src/assets/OVERLOAD_white_transparent_4x.png` |
| `public/brand/symbol.png` | PWA `docs/product/assets/branding/logo-transparent.png` |
| `public/brand/icon-512.png`, `apple-touch-icon.png`, `favicon-32.png` 및 `public/favicon.ico` | PWA `public/icons/official-v1/`의 동일 파일명 |
| `public/brand/symbol.svg` | 공식 투명 PNG의 내부·외부 알파 경계를 따라 만든 웹용 벡터. 동일한 1024×1024 뷰박스 및 Electric Blue |
| `public/fonts/PretendardVariable.woff2` | PWA `src/assets/PretendardVariable.woff2` |
| `public/licenses/Pretendard-OFL.txt` | PWA `public/licenses/Pretendard-OFL.txt` |
| `public/licenses/Astro-MIT.txt` | 설치한 Astro 패키지의 `LICENSE` 전체 |
| `public/licenses/qrcode-generator-MIT.txt` | 빌드용 qrcode-generator 2.0.4의 [배포 리비전 LICENSE](https://raw.githubusercontent.com/kazuhikoarase/qrcode-generator/83b7e8fe3fddd3b0368dbafd6ce56995bd25e3c8/LICENSE) 전체 |

## 교체 기준

- 워드마크는 가로세로 비율과 투명도를 유지합니다. Electric Blue O 심벌과 검은 바탕의 앱 아이콘은 용도를 구분합니다. 로고와 화면 자료는 오픈소스 소프트웨어 고지와 별도로 관리합니다.
- 홈 목업과 네 시연은 웹 전용 정적 마크업을 사용합니다. 앱 화면 PNG, PWA 런타임, 인증·API·저장소 접근은 필요하지 않습니다. 기존 검수 PNG를 공개 폴더에 넣지 않습니다. 이전 커밋에 있는 원본은 Git 이력에 남습니다.
- `src/components/home/demo.ts`에서 운동 사례를 바꿉니다. 표준 종목명과 주동근은 카탈로그 기준입니다. 인클라인 프레스의 장비는 덤벨로 표시합니다. 첫 주 월요일은 마지막 승인 중량 스냅샷과 같은 날짜입니다. 주 5일 PPL 루틴의 월·화·수는 PUSH·PULL·LEGS이며 각각 완료·부분 달성·미수행을 표시합니다. 등 우선 3분할 루틴은 PULL로 시작합니다. UTC 달력 연산으로 3주차의 연도 변경까지 처리합니다. 홈 누적 주수와 표시 비율은 gauge에서 함께 계산합니다.
- 운동 수행값과 공식 승인 중량은 별도 값입니다. 두 번째 세트를 마친 뒤 휴식을 일찍 종료하고, 마지막 세트 후에는 다음 종목의 준비 화면으로 이동합니다. 승인 중량은 주별 스냅샷 8개를 같은 간격으로 배치합니다. 변동 없는 주를 새 승인 사건으로 집계하지 않습니다. 그래프 좌표와 증감량은 동일한 배열에서 계산합니다. 그래프는 각 주차에서 수평 접선을 갖는 곡선으로 연결합니다. 주차 수를 바꾸면 playback.ts에서 마지막 감량과 회복 구간의 도착 시각도 확인합니다. 디로딩은 DL-40·42·43의 원판 운동 예시로, 일반 루틴과 승인 중량을 변경하지 않습니다.
- 화면 표현은 PWA의 WelcomeScreen, WeekDateGrid, PresetControls, WeightFocus, Growth, DeloadMiniature와 테마를 참고했습니다. 홈 내비게이션과 달 아이콘은 PWA의 navigation 및 thick_white_crescent_moon 경로를 사용합니다. 앱을 바꿀 때 웹의 숫자·단위·시연 순서·대체 설명도 대조합니다.
- 주간 일정 가이드는 PWA `1d62842`의 RoutineCards, PresetControls, WeekDateGrid, PresetOrderEditor를 참고해 웹 전용 HTML·CSS·SVG로 그렸습니다. 손 모양과 점선, 강조 테두리는 조작 설명용입니다. 순환 예시의 2026년 12월 2일은 수요일이며 이후 두 월요일은 7일과 14일입니다. 설정 화면의 예시 일정과 교환 시연의 요일 배정도 함께 대조합니다.
- 오늘의 루틴 선택과 복원·공유 가이드는 PWA `1d62842`의 HomePanel, RoutineForm, RoutineFileSettings를 참고한 웹 전용 예시입니다. 월요일의 상체 운동과 화요일의 하체 운동은 각 두 종목입니다. 파일 예시는 기구 세팅 메모를 끄고 상체 운동 한 개만 내보낸 경우입니다. 앱 연동이나 실제 파일 처리는 하지 않습니다.
- 운동 수행 예시는 PWA `1d62842`의 WeightFocus, WorkoutDialogs, WorkoutFrame, RestSettings, WorkoutSummary, CardioFocus를 참고한 웹 전용 화면입니다. 휴식 구간은 workout-settings의 기본값이며 유산소 예시의 실제 평균 속도는 시속 6km, 활동 시간은 30분입니다. 판정 설명은 서버 `fbadd0f`의 InitialPlanCompletion과 WorkoutAssessment를 함께 확인합니다.
- 중량과 기구 관리 예시는 PWA `1d62842`의 WeightFocus, EquipmentFields, CombinationMemo, WorkoutDialogs, ApprovalControls, WeightReview를 참고했습니다. A사와 B사는 조합 구분용 가상 제조사입니다. 서버 `fbadd0f`의 WorkoutAssessment, WorkoutReviewService 기준으로 일반 원판식 60kg과 어시스트 30kg의 추천 방향과 변화량을 대조합니다.
- 운동 기록과 분석 예시는 PWA `1d62842`의 StatisticsPanel, ActivityTrendPanel, GrowthPanel, MuscleAnalysis, WorkoutSummary, RecordCorrection과 RecordChangeHistory를 참고했습니다. 서버 `fbadd0f`의 PlanningCalculator, InitialPlanCompletion, ClassifiedSets와 WorkoutRecordService 기준으로 달성률과 근육별 세트 수, 정정 영향을 대조했습니다. 그래프와 정정 화면은 가상 기록을 사용합니다.
- 디로딩 예시는 PWA `1d62842`의 HomeTrainingHeader, DeloadDetail, DeloadPlanning, DeloadPreview, DeloadAnalysisSettings, DeloadLifecycle과 WorkoutWorkspace를 참고했습니다. 서버 `fbadd0f`의 DeloadWeeklyPolicy, DeloadPeriodRepository, DeloadPlanGenerator, DeloadTemporaryPlans, DeloadPeriodLifecycle과 대조했습니다. 기록 탭은 현재 선택한 일반·디로딩 보기의 조회 범위를 따릅니다. 예시에서 적용률을 바꿔도 계정 설정에는 저장하지 않습니다.
- 운동 기록 보호 예시는 PWA `1d62842`의 WorkoutFrame, WorkoutSaveLabel, LocalWorkoutFlow, LocalWorkoutScreen, workout-local/controller.ts, sync.ts, sync-state.ts, HomePanel, WorkoutHandoff와 서버 `fbadd0f`의 WorkoutSession, WorkoutSessionService, WorkoutSnapshotService를 참고했습니다. 자동 저장 예시 아래의 기기·서버별 세트 수는 가이드용 비교 표시입니다. 앱 복귀와 재연결 시의 자동 전송을 설명하며 실제 인증, 기기 저장소 접근, 기록 전송은 하지 않습니다.
- 사용 가이드 대표 카드의 손 모양은 요일 교환 상세 시연에서 가져왔습니다. PWA `1d62842`의 ExerciseSwipe, WeightFocus, LocalWorkoutFlow, WorkoutTitleAction, PublicCatalog와 WorkoutSaveLabel을 참고했습니다. 저장 상태의 아이콘은 `src/components/icons/feedback.tsx`의 offline·check 경로, 색은 앱 테마의 status-warning·status-done입니다. 대표 카드와 사용 팁 모달에서 세트 횟수를 10회에서 12회로 고칩니다. 취소 확인과 다시 완료를 모두 표시하고, 종목 이동 전후에는 각 종목의 완료 세트 수를 유지합니다.
- Pretendard Variable 1.3.9는 SIL Open Font License 1.1입니다. 저작권, Reserved Font Name 및 라이선스 원문을 글꼴과 함께 보존합니다. 글꼴을 바꾸면 `Page.astro`의 preload, @font-face, document.fonts.load와 `global.css`의 글꼴 목록을 함께 점검합니다.
- 첫 화면에서는 글꼴 준비를 최대 1.5초 기다립니다. 실패하거나 제한 시간을 넘기면 해당 문서를 떠날 때까지 시스템 글꼴을 유지합니다. 이때 늦게 도착한 글꼴로 본문을 다시 배치하지 않습니다. 스크립트가 꺼져 있으면 브라우저의 font-display 정책을 따릅니다.
- Astro 업데이트 시 배포본의 라이선스와 추가 고지를 대조합니다. 라이선스 파일의 경로를 변경하면 `/licenses/`에서 원문이 열리는지 확인합니다.
- 사용 팁 모달은 PWA `1d62842`의 RoutineCards, HomePanel, RoutineForm, EquipmentFields, ActivityTrendChart, GrowthPanel, HomeTrainingHeader를 참고했습니다. AppTip의 하단 메뉴와 제조사 설정 경로는 앱의 `components/icons/navigation.tsx`에 정의된 SVG입니다. 예시 루틴·제조사·운동량은 가상 값입니다. 성장 예시의 두 루틴은 같은 종목의 서로 다른 배치이며 12월 16일 18시의 승인 시각과 65kg이 일치합니다.

## WEB UPDATE 01-D 동기화 기준

QuickTip은 TipDemo의 확장 레이아웃에서 조작 위치와 결과를 정적으로 비교합니다. PWA 0c3ddfe의 RoutineDetail·RoutineCards, HomePanel, GrowthPanel, WorkoutFrame, KeptWorkouts와 SERVER 20e9c3c의 PlanningCalculator·GrowthRepository를 대조합니다. 예시 날짜와 중량은 설명용입니다. 성장 그래프는 채운 점과 빈 점을 구분하고 확대 시 날짜 눈금을 생략해도 첫 기록과 승인 중량을 글로 남깁니다. 외부 자산이나 애니메이션을 추가하지 않습니다.

## WEB UPDATE 01-C 동기화 기준

대표 팁은 같은 크기의 두 카드를 250ms 동안 수평 이동합니다. 이동 중에는 내부 시연의 현재 장면을 유지하며, 이동이 끝난 뒤 선택 카드의 시연만 시작합니다. 동작 줄이기에서는 위치를 즉시 바꿉니다. 정적 팁 두 개와 전체 팁 모달은 각각 기존 표현과 재생 상태를 유지합니다.

운동 취소·종료와 데모·회원 비교는 기존 Walkthrough와 Sample로 그린 선택형 예시입니다. 자동 전환하지 않습니다. 세로로 쌓이는 휴식 시간 항목은 아래쪽을 가리키고 주간 보충 예시는 금요일과 토요일을 함께 강조합니다. 새 외부 이미지나 폰트, 동영상, 라이브러리를 추가하지 않았습니다.

## WEB UPDATE 01-A·B 동기화 기준

기존 자산 출처를 유지합니다. 가이드의 변경분은 PWA `f924c94`(v0.16.4)와 서버 `20e9c3c` 개발판을 기준으로 합니다. 홈 시연은 기존 기준을 유지합니다.

- WeeklyUI는 해당일 일정 안의 최고 한 회차와 휴식일 보충을 구분합니다. GrowthExample의 밝은 첫 점은 실제 수행이며 겹친 두 승인점과 별개입니다. 서버의 통계와 성장 추적 계약을 함께 확인합니다.
- TimeUI는 신규 기본 구간과 단일 설정을, RestDemo는 3분으로 설정한 사례를 보여 줍니다. WorkoutDialogs와 ApprovalForm의 변경 방식 및 요청 처리, SaveStatus와 WorkoutHandoff의 기기별 상태를 축약합니다. 운동 중 편집과 종료 후 정정 표시도 구분합니다.
- 화면은 웹 전용 예시입니다. 버튼 표시, 기간과 수치, 대체 설명을 함께 바꾸고 이전 검색 별칭과 구역·FAQ 주소를 확인합니다.

## 축약 화면과 접근성

- 조작 위치, 저장 상태와 경고, 비교 수치와 단위가 먼저 읽혀야 합니다. 320·393px에서 같은 요소의 기본 크기와 글자 200% 확대 후 계산된 크기를 비교합니다. 여백 확대로 예시 폭이 줄어 글자가 작아지면 여백과 행 배치를 먼저 조정합니다. 좁은 달력처럼 개별 숫자를 생략하는 예시에는 현재 일차와 기간 범위를 글로 남깁니다.
- 선택 상태와 결과는 색상에만 의존하지 않습니다. 앱 화면을 하나의 이미지로 설명할 때 대체 설명에 조작과 결과를 담고 내부 장식 아이콘의 중복 낭독을 막습니다. 실제 조작 버튼에는 이름과 상태를 제공하고 키보드 포커스를 유지합니다.
- [공통 레이아웃](../src/layouts/Page.astro)과 [전역 CSS](../src/styles/global.css)의 글꼴 준비 신호를 공유합니다. 첫 표시 전에도 레이아웃과 해시 위치 계산을 유지합니다. 지연을 가리기 위해 1.5초 제한을 늘리거나 스크롤·주소창 높이에 맞춰 레이아웃을 다시 계산하지 않습니다.

## 앱 변경 시 동기화

1. 변경한 앱의 리비전과 실제 버튼명·경로·상태를 확인합니다. 판정이나 저장 정책은 최신 확정 결정, 관련 API 계약과 서버 구현을 대조합니다. 불일치가 남으면 근거와 영향을 구분하고 미정인 동작을 약속하지 않습니다.
2. 위 자산별 참조 목록에서 영향받는 홈 예시와 팁, 상세 글을 찾습니다. [카탈로그](../src/content/guide/catalog.md), 해당 Markdown 본문·FAQ, 화면 수치와 시연 최종 상태, 대체 설명을 함께 대조합니다. 실제 계정과 운동 데이터는 사용하지 않습니다.
3. [README](../README.md)의 검색·직접 진입 및 검수 절차에 따라 변경 범위의 검색어, 관련 링크, 복귀와 표시 상태를 확인합니다. 자산을 교체하면 출처·라이선스와 참조 기준도 갱신합니다. 앱과 서버의 소스는 웹 빌드에 포함하지 않습니다.

## WEB UPDATE 01-E-02 홈 예시와 탐색

- PWA `41009dc`(v0.16.5)의 LocalWorkoutFlow와 서버 `20e9c3c`의 DeloadPlanGenerator를 대조했습니다. 벤치 프레스 60kg, 3세트, 8~10회를 공통으로 씁니다. 원판식 85%를 5kg 단위로 내려 50kg, 세트 절반을 올려 2세트, 양 끝의 총 반복 수를 각각 절반으로 줄여 2세트로 나누고 반올림하면 6~8회입니다.
- ‘2세트 완료’, ‘휴식 종료’, ‘3세트 완료’, ‘다음 종목으로’의 누름과 결과는 같은 재생 시간축을 사용합니다. 90초는 개인 설정 예시입니다. 성장 시연 8점은 주별 승인 중량이며 가이드의 ‘첫 기록’과 구분합니다.
- 부가 기능의 휴식일 보충 아이콘은 기존 선형 SVG 규격으로 작성했습니다. 인계는 기존 두 기기 아이콘을 유지합니다. ‘가이드 다시 보기’는 `/guide/#install-guide`, 설치 안내는 `/guide/#install`로 확인합니다.

## WEB UPDATE 01-F 모바일 홈 캡처

[설치 영역](../src/components/home/GetStarted.astro)의 `/brand/apple-touch-icon.png`는 지연 로딩합니다. 스크롤하기 전에 전체 페이지를 캡처하면 이미지 요청이 시작되지 않아 아이콘 자리가 비어 보일 수 있습니다.

1. 캐시를 비운 모바일 화면에서 홈에 진입하고 설치 영역까지 스크롤합니다.
2. 이미지 응답과 원본 크기(180×180), 실제 표시를 확인합니다. 느린 연결에서는 이미지의 `decode()`와 `document.fonts.ready`가 끝날 때까지 기다립니다.
3. 하단 화면을 기록한 뒤 상단으로 돌아가 전체 페이지를 캡처합니다. 전체 화면과 하단 화면에 같은 아이콘이 보이는지 비교합니다.
