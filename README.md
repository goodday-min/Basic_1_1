# 코드노트 — AI/SW 학습 포트폴리오

**과제명**　나를 소개하는 웹페이지 처음부터 만들기

Python 계산기와 AI/SW 서비스 기획에서 무엇을 배웠는지 소개하는 반응형 포트폴리오입니다. 순수 HTML, CSS, JavaScript와 GitHub REST API를 사용합니다.

## 프로젝트 주소

- **소스 코드** — [goodday-min/Basic_1_1](https://github.com/goodday-min/Basic_1_1)
- **GitHub Pages 주소** — [포트폴리오 열기](https://goodday-min.github.io/Basic_1_1/) (접속 여부는 저장소의 **Settings → Pages → Visit site**에서 확인)

## 프로젝트 목적

순수 HTML·CSS·JavaScript로 반응형 포트폴리오를 만들며, **이벤트 → 상태 변경 → DOM 업데이트**가 한 기능 안에서 어떻게 연결되는지 이해합니다. 햄버거 메뉴는 사용자 클릭으로, Projects는 GitHub 응답으로 화면이 달라지는 예입니다. 이 흐름을 직접 구현해 React의 상태 기반 렌더링을 배우기 위한 기초를 쌓습니다.

## 사용 기술

| 기술 | 사용한 곳 |
| --- | --- |
| HTML5 | 시맨틱 태그로 포트폴리오 구조 작성 |
| CSS3 | Flexbox, Grid, 미디어 쿼리, 다크 모드 |
| 순수 JavaScript | 이벤트 처리, DOM 조작, 테마 저장, 폼 검증 |
| GitHub REST API | `fetch`와 `async/await`로 공개 저장소 조회 |
| GitHub Pages | 정적 웹사이트 배포 |

## 실행하기

1. 압축을 푼 뒤 VS Code에서 `portfolio` 폴더를 엽니다.
2. 확장 탭에서 **Live Server**(식별자 `ritwickdey.LiveServer`)를 설치합니다. 프로젝트에 추천 확장으로 설정되어 있습니다.
3. `index.html`을 우클릭하고 **Open with Live Server**를 선택합니다.
4. Projects에는 `goodday-min`의 공개 저장소를 표시합니다. 계정을 바꾸려면 `index.html`의 `data-github-user` 값을 수정합니다.

## 프로젝트 폴더 구조

```text
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   ├── profile.png
│   ├── menu-state-flow.png
│   ├── github-async-flow.png
│   └── menu-dom-update.png
├── .vscode/
│   └── extensions.json
└── README.md
```

`images/`에는 사이트에서 쓰는 프로필 이미지와 README에 쓰는 학습 그림 3장이 들어갑니다.

| 경로 | 역할 |
| --- | --- |
| `index.html` | Hero, About, Skills, Projects, Contact, Footer와 접근 가능한 메뉴·폼 마크업 |
| `css/style.css` | 모바일 퍼스트 레이아웃, 색상 변수, 다크 테마와 전환 효과 |
| `js/main.js` | 메뉴, 스크롤, 테마 저장, 저장소 요청·렌더링, 폼 검증 |
| `images/profile.png` | 픽셀 스타일 프로필 이미지 |
| `.vscode/extensions.json` | Live Server 추천 설정 |

## 핵심 개념 4가지

### 1. 상태와 상태 변경

**상태**는 지금 화면에 무엇을 보여 줄지 결정하는 현재 정보입니다. 햄버거 메뉴에서는 **열림 또는 닫힘**이 상태입니다. 학습 그림에서는 이를 `isMenuOpen = true` 또는 `false`로 표현합니다. 실제 코드에서는 `#navigation`에 `active` 클래스가 있는지로 열림 상태를 표현합니다.

![햄버거 버튼 클릭부터 상태 변경과 화면 갱신까지](./images/menu-state-flow.png)

### 2. 이벤트 처리

이벤트는 클릭처럼 브라우저가 감지하는 일입니다. JavaScript는 `querySelector("#menu")`로 버튼을 찾고, `addEventListener("click", ...)`로 클릭 시 실행할 함수를 등록합니다. 클릭이 발생하면 함수가 `active` 클래스를 붙이거나 떼고, 버튼의 `aria-expanded` 값도 메뉴 상태에 맞춥니다.

### 3. 비동기 처리

Projects는 페이지가 열리면 GitHub에 공개 저장소 목록을 요청하고 **로딩 중**을 표시합니다. `await fetch(...)`는 요청 함수의 다음 작업을 응답이 올 때까지 미룹니다. 그동안 브라우저는 메뉴 클릭이나 스크롤에 반응합니다. 요청 결과에 따라 Projects 화면은 **프로젝트 카드**, **빈 목록 안내**, **오류 안내와 다시 시도 버튼** 중 하나로 바뀝니다. 따라서 사용자가 버튼을 누르지 않아도 첫 요청이 끝나면 화면이 달라집니다.

![GitHub 응답을 기다리는 동안에도 햄버거 메뉴를 열 수 있는 비동기 처리 흐름](./images/github-async-flow.png)

### 4. DOM 업데이트

DOM은 브라우저가 HTML을 읽어서 만든 페이지 구조입니다. JavaScript는 `querySelector("#navigation")`으로 메뉴 요소를 찾고 `classList.toggle("active")`로 그 요소의 클래스를 바꿉니다. **클래스를 바꾸는 것이 DOM 업데이트**이고, 모바일에서 **메뉴가 나타나거나 숨겨지는 것은 브라우저가 CSS를 적용한 결과**입니다.

![상태에 따라 메뉴 요소의 클래스와 화면이 바뀌는 과정](./images/menu-dom-update.png)

그림의 `is-open`은 흐름을 설명하기 위한 클래스 이름입니다. 프로젝트에서 같은 역할을 하는 클래스는 `active`입니다.

## 버튼을 누르면 브라우저 안에서 무슨 일이 일어날까?

이 프로젝트에서 **HTML**은 메뉴와 버튼 같은 요소를 만들고, **CSS**는 그 요소의 배치와 색을 정하고, **JavaScript**는 클릭이나 입력에 따라 요소를 바꿉니다.

브라우저는 HTML을 읽어 **DOM(Document Object Model)**을 만듭니다. DOM은 버튼, 메뉴, 제목 같은 요소를 부모와 자식 관계로 연결한 구조입니다. 예를 들어 `<nav>` 안에 있는 링크들은 그 메뉴의 자식 요소입니다. JavaScript는 DOM에서 요소를 찾아 그 요소의 글자, 속성, 클래스를 바꿀 수 있습니다. 이때 브라우저에 열린 페이지가 바뀌며, 디스크에 저장된 HTML 파일은 그대로입니다.

### 햄버거 버튼을 눌러 보는 예제

이 예제는 **768px 미만의 모바일 화면**에서 확인할 수 있습니다. 메뉴의 열림 상태는 `nav` 요소에 `active` 클래스가 있는지로 표현됩니다.

```mermaid
flowchart TD
    A["사용자가 ☰ 버튼 클릭"] --> B["브라우저가 click 이벤트 전달"]
    B --> C["JavaScript가 nav의 active 클래스 변경"]
    C --> D["CSS가 메뉴 표시 규칙 적용"]
    D --> E["브라우저가 펼쳐진 메뉴 표시"]
```

1. **페이지를 읽을 때** JavaScript가 `querySelector("#menu")`로 버튼을, `querySelector("#navigation")`으로 메뉴를 찾습니다. `#`는 HTML의 `id`를 찾는 표시입니다.
2. **이벤트를 연결할 때** `addEventListener("click", ...)`에 클릭하면 실행할 함수를 전달합니다. 연결할 때는 함수를 등록하고, 실제 클릭이 들어오면 브라우저가 함수를 실행합니다.
3. **버튼을 누르면** `classList.toggle("active")`가 메뉴에 클래스가 없으면 추가하고, 있으면 제거합니다. `toggle`이 돌려주는 `true` 또는 `false`로 버튼의 `aria-expanded` 속성도 맞춥니다. 화면 읽기 프로그램은 이 속성을 통해 메뉴가 펼쳐졌는지 알 수 있습니다.
4. **DOM이 바뀌면** 브라우저가 CSS 규칙을 다시 적용합니다. 모바일 기본 규칙 `nav { display: none; }`은 메뉴를 숨기고, `nav.active { display: flex; }`는 펼쳐진 메뉴를 보여줍니다. 메뉴가 차지하는 위치와 크기를 계산해 화면에 그립니다.

실제 코드에서 클릭을 처리하는 부분입니다.

```js
menuButton.addEventListener("click", () => {
  setMenuExpanded(navigation.classList.toggle("active"));
});
```

PC 브라우저에서 창을 좁히고 개발자 도구의 **Elements(요소)** 탭에서 `id="navigation"`을 찾아보세요. ☰를 누를 때마다 `class="active"`가 붙었다가 빠지는 걸 화면과 함께 볼 수 있습니다.

### 같은 방식이 다른 기능에도 쓰이는 곳

**상태**는 화면이 지금 무엇을 보여줘야 할지 결정하는 값입니다. **렌더링**은 여기서 그 값에 맞게 화면을 갱신하는 일을 뜻합니다. 예를 들어 `theme`에 `"dark"`를 넣은 다음 `renderTheme()`을 호출하면, 이 함수가 DOM을 바꾸고 브라우저가 바뀐 스타일을 화면에 그립니다.

| 기능 | 어떤 일이 시작되나 | 어떤 값이 바뀌나 | DOM과 화면에 어떻게 반영되나 |
| --- | --- | --- | --- |
| 다크 모드 | 테마 버튼 클릭 | `theme`이 `light` 또는 `dark`로 바뀌고 `localStorage`에 저장됩니다. | `renderTheme()`이 `<html>`의 `data-theme`과 버튼 기호를 바꿉니다. CSS 변수에 따라 배경과 글자색이 달라집니다. 저장된 선택이 없으면 시스템 테마를 따릅니다. |
| 프로젝트 카드 | 첫 페이지 로드 또는 **다시 시도** 클릭 | `projectState`에 요청 상태와 저장소 목록을 기록합니다. | `renderProjects()`가 상태 문구, 다시 시도 버튼, 카드 목록을 갱신합니다. |
| 문의 폼 | 입력칸 수정 또는 제출 | `validateField()`가 `fieldErrors`에 입력칸별 오류 메시지를 기록합니다. | `renderField()`가 입력칸의 `aria-invalid`와 오류 문구를 바꿉니다. 올바르게 제출하면 확인 메시지가 표시됩니다. |

폼에서 `event.preventDefault()`는 제출 시 브라우저가 자동으로 폼을 전송하는 기본 동작을 막습니다. 그래서 JavaScript로 필수 입력과 이메일 형식을 검사하고, 틀린 칸에 초점을 옮길 수 있습니다. 입력한 내용은 브라우저 안에서만 처리됩니다.

## GitHub에서 카드가 만들어지는 과정

`index.html`의 `data-github-user="goodday-min"` 값을 `dataset.githubUser`로 읽고, GitHub의 사용자별 공개 저장소 API에 요청을 보냅니다. 설정값을 바꾸면 같은 코드로 다른 계정의 공개 저장소도 가져올 수 있습니다.

1. `loadProjects()`가 상태를 `loading`으로 설정하고 바로 `renderProjects()`를 실행합니다. 응답을 기다리는 동안 화면에 **프로젝트를 불러오는 중…**이 보입니다.
2. `fetch()`로 HTTP 요청을 보냅니다. `async` 함수 안의 `await`는 그 함수의 다음 작업을 응답이 올 때까지 미룹니다. 기다리는 동안 브라우저는 스크롤이나 버튼 클릭을 처리할 수 있습니다.
3. `response.ok`로 HTTP 응답의 성공 여부를 확인하고, `await response.json()`으로 응답 본문을 JavaScript 데이터로 읽습니다. `try/catch`는 네트워크 오류와 코드에서 직접 던진 HTTP 오류 등을 처리합니다.
4. 저장소가 있으면 `success`, 배열이 비어 있으면 `empty`, 요청이 실패하면 `error`로 바꾼 뒤 `renderProjects()`를 다시 부릅니다.

| 상태 | 화면에서 볼 수 있는 내용 |
| --- | --- |
| `loading` | 프로젝트를 불러오는 중… |
| `success` | 최근에 업데이트한 공개 저장소 최대 12개의 카드와 표시 개수 |
| `empty` | 표시할 프로젝트가 없습니다. |
| `error` | 프로젝트를 불러올 수 없습니다. + 다시 시도 버튼 |

성공할 때는 `repositories.map(repositoryCard)`가 **저장소 하나를 카드 HTML 문자열 하나로** 바꿉니다. `join("")`으로 그 문자열들을 합친 뒤 `projectGrid.innerHTML`에 넣으면 브라우저가 실제 `<article>` 요소를 만듭니다. 상태 안내는 글자만 바꾸면 되므로 `textContent`를 씁니다. 카드에 들어가는 저장소 이름·설명 등은 `escapeHtml()`을 거쳐 데이터가 HTML 태그로 해석되는 것을 막습니다.

## 과제 목표 6가지 — 내 코드로 설명하기

### 1. 시맨틱 태그를 왜 쓰고, 어떤 기준으로 구조를 나눴나요?

태그 이름으로 콘텐츠의 역할을 전달하기 위해 사용했습니다. `index.html`에서 페이지 상단은 `header`, 주요 메뉴는 `nav`, 핵심 내용은 `main`, 하단 정보는 `footer`로 나눴습니다. `main` 안에서는 제목과 주제가 바뀌는 지점마다 `section`을 사용했습니다. 프로젝트 카드 하나는 이름·설명·링크가 있어 독립적으로 읽을 수 있으므로 `article`로 만들었습니다. 이렇게 하면 화면 읽기 프로그램으로 메뉴나 본문을 찾기 쉽고, 코드를 읽을 때도 각 영역의 역할을 알 수 있습니다.

### 2. Flexbox와 Grid는 어떻게 다르고, 언제 각각 선택하나요?

Flexbox는 **한 방향의 정렬**이 중요할 때 선택합니다. 상단에서는 로고와 메뉴, 버튼을 가로 한 줄에 배치해야 해서 Flexbox를 사용했습니다. Grid는 **행과 열의 배치**가 중요할 때 선택합니다. 프로젝트 카드는 여러 줄에 걸쳐 열을 맞춰야 해서 Grid를 사용했습니다. 화면 너비에 따라 열 개수가 달라지는 것은 `repeat(auto-fit, minmax(...))`로 처리했습니다.

### 3. DOM 요소를 선택하고 클릭 이벤트를 어떻게 연결했나요?

`querySelector("#menu")`로 DOM에 있는 버튼을 찾아 `menuButton`에 담았습니다. 그다음 `menuButton.addEventListener("click", ...)`로 클릭했을 때 실행할 함수를 등록했습니다. 브라우저가 클릭을 감지하면 등록된 함수가 실행되고, 그 함수 안에서 메뉴의 `active` 클래스를 바꿉니다.

### 4. 화살표 함수, 구조분해 할당, 배열 메서드는 왜 쓰고 어떻게 사용하나요?

- **화살표 함수**는 클릭 뒤에 할 일을 짧게 묶을 때 사용했습니다. `addEventListener("click", () => { ... })`의 `() => { ... }`가 클릭 때 실행할 함수입니다.
- **구조분해 할당**은 객체 속성을 반복해서 쓰는 일을 줄입니다. `const { status, repositories } = projectState;`로 요청 상태와 저장소 배열을 한 줄에서 꺼냈습니다.
- **`map`과 `filter`**는 배열을 다룰 때 쓰는 메서드입니다. 이 프로젝트에서는 `repositories.map(repositoryCard)`로 저장소마다 카드 HTML을 하나씩 만들었습니다. Python 저장소만 골라 보여주고 싶다면 `repositories.filter((repo) => repo.language === "Python")`처럼 조건을 줄 수 있습니다. 언어 필터는 개념을 설명하기 위한 예시입니다.

### 5. 비동기 요청과 로딩·성공·실패 화면은 어떻게 구현했나요?

`loadProjects()`가 먼저 상태를 `loading`으로 바꾸고 로딩 문구를 표시합니다. 이어서 `await fetch(...)`로 GitHub 응답을 기다리고, 정상 응답이면 `await response.json()`으로 저장소 데이터를 읽습니다. 기다리는 동안 스크롤 같은 다른 조작은 계속할 수 있습니다. 성공하면 카드를 그리고, 배열이 비어 있으면 빈 목록 안내를 표시합니다. 네트워크 요청이 실패하거나 `response.ok`가 거짓이어서 오류를 던지면 `catch`에서 `error`로 바꾸고 오류 문구와 **다시 시도** 버튼을 표시합니다.

### 6. 이벤트 → 상태 변경 → DOM 업데이트가 한 기능에서 어떻게 이어지나요?

다크 모드를 예로 들면 **버튼 클릭이 이벤트**입니다. 클릭 함수에서 **`theme`을 `"dark"`로 바꾸는 것이 상태 변경**입니다. 이어서 `renderTheme()`이 **`<html>`의 `data-theme`과 버튼 기호를 바꾸는 것이 DOM 업데이트**입니다. 브라우저가 새 CSS 규칙을 적용하면 화면이 어두워집니다. React에서는 같은 흐름을 상태 변경 함수로 시작하고, React가 컴포넌트를 다시 계산해 필요한 DOM 변경을 적용합니다.

## 과제 목표에 나온 용어 정리

| 용어 | 쉬운 뜻과 이 프로젝트의 예 |
| --- | --- |
| **시맨틱 태그** | 내용의 역할을 이름으로 알려주는 HTML 태그입니다. 상단은 `header`, 메뉴는 `nav`, 핵심 내용은 `main`, 주제별 묶음은 `section`, 프로젝트 카드 하나는 `article`, 하단은 `footer`로 구분합니다. 코드 읽기와 화면 읽기 프로그램의 탐색에 도움이 됩니다. |
| **Flexbox** | 주로 가로나 세로 한 방향으로 요소를 정렬합니다. 상단 로고와 메뉴·버튼을 가로로 배치하는 데 사용합니다. |
| **Grid** | 행과 열을 기준으로 요소를 배치합니다. 프로젝트 카드 목록에 사용하며, `auto-fit`과 `minmax()`로 화면 너비에 따라 열 수를 조정합니다. |
| **DOM 선택과 이벤트 연결** | `querySelector()`는 조건에 맞는 첫 요소, `querySelectorAll()`은 일치하는 요소 목록을 찾습니다. `addEventListener()`는 클릭이나 입력이 발생할 때 실행할 함수를 등록합니다. |
| **화살표 함수** | 함수를 `=>`로 쓰는 문법입니다. `() => { ... }`는 입력을 받지 않는 함수이고, `(field) => { ... }`는 입력칸 객체 하나를 받는 함수입니다. 클릭 처리나 배열 순회에 사용합니다. |
| **구조분해 할당** | 객체에서 필요한 속성을 꺼내 변수로 만듭니다. `const { status, repositories } = projectState;`는 `projectState.status`와 `projectState.repositories`를 각각 꺼내는 한 줄입니다. |
| **배열 메서드** | `map`은 각 항목을 바꿔 새 배열을 만들고, `filter`는 조건을 통과한 항목을 모아 새 배열을 만듭니다. `forEach`는 각 항목에 같은 작업을 실행합니다. 이 프로젝트에서는 `map`으로 카드를 만들고 `forEach`로 입력 이벤트를 등록합니다. |
| **비동기 처리와 상태 관리** | 응답이 올 때까지 기다리는 동안에도 화면을 사용할 수 있습니다. 로딩·성공·빈 목록·오류에 맞춰 상태값을 정하고, 같은 렌더링 함수가 각 화면을 보여줍니다. |

배열 메서드의 차이를 작은 예제로 보면 다음과 같습니다. `filter` 예시는 학습용이며, 현재 포트폴리오에는 언어 필터가 없습니다.

```js
const names = ["Basic_1_1", "Start_Mission3"];

names.map((name) => name.toUpperCase()); // ["BASIC_1_1", "START_MISSION3"]
names.filter((name) => name.startsWith("Start")); // ["Start_Mission3"]
names.forEach((name) => console.log(name)); // 두 이름을 하나씩 출력
```

## React, Vue, Angular는 어떻게 다를까?

**컴포넌트**는 버튼이나 프로젝트 카드처럼 화면을 이루는 재사용 가능한 조각입니다. React, Vue, Angular는 이런 조각을 조립해 화면을 만들고, 상태가 달라지면 그 상태를 사용하는 화면을 갱신할 수 있게 해 줍니다.

| 도구 | 어떤 도구인가 | 화면과 상태를 연결하는 대표 방식 |
| --- | --- | --- |
| **React** | 화면을 구성하는 UI 라이브러리입니다. | 컴포넌트에서 보통 JSX로 화면을 표현하고, `useState`의 상태 변경 함수로 다시 렌더링을 요청합니다. [React 공식 문서](https://react.dev/learn/render-and-commit) |
| **Vue** | HTML과 비슷한 템플릿을 사용하는 프레임워크입니다. | `ref` 같은 반응형 값이 바뀌면 그 값을 사용하는 템플릿의 화면이 갱신됩니다. [Vue 공식 문서](https://vuejs.org/guide/extras/reactivity-in-depth) |
| **Angular** | 컴포넌트·라우팅·폼 등을 함께 제공하는 프레임워크입니다. | 주로 TypeScript로 컴포넌트를 작성하고 HTML 템플릿을 사용합니다. `signal` 같은 상태값을 템플릿에서 읽으면 값이 바뀔 때 화면에 반영됩니다. [Angular 공식 문서](https://angular.dev/essentials) |

이 포트폴리오에서는 버튼을 누르면 **상태를 바꾸고 `renderTheme()`을 호출해 DOM을 직접 갱신**합니다. React에서 같은 기능을 만들 때는 **테마 상태에 따라 화면이 어떻게 보여야 하는지** 컴포넌트에 작성합니다. 버튼이 상태를 바꾸면 React가 컴포넌트를 다시 계산하고 필요한 DOM 변경을 적용합니다.


## 반응형 설정과 동작 확인

| 항목 | 기준과 확인 방법 |
| --- | --- |
| 화면 너비 | 768px부터 태블릿 배치와 가로 메뉴가 적용되고, 1024px부터 데스크톱 여백과 프로젝트 카드 기준 너비가 적용됩니다. |
| 메뉴 | 모바일에서 햄버거를 두 번 눌러 열고 닫습니다. 링크를 누르면 메뉴가 닫히고 섹션으로 이동합니다. |
| 스크롤 | 60px부터 헤더 배경이 달라지고 300px부터 맨 위 버튼이 표시됩니다. |
| 등장 효과 | Intersection Observer 임계값은 0.2입니다. 동작 줄이기 설정을 켜면 부드러운 스크롤과 전환 효과가 줄어듭니다. |
| 테마 | 전환하고 새로고침해 선택이 유지되는지 확인합니다. 첫 방문에는 시스템 테마를 따릅니다. |
| 폼 | 빈 제출, 잘못된 이메일, 정상 입력을 각각 확인합니다. |
| API | 연결한 계정으로 카드가 표시되는지 확인합니다. 네트워크를 느리게 하면 로딩 상태, 오프라인에서 오류와 재시도 버튼, 공개 저장소가 없는 계정에서 빈 상태를 확인할 수 있습니다. |

## GitHub Pages 배포

**대상 저장소**　[goodday-min/Basic_1_1](https://github.com/goodday-min/Basic_1_1)

**예상 배포 주소**　`https://goodday-min.github.io/Basic_1_1/` (실제 게시 여부 확인 필요)

1. 본인 GitHub 사용자명을 설정한 뒤, `index.html`이 저장소 최상위에 위치하도록 프로젝트 내용을 커밋합니다.
2. 저장소 **Settings → Pages**에서 **Deploy from a branch**를 선택합니다.
3. **Branch**를 `main`, 폴더를 `/(root)`로 선택해 저장합니다.
4. 배포가 완료되면 Pages의 **Visit site**에서 실제 주소를 확인해 README에 넣고, 모바일 메뉴와 다크 모드, 프로젝트 카드, 폼 검증을 다시 확인합니다.

[GitHub Pages 공식 문서](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 스크린샷

브라우저에서 사이트를 열 수 있는 환경에서 데스크톱과 모바일 화면을 각각 캡처한 뒤 이곳에 추가합니다.
