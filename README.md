# 코드노트 — AI/SW 학습 포트폴리오

Python 계산기와 AI/SW 서비스 기획에서 무엇을 배웠는지 소개하는 반응형 포트폴리오입니다. 순수 HTML, CSS, JavaScript와 GitHub REST API를 사용합니다.

## 실행하기

1. 압축을 푼 뒤 VS Code에서 `portfolio` 폴더를 엽니다.
2. 확장 탭에서 **Live Server**(식별자 `ritwickdey.LiveServer`)를 설치합니다. 프로젝트에 추천 확장으로 설정되어 있습니다.
3. `index.html`을 우클릭하고 **Open with Live Server**를 선택합니다.
4. `index.html`의 `data-github-user=""`에 GitHub 사용자명을 입력합니다. 값이 비어 있을 때는 GitHub의 예시 계정 `octocat`이 표시되며 화면에도 예시라고 표시합니다.

## 파일 구성

| 경로 | 역할 |
| --- | --- |
| `index.html` | Hero, About, Skills, Projects, Contact, Footer와 접근 가능한 메뉴·폼 마크업 |
| `css/style.css` | 모바일 퍼스트 레이아웃, 색상 변수, 다크 테마와 전환 효과 |
| `js/main.js` | 메뉴, 스크롤, 테마 저장, 저장소 요청·렌더링, 폼 검증 |
| `images/profile.png` | 픽셀 스타일 프로필 이미지 |
| `.vscode/extensions.json` | Live Server 추천 설정 |

## 코드 읽는 순서

- **시맨틱 태그**는 내용의 역할을 브라우저, 화면 읽기 프로그램, 개발자에게 전달합니다. `header` 안에는 `nav`를, `main` 안에는 주제별 `section`을 두었습니다. 각 저장소 카드는 독립적인 내용을 가지므로 `article`로 만듭니다.
- **CSS 레이아웃**에서 가로 한 줄로 정렬하는 네비게이션에는 Flexbox를 사용합니다. 프로젝트 목록은 열과 행을 함께 정렬하는 Grid를 사용합니다. `repeat(auto-fit, minmax(...))`가 화면 너비에 따라 열 수를 조정합니다.
- **DOM과 이벤트**는 `querySelector`와 `querySelectorAll`로 필요한 요소를 선택한 뒤 `addEventListener`로 연결합니다. 예를 들어 메뉴 클릭은 `active` 클래스와 `aria-expanded` 값을 함께 바꿉니다.
- **ES6+ 문법**은 화살표 함수로 이벤트와 변환 로직을 읽기 쉽게 표현합니다. 카드에 필요한 값은 구조분해 할당으로 꺼냅니다. `map`은 저장소 배열을 HTML 카드 배열로 변환하고, `forEach`는 폼 입력 요소마다 이벤트를 연결합니다. `filter`는 언어별 모아보기처럼 조건에 맞는 요소만 고를 때 사용할 수 있습니다.
- **비동기 요청**은 `fetch`와 `async/await`를 사용합니다. `try/catch`에서 네트워크 오류, HTTP 오류, 잘못된 응답을 처리합니다. GitHub 공개 저장소 중 최근 업데이트된 최대 12개를 표시합니다.

| 이벤트 | 상태 변경 | 화면 업데이트 |
| --- | --- | --- |
| 테마 버튼 클릭 | `theme` 갱신 후 로컬스토리지 저장 | `data-theme`와 버튼 상태 변경 |
| 프로젝트 첫 요청 또는 재시도 | `projectState`가 로딩을 거쳐 성공·빈 목록·오류로 변경 | 상태 텍스트, 카드, 재시도 버튼 표시 |
| 폼 입력 또는 제출 | `fieldErrors`에 필드별 검증 결과 기록 | 입력 근처 오류와 유효한 제출 메시지 표시 |

폼은 브라우저 안에서만 입력을 검사합니다. 방문자가 입력한 이름, 이메일, 메시지를 전송하거나 보관하지 않습니다.

## 반응형 설정과 동작 확인

| 항목 | 기준과 확인 방법 |
| --- | --- |
| 화면 너비 | 768px부터 태블릿 배치와 가로 메뉴가 적용되고, 1024px부터 데스크톱 여백과 프로젝트 카드 기준 너비가 적용됩니다. |
| 메뉴 | 모바일에서 햄버거를 두 번 눌러 열고 닫습니다. 링크를 누르면 메뉴가 닫히고 섹션으로 이동합니다. |
| 스크롤 | 60px부터 헤더 배경이 달라지고 300px부터 맨 위 버튼이 표시됩니다. |
| 등장 효과 | Intersection Observer 임계값은 0.2입니다. 동작 줄이기 설정을 켜면 부드러운 스크롤과 전환 효과가 줄어듭니다. |
| 테마 | 전환하고 새로고침해 선택이 유지되는지 확인합니다. 첫 방문에는 시스템 테마를 따릅니다. |
| 폼 | 빈 제출, 잘못된 이메일, 정상 입력을 각각 확인합니다. |
| API | 예시 계정으로 카드가 표시되는지 확인합니다. 네트워크를 느리게 하면 로딩 상태, 오프라인에서 오류와 재시도 버튼, 공개 저장소가 없는 계정에서 빈 상태를 확인할 수 있습니다. |

## GitHub Pages 배포

**배포 상태**　대상 저장소 미지정. 실제 배포 URL은 GitHub Pages에서 확인 후 이곳에 추가합니다.

1. 본인 GitHub 사용자명을 설정한 뒤, `index.html`이 저장소 최상위에 위치하도록 프로젝트 내용을 커밋합니다.
2. 저장소 **Settings → Pages**에서 **Deploy from a branch**를 선택합니다.
3. **Branch**를 `main`, 폴더를 `/(root)`로 선택해 저장합니다.
4. 배포가 완료되면 Pages의 **Visit site**에서 실제 주소를 확인해 README에 넣고, 모바일 메뉴와 다크 모드, 프로젝트 카드, 폼 검증을 다시 확인합니다.

[GitHub Pages 공식 문서](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 스크린샷

브라우저에서 사이트를 열 수 있는 환경에서 데스크톱과 모바일 화면을 각각 캡처한 뒤 이곳에 추가합니다.
