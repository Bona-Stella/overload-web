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
