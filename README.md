# Headmetal BE

Java 21과 Spring Boot 기반 백엔드 프로젝트입니다. Gradle 프로젝트명과 Spring 애플리케이션명은 `headware`입니다.

## Environment

| 도구 | 요구 사항 | 용도 |
| --- | --- | --- |
| JDK | 21 | 서버 실행 및 빌드 |
| Gradle | 저장소의 Wrapper 사용 | 별도 설치 불필요 |
| Node.js | 22.12.0 이상 | 커밋 도구 실행 |
| npm | Node.js와 함께 설치 | 개발 의존성 설치 |
| Git | 설치 필요 | 소스 관리 및 커밋 |

Spring Boot 버전은 `build.gradle`, Gradle 버전은 `gradle/wrapper/gradle-wrapper.properties`에서 관리합니다. Node.js와 npm은 커밋 도구용이며 서버 실행에는 사용하지 않습니다.

## Install

```bash
git clone https://github.com/Head-Metal/refactor-BE.git
cd refactor-BE
npm ci
npm run prepare
```

이미 저장소를 내려받았다면 프로젝트 루트에서 `npm ci`를 실행합니다. 잠금 파일 기준으로 개발 의존성을 설치하고, `prepare` 스크립트가 Husky Git 훅을 설정합니다.

`JAVA_HOME`은 JDK 21 설치 경로로 설정합니다. 최초 Gradle 실행 시 Gradle 배포본과 의존성을 다운로드하므로 네트워크 연결이 필요합니다.

## Run

### Windows PowerShell

```powershell
./gradlew.bat build
./gradlew.bat bootRun
```

### macOS / Linux

```bash
./gradlew bootRun
```

## Test & Build

### Windows PowerShell

```powershell
./gradlew.bat test
./gradlew.bat build
java -jar build/libs/headware-0.0.1-SNAPSHOT.jar
```

### macOS / Linux

```bash
./gradlew test
./gradlew build
java -jar build/libs/headware-0.0.1-SNAPSHOT.jar
```

## Java 코드 포맷

Spotless는 `build.gradle`에 지정한 `google-java-format` 버전으로 Java 코드에 Google 스타일을 적용합니다.

| 작업 | Windows PowerShell | macOS / Linux |
| --- | --- | --- |
| 포맷 적용 | `./gradlew.bat spotlessApply` | `bash ./gradlew spotlessApply` |
| 포맷 검사 | `./gradlew.bat spotlessCheck` | `bash ./gradlew spotlessCheck` |

`spotlessCheck`는 포맷이 다른 파일을 출력하고 실패합니다. Gradle의 `check`와 `build`에도 포맷 검사가 포함됩니다.

IntelliJ IDEA에서 저장 시 자동 포맷을 쓰려면 `Settings → Plugins`에서 `google-java-format`을 설치하고, 프로젝트의 `google-java-format Settings`에서 **Enable google-java-format**을 켭니다. 스타일은 **Google**을 선택합니다. `Settings → Tools → Actions on Save`에서 **Reformat code**를 켜고 대상 파일 유형으로 Java를 선택합니다. IDE 플러그인의 포맷 결과가 Gradle과 다르면 `spotlessApply`를 실행합니다. [플러그인 설치 및 JVM 설정](https://github.com/google/google-java-format#intellij-android-studio-and-other-jetbrains-ides)

## Java 코딩 규칙 검사

Checkstyle은 `config/checkstyle/checkstyle.xml`의 규칙에 따라 와일드카드 import와 타입·메서드 이름을 검사합니다.

| 작업 | Windows PowerShell | macOS / Linux |
| --- | --- | --- |
| 메인·테스트 코드 검사 | `./gradlew.bat checkstyleMain checkstyleTest` | `bash ./gradlew checkstyleMain checkstyleTest` |

Gradle의 `check`와 `build`, 그리고 `main`·`develop` 대상 PR의 Checkstyle 워크플로에서도 실행됩니다.

## Docker

### Docker CLI

```bash
docker build -t headmetal .
docker run -d --name headmetal-be -p 8080:8080 headmetal
```

### Docker Compose

```bash
docker compose up -d --build
```

## Codex

### Skills

- **`$pr`**은 `upstream/develop`을 대상으로 GitHub PR 초안을 작성합니다. 초안을 승인하면 브랜치를 푸시하고 PR을 생성합니다.
- **`$issue`**는 저장소 템플릿에 맞춰 GitHub 이슈 초안을 작성합니다. 초안을 승인하면 이슈를 게시합니다.

### MCP

Codex에서 이 저장소를 신뢰 프로젝트로 열면 `.codex/config.toml`을 읽습니다. 새 세션에서 `/mcp`로 `erdcloud`와 `figwright`를 확인합니다.

- **ERDCloud**는 MCP 설정에서 인증을 요청하면 본인 ERDCloud 계정으로 연결합니다. [ERDCloud](https://www.erdcloud.com/)
- **Figwright**는 Node.js 20.19+ 또는 22.12+가 필요합니다. Figma 데스크톱에서 [Figwright 플러그인](https://github.com/awdr74100/figwright#setup)을 가져와 대상 파일에서 `Plugins → Development → Figwright`로 실행한 뒤 `ping`으로 연결을 확인합니다.

## Commit

### Conversation Commit

변경 파일을 확인하고 필요한 파일만 스테이징한 뒤 Commitizen을 실행합니다.

```bash
git status
git add README.md
npm run commit
```

프롬프트에서 변경 유형, 범위(선택), 제목, 상세 내용(선택)을 입력하고 최종 내용을 확인합니다. 상세 내용의 줄바꿈은 `|`로 입력합니다.  
제목은 72자 이내로 작성합니다.

### 직접 커밋

```bash
git commit -m "docs: 설치 및 실행 방법 문서화"
git commit -m "feat(auth): 로그인 기능 추가"
```

커밋 메시지 형식은 다음과 같습니다. 범위는 생략할 수 있습니다.

```text
type(scope): 제목
```

| 유형 | 용도 |
| --- | --- |
| `feat` | 새로운 기능 |
| `fix` | 버그 수정 |
| `docs` | 문서 변경 |
| `style` | 동작 변경 없는 코드 포맷 수정 |
| `refactor` | 기능 변경 없는 리팩터링 |
| `perf` | 성능 개선 |
| `test` | 테스트 추가 및 수정 |
| `build` | 빌드 및 의존성 변경 |
| `ci` | CI 설정 변경 |
| `chore` | 기타 유지보수 |
| `revert` | 이전 커밋 되돌리기 |

Husky의 `commit-msg` 훅이 commitlint로 메시지를 검사합니다. 검사 실패 시 메시지를 수정하고 다시 커밋합니다.  
커밋 도구를 찾지 못하면 프로젝트 루트에서 `npm ci`를 실행합니다.

규칙은 `.cz-config.js`, `commitlint.config.cjs`, `.husky/commit-msg`에서 관리합니다.
