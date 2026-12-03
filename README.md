# 청용의 개발 일기

HTML, CSS, JavaScript만으로 만든 개인 블로그 정적 사이트입니다.

## 주요 기능

- 메인 페이지에 블로그 제목과 글 목록 카드 3개 표시
- URL의 `?id=` 쿼리값에 따라 상세 글 표시
- 존재하지 않는 id 접근 시 안내 화면 제공
- 데스크톱과 모바일 환경을 고려한 반응형 디자인
- `posts.js` 한 곳에서 글 제목, 날짜, 요약, 본문 관리

## 실행 방법

별도의 빌드나 프레임워크 없이 브라우저에서 `index.html`을 열면 됩니다.

VS Code에서 Live Server를 사용하면 새로고침 없이 변경 사항을 확인할 수 있습니다.

```text
index.html  메인 글 목록 페이지
post.html   글 상세 페이지
style.css   전체 디자인과 반응형 스타일
posts.js    글 데이터
```

## 글 추가 방법

`posts.js`의 `posts` 배열에 다음 필드를 가진 객체를 추가합니다.

- `id`: 상세 페이지 주소에 사용할 고유 값
- `title`: 글 제목
- `date`: 작성 날짜
- `summary`: 목록과 상세 페이지에 표시할 요약
- `body`: 문단 문자열로 구성된 본문 배열

예: `post.html?id=today-i-learned`
