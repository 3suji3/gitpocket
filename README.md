<p align="center">
  <img src="public/banner.svg" alt="GitPocket Banner" width="100%"/>
</p>

<p align="center">
  <img src="public/gitpocket_icon.png" alt="GitPocket Icon" width="72"/>
</p>

<h1 align="center">GitPocket</h1>

<p align="center">
  개념 · 명령어 · 에러를 연결해서 이해하는 Git 도구
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white"/>
  <img src="https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white"/>
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white"/>
</p>

<br>

## 무엇인가요?

Git을 배우다 보면 이런 순간이 자주 옵니다.

- "이 명령어 뭐였더라… 또 검색해야 하나"
- "에러가 떴는데 뭐가 문제인지 모르겠어"
- "merge랑 rebase가 뭐가 다르지?"

**GitPocket**은 이런 상황을 위해 만든 Git 레퍼런스 앱입니다.  
명령어마다 **쉬운 설명 · 비유 · 위험도 · 예시**를 함께 제공하고,  
에러는 원인과 상황별 해결 단계까지 정리되어 있습니다.

<br>

## 주요 기능

| 기능 | 설명 |
|------|------|
| ⎇ **명령어/개념** | 카테고리별 Git 명령어 탐색. 쉬운 설명 · 비유 · 위험도 · 터미널 예시 제공 |
| ❗ **에러 해결** | 자주 발생하는 Git 에러의 원인과 상황별 해결 단계 정리 |
| ⚡ **템플릿** | 자주 쓰는 Git 워크플로우를 복사해서 바로 사용 |
| 🔄 **비교** | `merge` vs `rebase`, `reset` vs `revert` 등 헷갈리는 개념 나란히 비교 |
| 🧭 **상황 진단** | 지금 어떤 상황인지 고르면 관련 명령어 · 에러를 추천 |
| 🔍 **통합 검색** | 명령어명, 설명, 에러 메시지 등 전체 데이터를 한 번에 검색 |
| 🕐 **최근 본 항목** | 마지막으로 조회한 항목을 빠르게 다시 접근 |

<br>

### 명령어 카테고리

`시작하기` · `작업 저장하기` · `원격 저장소와 주고받기` · `브랜치 다루기` · `되돌리기/복구하기` · `상태 확인/기록 보기` · `개념 사전`

### 에러 카테고리

`push/pull 문제` · `브랜치 문제` · `원격 저장소 연결 문제` · `commit/add 문제` · `되돌리기/복구 문제` · `merge/rebase 충돌` · `꼬인 상태`

<br>

## 시작하기

```bash
# 저장소 클론
git clone https://github.com/3suji3/gitpocket.git
cd gitpocket

# 의존성 설치
npm install

# 개발 서버 실행 (http://localhost:5173)
npm run dev
```

빌드가 필요한 경우:

```bash
npm run build
npm run preview
```

<br>

## 기술 스택

| 항목 | 내용 |
|------|------|
| 프레임워크 | React 19 |
| 언어 | TypeScript 5.7 |
| 빌드 도구 | Vite 6 |
| 스타일 | Vanilla CSS |

<br>

## 프로젝트 구조

```
gitpocket/
├── public/
│   ├── banner.svg            # GitHub README 배너
│   └── gitpocket_icon.png    # 앱 아이콘
└── src/
    ├── components/           # UI 컴포넌트 (카드, 검색바, 툴팁, 진단 등)
    ├── data/                 # Git 명령어 · 에러 · 템플릿 · 비교 데이터
    ├── hooks/                # 커스텀 훅 (useRecent 등)
    └── pages/                # 페이지 컴포넌트 (Home, GitDetail, ErrorDetail)
```
