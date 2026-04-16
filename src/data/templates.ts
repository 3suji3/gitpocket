export interface CommandTemplate {
  id: string;
  title: string;
  description: string;
  emoji: string;
  steps: {
    command: string;
    explanation: string;
  }[];
  tags: string[];
}

export const templates: CommandTemplate[] = [
  {
    id: "basic-workflow",
    title: "기본 작업 흐름",
    description: "파일 수정 → 저장 → GitHub 올리기",
    emoji: "📦",
    steps: [
      { command: "git status", explanation: "현재 상태 확인" },
      { command: "git add .", explanation: "변경된 파일 전체 staging" },
      { command: "git commit -m '변경 내용 설명'", explanation: "로컬에 저장" },
      { command: "git push origin main", explanation: "GitHub에 업로드" },
    ],
    tags: ["기초", "매일 쓰는"],
  },
  {
    id: "new-branch-workflow",
    title: "새 브랜치로 작업하기",
    description: "기능 개발 시 main을 건드리지 않는 안전한 방법",
    emoji: "🌿",
    steps: [
      { command: "git switch -c feature/기능이름", explanation: "새 브랜치 생성 + 이동" },
      { command: "git add .", explanation: "변경 파일 staging" },
      { command: "git commit -m '기능: 설명'", explanation: "커밋" },
      { command: "git push -u origin feature/기능이름", explanation: "원격에 브랜치 생성 + push" },
    ],
    tags: ["브랜치", "협업"],
  },
  {
    id: "first-github-connect",
    title: "로컬 → GitHub 처음 연결하기",
    description: "git init 후 GitHub에 처음 올리는 전체 흐름",
    emoji: "🚀",
    steps: [
      { command: "git init", explanation: "로컬 저장소 초기화" },
      { command: "git add .", explanation: "전체 파일 추가" },
      { command: "git commit -m 'first commit'", explanation: "첫 커밋" },
      { command: "git branch -M main", explanation: "브랜치 이름을 main으로" },
      { command: "git remote add origin https://github.com/유저명/저장소명.git", explanation: "GitHub 주소 연결" },
      { command: "git push -u origin main", explanation: "처음 push + upstream 설정" },
    ],
    tags: ["시작", "초기 설정"],
  },
  {
    id: "pull-before-work",
    title: "작업 시작 전 최신 코드 받기",
    description: "팀 프로젝트에서 매일 작업 시작할 때",
    emoji: "⬇️",
    steps: [
      { command: "git switch main", explanation: "main 브랜치로 이동" },
      { command: "git pull origin main", explanation: "최신 코드 받기" },
      { command: "git switch -c feature/오늘작업", explanation: "새 브랜치 생성 후 이동" },
    ],
    tags: ["협업", "팀 프로젝트"],
  },
  {
    id: "undo-last-commit",
    title: "마지막 커밋 취소 (push 전)",
    description: "커밋 실수했을 때 되돌리기",
    emoji: "↩️",
    steps: [
      { command: "git log --oneline -3", explanation: "최근 커밋 확인" },
      { command: "git reset --soft HEAD~1", explanation: "커밋 취소 (변경사항은 유지)" },
      { command: "git status", explanation: "현재 상태 확인" },
    ],
    tags: ["되돌리기", "실수 복구"],
  },
  {
    id: "resolve-push-reject",
    title: "push 거절됐을 때 해결",
    description: "팀원이 먼저 push해서 내 push가 막혔을 때",
    emoji: "🔧",
    steps: [
      { command: "git pull origin main", explanation: "원격 변경사항 먼저 가져오기" },
      { command: "# 충돌 있으면 파일 열어서 해결", explanation: "" },
      { command: "git add .", explanation: "해결된 파일 staging" },
      { command: "git commit -m 'merge: 충돌 해결'", explanation: "merge 커밋" },
      { command: "git push origin main", explanation: "다시 push" },
    ],
    tags: ["에러 해결", "push"],
  },
  {
    id: "stash-switch-branch",
    title: "작업 중 브랜치 바꾸기",
    description: "커밋 안 하고 브랜치를 바꿔야 할 때",
    emoji: "🗄️",
    steps: [
      { command: "git stash", explanation: "현재 변경사항 임시 보관" },
      { command: "git switch 다른브랜치", explanation: "브랜치 이동" },
      { command: "# 급한 일 처리 후...", explanation: "" },
      { command: "git switch 원래브랜치", explanation: "원래 브랜치로 돌아오기" },
      { command: "git stash pop", explanation: "보관했던 작업 복구" },
    ],
    tags: ["브랜치", "stash"],
  },
  {
    id: "recover-deleted-code",
    title: "날린 코드 복구하기",
    description: "reset --hard 후 코드가 사라졌을 때",
    emoji: "🚑",
    steps: [
      { command: "git reflog", explanation: "HEAD 이동 기록 전체 확인" },
      { command: "# HEAD@{N} 에서 복구할 시점 확인", explanation: "" },
      { command: "git reset --hard HEAD@{2}", explanation: "해당 시점으로 복구" },
    ],
    tags: ["복구", "실수 복구"],
  },
];
