# dsh-clinic

**한 번의 실행으로 DSH 플러그인을 검증합니다 — 패키지 구조, Cordis 계약, 샌드박스 부팅, 생태계 목록 점검까지.**

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

> 툴체인 통합 안내: 이 기능은 통합 개발 CLI `dsh-dev`(`npx dsh-dev clinic` 권장)에 포함되어 있으며 본 저장소는 호환 진입점으로 유지됩니다. 타 작성자의 npm 패키지 `dsh-plugin-doctor`와 혼동하지 마세요.

### 설치 후 첫 시도

> `/doctor ./my-plugin`을 실행하거나 `plugin_doctor`를 호출해 `R`(패키지 구조) 및 `K`(Cordis v4 + 0.4.1 PTC 계약) 정적 점검을 실행하세요.

## 소개

`dsh-clinic`은 DeepSeek Harness 플러그인용 무의존 정적 검사기이자 키리스 샌드박스 스모크 검증기입니다. `R`(패키지 구조), `K`(Cordis v4 계약), `D`(일회용 샌드박스 부팅), `CC`(생태계 목록) 및 호스트 계약 `X`를 점검하고 6상태 판정과 결정적 종료 코드 `0`–`6`을 출력합니다.

## 빠른 시작

1. DSH 플러그인 설치 또는 CLI 실행:

```sh
dsh plugin --profile web add dsh-clinic
```

2. 오프라인 정적 게이트 실행(의존성/네트워크 불필요):

```sh
npx dsh-clinic --repo . --no-smoke --only R,K
```

3. GitHub Actions에서는 루트 `action.yml` 또는 동봉된 `plugin-doctor.yml`을 사용할 수 있습니다.

## 핵심 기능

- **R | 패키지 구조 게이트(`R0`–`R9`)**: 기본 필드, `dsh.bundle.patch`, tarball, `cordis.patch.yml`, exports, Node `^24.22.3 || >=26.13.1`(`R6`), `files`, 설치 위생(`R9`) 검증.
- **K | Cordis 계약 스캔(`K1`–`K17`)**: 미선언 `inject`, `ctx` 직렬화 위반, `ctx.effect` 외부 리스너, v3 레거시 API(`K7`), waterfall `next()`(`K10`), 예약 도구 이름 충돌(`K11`), 중첩 activation spec(`K15`), 핫 리로드 해제(`K17`) 탐지.
- **D | 키리스 샌드박스 스모크(`D0`–`D3`, `D9`)**: 임시 디렉터리에서 `npm pack`, `dsh plugin add`, `--dump-config`, 키리스 헤드리스 부팅 검증.
- **CC | 생태계 목록(`CC1`–`CC5`) & X | 호스트 계약(`X1`–`X5`)**: `--format check` 지원 및 무음 통과 방지(알 수 없는 그룹 종료 코드 `2`, 전체 미실행 그룹 종료 코드 `6`).

## 동작 원리

![dsh-clinic 5레인 검증 퍼널 및 종료 코드](docs/assets/dsh-clinic-flow-v5-light.svg)

단일 엔진으로 CLI(`doctor.mjs`)와 DSH 호스트(`plugin_doctor`, `/doctor`)를 구동하며 최악의 상태가 최종 종료 코드 `0`–`6`을 결정합니다.

## 명령어, 도구 및 UI

| 진입점 | 유형 | 설명 |
| :--- | :--- | :--- |
| `dsh-clinic` | CLI 명령 | 보고서, JSON 또는 3상태 계약과 종료 코드 `0`–`6` 출력 |
| `plugin_doctor` | 에이전트 도구 | 호스트 내 읽기 전용 검사기(저하 그룹 명시) |
| `/doctor` | 슬래시 명령 | 대화 중 플러그인 자가 점검 실행 및 보고서 반환 |
| `action.yml` | GitHub Action | 즉시 사용 가능한 CI 게이트 액션 |

## 구성

자세한 매개변수는 [docs/configuration.md](docs/configuration.md)를 참고하세요. CLI 플래그와 도구 인수로 제어합니다:

| 매개변수 | 기본값 | 설명 |
| :--- | :--- | :--- |
| `--repo <path>` | 필수 | 검사 대상 플러그인 저장소 경로 |
| `--only <groups>` | 전체 | 그룹 선택: `R`, `K`, `D`, `CC` |
| `--no-smoke` | 꺼짐 | 동적 샌드박스 스모크 생략, 정적/목록 검사만 수행 |
| `--dsh <version>` | peer 하한 | 스모크 테스트에 사용할 호스트 버전 |
| `--json <path>` | 없음 | JSON 보고서 출력 파일(`-`는 stdout) |
| `--format check` | `doctor` | 3상태 계약 뷰(`PASS` / `WARN` / `FAIL`) 출력 |
| `--workspace <root>` | 자동 | 패밀리 워크스페이스 루트(`CC1`–`CC5`, `K14`용) |
| `--allow-degraded` | 꺼짐 | 전체 미실행 그룹 명시 허용(미지정 시 종료 코드 `6`) |
| `--no-nested-activation` | 켜짐 | `K15` 중첩 activation spec 검사 비활성화 |

## 보안 경계, 권한 및 알려진 제한

- **공식 인증이나 보안 감사가 아님**: `pass`는 검사 실패가 없음을 뜻할 뿐 공식 보증이 아닙니다.
- **정적 모드에서 제3자 코드 실행 없음**: `R`과 `K`는 파일만 정적으로 읽습니다.
- **이전 안내**: `id: plugin-doctor` 충돌을 피하려면 `@perrylink/dsh-plugin-doctor`를 먼저 제거하세요.

## 호환성

DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · 런타임 의존성 없음

## 확장 및 고급 설정

- `plugin-doctor.yml`을 `.github/workflows/`에 복사해 자체 CI 배지를 운영할 수 있습니다([FOR-ADOPTERS.md](FOR-ADOPTERS.md)).
- 전체 규칙 출처와 기준선은 [SPEC.md](SPEC.md) 및 [SURVEY.md](SURVEY.md)를 참고하세요.

## FAQ

- **종료 코드 6이 중요한 이유는?** 전체 그룹이 `skip`된 빈 실행이 CI에서 통과로 보이는 것을 막아줍니다.
- **CI에서 오프라인 실행이 가능한가요?** 예, `--only R,K --no-smoke`를 사용하세요.
- **`dsh-plugin-doctor`와 같은 패키지인가요?** 아니요, 다른 작성자의 패키지입니다. 항상 `dsh-clinic`을 사용하세요.

## 생태계 및 상호운용성

`dsh-clinic`은 PerryLink DSH 플러그인 제품군에 속하며 `dsh-codemod`, `dsh-test-drive`, `dsh-score`와 함께 동작합니다. 전체 목록은 [docs/family.md](docs/family.md)를 참고하세요.

## 개발 및 라이선스

```sh
pnpm run check
```

라이선스: [Apache-2.0](LICENSE).
