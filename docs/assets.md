# 브랜드와 화면 자산

초기 기준은 PWA 리비전 `1d62842`의 Visual Theme Spec v0.9, UI Decision Log v0.9, 브랜드 자산 문서입니다. 아래 경로는 출처 기록입니다. 필요한 파일은 웹 저장소에 독립된 복사본으로 보관합니다.

| 웹 경로 | 원본 |
| --- | --- |
| `public/brand/wordmark.png` | PWA `src/assets/OVERLOAD_white_transparent_4x.png` |
| `public/brand/symbol.png` | PWA `docs/product/assets/branding/logo-transparent.png` |
| `public/brand/icon-512.png`, `apple-touch-icon.png`, `favicon-32.png` 및 `public/favicon.ico` | PWA `public/icons/official-v1/`의 동일 파일명 |
| `public/app/home.png` | B-03의 첫 화면과 바이트가 같은 합성 검수 PNG. PWA 로컬 자료 `logs/work01-ui/after/home393.png` |
| `public/fonts/PretendardVariable.woff2` | PWA `src/assets/PretendardVariable.woff2` |
| `public/licenses/Pretendard-OFL.txt` | PWA `public/licenses/Pretendard-OFL.txt` |
| `public/licenses/Astro-MIT.txt` | 설치한 Astro 패키지의 `LICENSE` 전체 |

## 교체 기준

- 워드마크는 가로세로 비율과 투명도를 유지합니다. Electric Blue O 심벌과 검은 바탕의 앱 아이콘은 용도를 구분합니다. 로고와 화면 자료는 오픈소스 소프트웨어 고지와 별도로 관리합니다.
- `public/` 파일은 그대로 제공됩니다. 화면 원본 전체에 개인정보·계정 정보·비밀값이 없는지 확인하고 공개 사용 승인을 구분합니다. 현재 홈은 합성 검수 예시입니다. B-03처럼 393×852 중 아래쪽 540px을 CSS로 보여 줍니다. 원본 상단에는 합성 검수용 선택 영역이 있어 정식 공개 전 최종 이미지로 교체할 때 확인합니다.
- 이미지 교체 시 `src/components/home/Hero.astro`에서 고유 치수와 표시 비율, 대체 텍스트를 함께 확인합니다. 주소창이 오르내려도 휴대폰과 화면 이미지의 크기는 고정된 너비에 맞춥니다.
- Pretendard Variable 1.3.9는 SIL Open Font License 1.1입니다. 저작권, Reserved Font Name 및 라이선스 원문을 글꼴과 함께 보존합니다. 글꼴을 바꾸면 전역 선언과 레이아웃의 preload를 함께 점검합니다.
- Astro 업데이트 시 배포본의 라이선스와 추가 고지를 대조합니다. 라이선스 파일의 경로를 변경하면 `/licenses/`에서 원문이 열리는지 확인합니다.
