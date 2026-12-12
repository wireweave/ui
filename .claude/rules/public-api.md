---
paths:
  - 'src/index.ts'
  - 'src/server.ts'
  - 'src/spec/index.ts'
  - 'src/canvas/index.ts'
  - 'src/graph/index.ts'
---

# 공개 API 계약

공개 경로는 `package.json`의 `exports`를 따른다. 메인과 `/spec`, `/canvas`, `/graph`의 심볼은 각 진입 파일에서 확인한다. SSR 초기화 함수 `getThemeInitScript`는 `/server`에서 가져온다. 번들 CSS는 `/styles`, 토큰 원본은 `/styles/theme`으로 불러온다. 기존 별칭도 호환성 검사에 포함한다.

## 새 컴포넌트 추가 절차

1. `src/components/<name>.tsx` 작성 (`radix-cva.md` 패턴)
2. `src/index.ts` 에 export
3. `src/stories/<Name>.stories.tsx` 추가 (`storybook.md` 패턴)
4. 라이트 / 다크 양쪽 시각 검증
5. 공개 사용 예제는 README에서 확인할 수 있게 한다.

## BREAKING 변경

다음은 BREAKING:

- 기존 컴포넌트의 props rename / 제거
- variant / size 옵션 제거
- default 값 변경
- 컴포넌트 자체 제거 / rename
- entry subpath 변경 (예: `@wireweave/ui/server` 의 export 제거)

다음은 minor:

- 새 컴포넌트 / variant / size / prop (옵셔널) 추가
- 새 시맨틱 토큰 추가 (기존 토큰 변경은 minor 또는 major — 외형 변경 정도에 따라)
- 새 entry subpath 추가

다음은 patch:

- 시각 회귀 (의도된 토큰 미세 조정 외에는 patch 로 처리하지 말 것)
- 버그 수정
- 내부 리팩터

## 소비자 영향 평가

독립 소비 예제에서 기존 import와 변경된 사용법을 모두 확인한다. 실제 소비 앱의 채택은 그 앱이 설치한 버전과 동작으로 판정한다. 변경 검증으로 패키지 발행이나 소비 앱 변경 권한이 생기지 않는다.

공통 표현과 조작은 이 패키지에서 관리한다. 앱별 업무 흐름은 소비자가 조합하고 여러 소비자에 필요한 동작만 기존 사용법과의 호환성을 확인한 뒤 공통화한다.
