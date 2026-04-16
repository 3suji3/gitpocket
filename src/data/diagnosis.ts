export interface DiagnosisOption {
  id: string;
  label: string;
  emoji: string;
  description: string;
  errorIds: string[];       // 관련 에러 ID
  gitIds: string[];         // 관련 Git 항목 ID
  templateId?: string;      // 추천 템플릿
  nextMessage: string;      // 진단 후 메시지
}

export const diagnosisOptions: DiagnosisOption[] = [
  {
    id: "push-fail",
    label: "push가 안됨",
    emoji: "🚫",
    description: "git push 했는데 오류가 남",
    errorIds: ["push-failed-refs", "push-non-fast-forward", "push-no-upstream", "permission-denied-ssh", "https-auth-failed"],
    gitIds: ["git-push"],
    templateId: "resolve-push-reject",
    nextMessage: "push 관련 문제들을 모아봤어. 에러 메시지와 비교해봐!",
  },
  {
    id: "conflict",
    label: "충돌이 났어 (<<<< >>>> 보임)",
    emoji: "⚔️",
    description: "파일에 이상한 기호가 생겼어",
    errorIds: ["merge-conflict-content", "merge-conflict-delete-vs-modify", "rebase-conflict"],
    gitIds: ["git-merge", "git-rebase"],
    nextMessage: "충돌 상황이구나. 어떤 경우인지 골라봐!",
  },
  {
    id: "branch-weird",
    label: "브랜치가 이상해",
    emoji: "🌿",
    description: "브랜치를 잘못 탔거나, 없거나, 이상한 상태",
    errorIds: ["detached-head", "wrong-branch-commit", "branch-not-found", "stash-checkout-conflict"],
    gitIds: ["git-branch", "git-checkout"],
    nextMessage: "브랜치 관련 문제구나. 어떤 상황인지 봐봐!",
  },
  {
    id: "commit-issue",
    label: "commit/add 가 안됨",
    emoji: "📝",
    description: "저장이 안 되거나 이상하게 됨",
    errorIds: ["nothing-to-commit", "commit-message-fix", "gitignore-not-working", "unstage-file"],
    gitIds: ["git-add", "git-commit", "git-status"],
    templateId: "basic-workflow",
    nextMessage: "commit/add 관련 문제구나!",
  },
  {
    id: "undo-needed",
    label: "되돌리고 싶어",
    emoji: "↩️",
    description: "실수한 걸 취소하거나 복구하고 싶어",
    errorIds: ["undo-last-commit", "undo-pushed-commit", "recover-lost-code", "merge-abort"],
    gitIds: ["git-reset", "git-revert", "git-stash"],
    templateId: "undo-last-commit",
    nextMessage: "어떤 걸 되돌리고 싶은지 봐봐!",
  },
  {
    id: "github-connect",
    label: "GitHub 연결이 안됨",
    emoji: "🔌",
    description: "인증 오류, remote 오류, clone 안됨",
    errorIds: ["remote-not-found", "remote-url-wrong", "permission-denied-ssh", "https-auth-failed"],
    gitIds: ["git-remote-add", "git-clone"],
    templateId: "first-github-connect",
    nextMessage: "GitHub 연결 문제구나. 상황에 맞는 걸 골라봐!",
  },
  {
    id: "nothing-shows",
    label: "GitHub에 아무것도 안 올라와",
    emoji: "👻",
    description: "commit했는데 GitHub에 없음",
    errorIds: ["nothing-shows-on-github", "push-no-upstream"],
    gitIds: ["git-push", "git-commit"],
    templateId: "basic-workflow",
    nextMessage: "commit이랑 push를 헷갈린 것 같아. 확인해봐!",
  },
  {
    id: "totally-lost",
    label: "뭔가 꼬여서 모르겠어",
    emoji: "😵",
    description: "상황 자체를 모르겠음",
    errorIds: ["everything-broken", "status-confusing", "log-hard-to-read"],
    gitIds: ["git-status", "git-log", "git-reflog"],
    nextMessage: "일단 현재 상태 파악부터 해보자!",
  },
];
