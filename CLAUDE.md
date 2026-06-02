# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 개발 명령어

```bash
# 개발 서버 시작 (http://localhost:5173)
npm run dev

# 프로덕션 빌드
npm run build

# 빌드 결과 미리보기
npm run preview

# ESLint 실행
npm run lint
```

테스트 프레임워크 없음. UI 검증은 Playwright MCP 플러그인으로 수행.

## 프로젝트 개요

서울·경기 고등학교 비교 앱 (HighVS). Vite + React (TypeScript 없음), 모바일 퍼스트 (390px 기준), 라우터 없이 단일 페이지 SPA.

## 아키텍처

### 라우팅 — 화면 전환

`App.jsx`의 `Router` 컴포넌트가 `state.screen` 값에 따라 6개 화면 중 하나를 렌더링. `react-router-dom` 없음.

```
state.screen: 'home' | 'search' | 'detail' | 'compare' | 'vs' | 'fav'
```

화면 이동은 반드시 `useApp()`에서 꺼낸 `go(screen)` 또는 `goDetail(id)` 헬퍼를 사용. `dispatch({ type: 'GO_SCREEN' })` 직접 호출 금지.

### 전역 상태 — AppContext

`src/context/AppContext.jsx`가 앱 전체 상태를 관리. `useReducer` 기반.

```
state.schools     — 현재 표시 중인 학교 배열 (Supabase 또는 내장 데이터)
state.dbStatus    — 'loading' | 'ok' | 'error' | 'fallback'
state.detailId    — 상세 화면에서 볼 학교 id
state.cmpList     — 비교 목록 id 배열 (최대 3개)
state.favs        — 찜 목록 id 배열 (localStorage 'hv_fav' 동기화)
state.search      — { query, region, type } 검색 필터
state.vsState     — VS 배틀 진행 상태 (step 1→2→3→4)
state.toast       — { msg, visible } 토스트 알림
```

컴포넌트에서 학교 객체가 필요할 때는 반드시 `const { getSchool } = useApp()`으로 꺼낸 함수를 사용. `SCHOOLS`를 직접 import하면 Supabase에서 로드된 최신 데이터를 반영하지 못함.

### 데이터 계층 — schools.js

`src/data/schools.js`가 두 가지 역할:
1. **내장 폴백 데이터** — `RAW_SCHOOLS` 배열 + `DD` 객체 합쳐서 `SCHOOLS` export. Supabase 연결 불가 시 사용.
2. **Supabase 연동 함수** — `fetchSchoolsFromSupabase(client)`, `mapDbRow(row)`.

학교 객체 구조:
```js
{
  id, name, region, district, type, gender, established, tuition,
  subway, grades, features, programs,       // 기본 정보
  university: { sky, medical, top10, overseas } | null,  // 입시 실적
  students: { grade1, grade2, grade3? }     // 학년별 남녀 인원
}
```

`university`와 `students`가 `null`인 학교(주로 일반고)는 해당 항목을 UI에서 숨김.

### Supabase 연동

`.env` 파일에 아래 두 변수가 있어야 Supabase 모드로 동작:
```
VITE_SUPABASE_URL=https://eeuqwzbvgjauyypnhbxn.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_...
```

`src/lib/supabase.js`의 `isConfigured`가 `false`이면 내장 데이터로 폴백. 앱은 두 모드 모두 동작.

Supabase `schools` 테이블 스키마는 `supabase/schema.sql` 참고. 주의: DB의 학교 ID가 `src/data/schools.js`의 ID와 반드시 일치해야 함.

### VS 배틀 흐름

`BattleScreen.jsx`는 `vsState.step`에 따라 4단계 컴포넌트를 렌더:
- Step 1: 비교 기준 선택 (`BATTLE_ITEMS` from `src/data/battleItems.js`)
- Step 2: A팀 학교 선택 (`SchoolPicker team="A"`)
- Step 3: B팀 학교 선택 (`SchoolPicker team="B"`)
- Step 4: 결과 (`Result`)

배틀 기준 추가·수정은 `src/data/battleItems.js`만 변경하면 됨.

### 디자인 시스템

모든 색상, 타이포그래피, 간격, 반경, 그림자, 애니메이션 값은 `src/index.css`의 CSS Custom Properties로 정의. 컴포넌트에서는 하드코딩 금지, `var(--c-primary)` 형태로 사용.

주요 변수:
- 레이아웃: `--nav-height: 60px`, `--header-height: 52px`, `--touch-min: 44px`
- 배틀 전용: `--c-battle-a` (파랑), `--c-battle-b` (빨강), `--c-battle-win` (노랑)
- 폰트: `--font-main` (Noto Sans KR), `--font-battle` (Black Han Sans)

### Chart.js 사용

`DetailScreen`의 학년별 학생 수 막대 차트, `CompareScreen`의 레이더 차트에만 사용. 화면 전환 시 차트 인스턴스를 반드시 `destroy()` 호출 후 재생성 (`chartInstance.useRef`로 관리).

## 파일 구조 핵심

```
src/
  context/AppContext.jsx   — 전역 상태 (유일한 상태 관리 위치)
  data/schools.js          — 170개 학교 내장 데이터 + Supabase 함수
  data/battleItems.js      — VS 배틀 비교 기준 6개
  lib/supabase.js          — Supabase 클라이언트 (isConfigured 가드)
  screens/                 — 6개 화면 컴포넌트
  components/              — 공통 컴포넌트
  index.css                — 디자인 시스템 CSS 변수 전체
```

## 학교 데이터 수정

**소수 추가/수정**: Supabase 대시보드 Table Editor에서 직접 수정 → 앱 자동 반영.

**대량 추가**: `src/data/schools.js`의 `RAW_SCHOOLS`와 `DD` 객체를 동시에 수정하고, Supabase MCP `execute_sql`로 INSERT도 실행해야 함. 두 곳의 ID가 일치하지 않으면 찜·비교 기능이 오작동.
