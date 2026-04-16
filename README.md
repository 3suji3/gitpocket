<p align="center">
  <img src="public/banner.svg" alt="GitPocket Banner" width="100%"/>
</p>

<p align="center">
  <img src="public/gitpocket_icon.png" alt="GitPocket Icon" width="64"/>
</p>

<h2 align="center">GitPocket</h2>

<p align="center">
  Git 명령어가 헷갈릴 때, 에러가 터졌을 때, 개념이 이해 안 될 때<br/>
  검색 없이 바로 찾아보는 <b>개인용 Git 레퍼런스 앱</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white"/>
  <img src="https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white"/>
  <img src="https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white"/>
</p>

<br/>

## 이런 분께 필요해요

> "commit 했는데 왜 GitHub에 안 올라가지?"  
> "rebase랑 merge가 뭐가 다르지?"  
> "force push 했다가 팀원 코드가 사라졌어요..."  
> "HEAD가 분리됐다는 게 무슨 뜻이야?"

Git을 쓰다 보면 명령어를 몰라서가 아니라 **상황을 이해 못해서** 막히는 경우가 더 많아요.  
GitPocket은 명령어 설명부터 실제 터지는 이상한 상황까지, 필요한 순간에 바로 찾을 수 있도록 정리한 앱입니다.

<br/>

## 주요 기능

| 기능 | 설명 |
|------|------|
| ⎇ **명령어 / 개념** | 카테고리별 Git 명령어. 쉬운 설명 · 비유 · 위험도 · 터미널 출력 예시까지 |
| 🔥 **고급 개념** | cherry-pick, Detached HEAD, force push 등 실무에서 자주 막히는 개념 |
| ❗ **에러 해결** | 에러 메시지 · 원인 · 상황별 해결 단계 |
| 🤔 **이상한 상황** | "브랜치 바꿨는데 파일이 사라졌어요" 같은 설명하기 어려운 상황 모음 |
| ⚡ **템플릿** | 자주 쓰는 Git 워크플로우를 복사해서 바로 사용 |
| 🔄 **비교** | merge vs rebase, reset vs revert 등 헷갈리는 개념 나란히 비교 |
| 🧭 **상황 진단** | 지금 어떤 상황인지 고르면 관련 명령어 · 에러를 즉시 추천 |
| 🔍 **통합 검색** | 명령어명 · 설명 · 에러 메시지를 한 번에 검색 |
| 💬 **개념 툴팁** | 설명 텍스트 안의 Git 키워드에 마우스를 올리면 간단한 설명 팝업 |

<br/>

## 데이터 현황

| 분류 | 카테고리 | 항목 수 |
|------|----------|---------|
| **명령어 / 개념** | 시작하기 · 작업 저장하기 · 원격 저장소 · 브랜치 · 되돌리기 · 상태 확인 · 개념 사전 · 고급 개념 | 28개 |
| **에러 / 상황** | push/pull · 브랜치 · 원격 연결 · commit/add · 되돌리기 · 충돌 · 꼬인 상태 · **이상한 상황** | 30개 |

<br/>

## 시작하기

```bash
# 저장소 클론
git clone https://github.com/3suji3/gitpocket.git
cd gitpocket

# 의존성 설치
npm install

# 개발 서버 실행 → http://localhost:5173
npm run dev
```

빌드가 필요한 경우:

```bash
npm run build
npm run preview
```

<br/>

## 기술 스택

| 항목 | 내용 |
|------|------|
| 프레임워크 | React 19 |
| 언어 | TypeScript 5.7 |
| 빌드 도구 | Vite 6 |
| 스타일 | Vanilla CSS |

<br/>

## 프로젝트 구조

```
gitpocket/
├── public/
│   ├── banner.svg              # GitHub README 배너
│   └── gitpocket_icon.png      # 앱 아이콘 (파비콘)
└── src/
    ├── components/
    │   ├── TextWithTooltip.tsx  # 개념 키워드 hover 툴팁
    │   ├── Diagnosis.tsx        # 상황 진단 모달
    │   ├── GitCard.tsx          # 명령어 카드
    │   ├── ErrorCard.tsx        # 에러 카드
    │   └── ...
    ├── data/
    │   ├── gitItems.ts          # Git 명령어 · 개념 데이터
    │   ├── errors.ts            # 에러 · 이상한 상황 데이터
    │   ├── templates.ts         # 워크플로우 템플릿
    │   └── comparisons.ts       # 개념 비교 데이터
    ├── hooks/
    │   └── useRecent.ts         # 최근 본 항목
    └── pages/
        ├── Home.tsx             # 메인 탭 페이지
        ├── GitDetail.tsx        # 명령어 상세 페이지
        └── ErrorDetail.tsx      # 에러 상세 페이지
```