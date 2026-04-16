export interface ComparisonPair {
  id: string;
  leftId: string;   // gitItem id
  rightId: string;
  leftTitle: string;
  rightTitle: string;
  summary: string;  // 한 줄 차이 요약
  points: {
    aspect: string;
    left: string;
    right: string;
  }[];
  whenLeft: string;  // 왼쪽을 쓸 때
  whenRight: string; // 오른쪽을 쓸 때
  memoryTip: string; // 한 줄 기억법
}

export const comparisons: ComparisonPair[] = [
  {
    id: "pull-vs-fetch",
    leftId: "git-pull",
    rightId: "git-fetch",
    leftTitle: "git pull",
    rightTitle: "git fetch",
    summary: "pull은 가져오고 합치고, fetch는 가져오기만 해",
    points: [
      { aspect: "하는 일", left: "다운로드 + merge", right: "다운로드만" },
      { aspect: "내 코드 변경", left: "O (자동 merge)", right: "X (변경 없음)" },
      { aspect: "충돌 가능성", left: "있음", right: "없음" },
      { aspect: "위험도", left: "🟡 주의", right: "🟢 안전" },
    ],
    whenLeft: "팀원 코드를 바로 내 브랜치에 반영하고 싶을 때",
    whenRight: "원격에 뭐가 왔는지 먼저 확인하고 싶을 때",
    memoryTip: "pull = 집 안으로 가져오기 / fetch = 문 앞에서 확인만",
  },
  {
    id: "merge-vs-rebase",
    leftId: "git-merge",
    rightId: "git-rebase",
    leftTitle: "git merge",
    rightTitle: "git rebase",
    summary: "merge는 합친 흔적이 남고, rebase는 일직선으로 정리돼",
    points: [
      { aspect: "히스토리", left: "분기 흔적 남음", right: "일직선 깔끔" },
      { aspect: "추가 커밋", left: "merge 커밋 생김", right: "없음" },
      { aspect: "공유 브랜치", left: "✅ 사용 가능", right: "❌ 위험" },
      { aspect: "위험도", left: "🟡 주의", right: "🔴 위험" },
    ],
    whenLeft: "협업 브랜치에서 안전하게 합칠 때",
    whenRight: "혼자 쓰는 feature 브랜치를 최신으로 맞출 때",
    memoryTip: "merge = 두 강이 합류 / rebase = 강줄기를 다시 파기",
  },
  {
    id: "reset-vs-revert",
    leftId: "git-reset",
    rightId: "git-revert",
    leftTitle: "git reset",
    rightTitle: "git revert",
    summary: "reset은 히스토리를 지우고, revert는 새 커밋으로 되돌려",
    points: [
      { aspect: "히스토리", left: "커밋이 사라짐", right: "새 되돌리기 커밋 생김" },
      { aspect: "push 후 사용", left: "❌ 위험", right: "✅ 안전" },
      { aspect: "협업 중 사용", left: "❌ 팀원 영향", right: "✅ 안전" },
      { aspect: "위험도", left: "🔴 위험", right: "🟢 안전" },
    ],
    whenLeft: "push 전, 혼자 쓰는 브랜치에서 커밋 완전히 취소할 때",
    whenRight: "이미 push된 커밋을 되돌려야 할 때 (협업 중)",
    memoryTip: "reset = 게임 세이브 삭제 / revert = 정정 제출",
  },
  {
    id: "commit-vs-push",
    leftId: "git-commit",
    rightId: "git-push",
    leftTitle: "git commit",
    rightTitle: "git push",
    summary: "commit은 로컬 저장, push는 GitHub 업로드",
    points: [
      { aspect: "저장 위치", left: "내 컴퓨터(로컬)", right: "GitHub(원격)" },
      { aspect: "인터넷 필요", left: "X", right: "O" },
      { aspect: "남들이 볼 수 있나", left: "X", right: "O" },
      { aspect: "위험도", left: "🟢 안전", right: "🟡 주의" },
    ],
    whenLeft: "파일 변경을 저장 포인트로 남기고 싶을 때",
    whenRight: "팀원에게 공유하거나 GitHub에 올리고 싶을 때",
    memoryTip: "commit = 노트에 적기 / push = 선생님께 제출",
  },
  {
    id: "checkout-vs-switch",
    leftId: "git-checkout",
    rightId: "git-checkout",
    leftTitle: "git checkout",
    rightTitle: "git switch",
    summary: "checkout은 구버전 다목적 명령어, switch는 브랜치 전용 신버전",
    points: [
      { aspect: "도입 시기", left: "오래된 방식", right: "Git 2.23+ 신버전" },
      { aspect: "브랜치 이동", left: "✅ 가능", right: "✅ 가능 (전문화)" },
      { aspect: "파일 복구", left: "✅ 가능", right: "❌ 불가 (restore 써)" },
      { aspect: "추천 여부", left: "구버전 코드에서", right: "신규 프로젝트에서" },
    ],
    whenLeft: "오래된 코드베이스나 파일 복구가 필요할 때",
    whenRight: "브랜치 이동/생성만 할 때 (더 명확함)",
    memoryTip: "switch = 브랜치 전환 전용 / checkout = 스위스 군용 칼",
  },
  {
    id: "add-vs-commit",
    leftId: "git-add",
    rightId: "git-commit",
    leftTitle: "git add",
    rightTitle: "git commit",
    summary: "add는 장바구니에 담기, commit은 결제하기",
    points: [
      { aspect: "역할", left: "파일을 staging에 올리기", right: "staging 파일을 저장" },
      { aspect: "저장 여부", left: "X (임시)", right: "O (확정)" },
      { aspect: "메시지", left: "없음", right: "필요 (-m '메시지')" },
      { aspect: "취소 방법", left: "git restore --staged", right: "git reset HEAD~1" },
    ],
    whenLeft: "저장할 파일을 선택할 때",
    whenRight: "선택한 파일을 실제로 저장할 때",
    memoryTip: "add = 장바구니 / commit = 결제 완료",
  },
];
