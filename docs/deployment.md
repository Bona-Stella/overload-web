# OVERLOAD WEB 배포 준비

소개 웹과 사용 가이드는 루트 경로에서 제공하는 독립 정적 사이트입니다. 기존 PWA와 서버의 두 이미지 조합은 그대로 둡니다. 아래 파일은 WEB 등록 후보입니다. HOMELAB의 실제 배포 프로필, 공개 호스트와 익명 접근 승인은 별도로 확정합니다.

| 위치 | 책임 |
| --- | --- |
| [WEB CI](../.github/workflows/web.yml) | GitHub에서 잠금 파일로 빌드하고 검사한 이미지만 GHCR 게시 후보로 보존 |
| [Dockerfile](../Dockerfile) · [빌드 입력](../.dockerignore) | 고정한 도구와 소스의 해시 확인. 최종 scratch 이미지에 Caddy 실행 파일, WEB 설정과 `dist/`만 복사 |
| [WEB Caddy](../deploy/Caddyfile) | 내부 HTTP 8080, 정적 파일, 보안 헤더, 압축과 캐시 |
| [Compose 예시](../deploy/compose.example.yaml) | 전용 서비스와 읽기 전용 파일시스템. 외부 프록시망만 사용 |
| [Public Caddy 예시](../deploy/Caddyfile.public.example) | 승인된 WEB HTTPS 사이트 블록에서만 사용. WEB으로 쿠키와 Authorization을 전달하지 않음 |

## 로컬 확인

저장소 루트에서 실행합니다. 최초 의존성 설치는 [개발 환경](../README.md)을 따릅니다. 배포용 빌드 입력은 검토한 커밋의 깨끗한 체크아웃에서 준비합니다. 로컬 검수 파일이나 운영 비밀값을 public/ 또는 dist/에 넣지 않습니다.

```sh
npm run check
npx --no-install tsc --noEmit
npm run build
node scripts/check-web.mjs
docker build --platform linux/amd64 -t overload-web:local .
docker run --rm --network none --read-only --cap-drop ALL --security-opt no-new-privileges overload-web:local validate --config /etc/caddy/Caddyfile --adapter caddyfile
docker run --rm --read-only --cap-drop ALL --security-opt no-new-privileges -p 127.0.0.1::8080 overload-web:local
```

마지막 명령은 검수용입니다. 다른 터미널에서 Docker가 할당한 루프백 포트를 `docker ps --filter ancestor=overload-web:local`로 확인하고 `node scripts/check-web.mjs <포트번호>`로 검사합니다. 완료하면 실행한 터미널에서 Ctrl+C로 종료합니다. 실제 운영 Compose는 포트를 호스트에 게시하지 않습니다.

[검증 스크립트](../scripts/check-web.mjs)는 사이트 수량, 산출물 경로와 CSP를 검사합니다. 포트가 있으면 모든 응답 본문을 원본과 비교하고 MIME, 압축, 캐시, 디렉터리 이동과 404를 검사합니다. 페이지를 추가하면 검사 수량도 검토합니다.

## 빌드 의존성 보안 점검

Astro 7.5.3이 사용하는 svgo 4.1.0의 하위 의존성에만 [npm overrides](../package.json)를 적용했습니다. css-select 7.0.0과 css-what 8.1.0을 지정하고 [잠금 파일](../package-lock.json)에 domutils 4.1.2를 포함했습니다. 기존 svgo의 의존성 범위를 벗어나므로 Astro 또는 svgo를 갱신할 때 공식 지원 범위를 확인하고, 호환 버전이 나오면 overrides 없이 다시 검증합니다.

적용 당시 로컬 `npm audit --audit-level=high` 결과는 높음 2건·중간 3건에서 0건으로 줄었습니다. Astro Check, TypeScript, SVG 스타일 최적화, 제품 빌드와 CSP 검사를 통과했습니다. 24페이지를 포함한 산출물 89개가 기존 검수본 및 검수 서버 응답과 일치했습니다. 이후에도 CI에서 의존성과 최종 이미지를 각각 검사합니다. GitHub Actions 실행과 실제 게시·배포는 별도 확인 대상입니다.

## 정적 사이트 규칙

- `/guide/`와 각 상세 경로는 해당 디렉터리의 index.html을 제공합니다. 슬래시 없는 경로는 정규화합니다. 없는 페이지, API, 서비스 워커에는 404를 반환합니다. PWA의 홈 대체 경로나 인증 프록시를 가져오지 않습니다.
- 해시가 붙은 `/_astro/` JS·CSS는 1년 immutable입니다. HTML·폰트·브랜드·라이선스는 재검증하고 오류는 저장하지 않습니다. 배포 중 이전 HTML이 참조하는 파일을 잃지 않도록 이전 해시 자산 보존 방식과 교체 순서를 서버 측에서 정합니다.
- 인라인 스크립트와 스타일 블록의 SHA-256을 빌드 결과에서 계산합니다. 변경 시 검사에 출력된 후보와 해당 원본을 검토하고 WEB Caddy 설정을 함께 갱신합니다. 스크립트 전체를 허용하거나 CI에서 해시를 자동 승인하지 않습니다. 그래프·시연 위치에는 인라인 스타일 속성, 설치 안내 아이콘에는 이미지 data URL을 사용합니다.
- 압축과 CSP는 WEB 컨테이너에서 관리합니다. 외부 프록시가 PWA 전용 CSP를 추가하거나 HTML·스크립트를 변형하지 않도록 확인합니다. TLS와 HTTPS 리디렉션, HSTS 적용 범위는 Public Caddy 측에서 관리합니다.

## CI와 게시 경계

1. PR과 main은 읽기 권한으로 검사합니다. 이미지에 소스·버전·리비전 라벨을 붙이고 비루트 실행, Caddy 설정, Compose 구문과 실제 HTTP 응답을 확인합니다. Trivy의 HIGH·CRITICAL 검사와 npm audit의 high 이상 검사를 모두 통과해야 합니다.
2. GHCR에 게시할 때만 보호된 main에서 수동 실행하고 `publish`를 선택합니다. 기본값은 꺼짐입니다. 검증한 이미지를 작업 간에 전달하고 체크섬·커밋을 확인합니다. 게시 작업만 패키지 쓰기 권한을 받습니다. 태그는 `sha-<전체 커밋>`이며 운영과 복구는 게시된 레지스트리 Digest를 사용합니다.
3. 운영 CD는 포함하지 않습니다. 서버 담당자가 WEB 전용 프로젝트, 허용 저장소·이미지, 네트워크, 헬스 기준과 원복 정책을 별도로 등록합니다. 보호된 production 환경, 제한 Worker의 status와 deploy 분리, 공통 잠금과 실행 영수증을 확인합니다. PWA의 배포 권한이나 프로필을 공유하지 않습니다.

## 운영 인수 전 확인

- 외부 호스트는 PWA와 분리하고 WEB은 도메인의 `/`에서 제공합니다. DNS 중복, 인증서 범위와 익명 GET·HEAD 허용을 확인합니다. Cloudflare 프록시 사용 여부는 원본 접근 정책과 함께 정합니다. 프록시를 쓸 경우 원본 인증서 검증, 스크립트 변환과 캐시 정책을 확인합니다.
- Compose의 `OVERLOAD_WEB_IMAGE`에는 승인된 `ghcr.io/<소유자>/<저장소>@sha256:<Digest>` 전체를 지정합니다. 예시의 운영망 이름, 서비스 이름·포트, UID/GID는 배치 전에 충돌 여부를 확인합니다. DB·인증·영속 볼륨은 사용하지 않습니다. Compose에 운영 비밀값이나 호스트 경로를 추가할 필요가 없습니다.
- [공개 설정](../src/config/site.ts)은 빌드 시 결정됩니다. WEB 주소를 appUrl에 넣지 않습니다. 공식 APP 루트와 문의 메일, 이용약관·개인정보 처리방침 원문 및 공개 승인을 확인하고 다시 빌드합니다. 주소 확정 뒤 canonical·공유 URL과 앱에서 웹으로 돌아오는 경로를 확인합니다.
- 등록 후에는 외부 HTTPS에서 홈과 `/guide/`, `/guide/demo/#enter-faq-1`, 앱 설정 안내와 설치 경로, 폰트·아이콘, 없는 주소의 실제 응답을 확인합니다. 해시는 브라우저에서 확인합니다. APP 열기·QR은 연결 공개 시 별도로 검증합니다.
- Kuma의 TLS·본문, Dozzle·Beszel, Collector 수신, Homepage와 Outline 보고의 신규 등록 필요 여부를 대조합니다. 앱 계측 정책을 WEB에 자동 적용하지 않습니다. 정적 사이트의 백업 대상은 서버 설정·배포 이력과 재현 가능한 이미지이며 실제 복원 증빙 기준은 운영 담당자와 확정합니다.
- 직전 정상 Digest·프록시 설정·Git 리비전을 확보합니다. 오류가 나면 새 배포를 중단하고 승인된 WEB 이미지와 설정만 이전 상태로 되돌린 뒤 위 경로를 재확인합니다. 한 번도 배포하지 않았다면 이전 정상 이미지가 없으므로 새 WEB 경로를 열기 전 상태로 복구합니다. PWA·DB와 다른 서비스는 유지합니다.
