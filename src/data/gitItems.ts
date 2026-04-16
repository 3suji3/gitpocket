export type DangerLevel = "safe" | "caution" | "danger";

export interface TerminalExample {
  command: string;
  output: string;
  interpretation: string; // 이 출력이 뜻하는 것
  nextAction?: string;    // 지금 뭘 해야 하는지
}

export interface GitItem {
  id: string;
  category: GitCategory;
  title: string;
  summary: string;
  easyExplanation: string;
  analogy: string;
  whenToUse: string;
  whenNotToUse?: string;     // 쓰면 안 되는 경우
  dangerLevel: DangerLevel;  // 위험도
  cautions?: string[];       // 주의사항
  exampleCommands: string[];
  terminalExample?: TerminalExample; // 터미널 출력 예시
  relatedConcepts: string[];
  confusingWith?: string[];
  nextRecommended?: string[]; // 다음에 많이 보는 것
}

export type GitCategory =
  | "시작하기"
  | "작업 저장하기"
  | "원격 저장소와 주고받기"
  | "브랜치 다루기"
  | "되돌리기/복구하기"
  | "상태 확인/기록 보기"
  | "개념 사전"
  | "고급 개념";

export const gitCategories: GitCategory[] = [
  "시작하기",
  "작업 저장하기",
  "원격 저장소와 주고받기",
  "브랜치 다루기",
  "되돌리기/복구하기",
  "상태 확인/기록 보기",
  "개념 사전",
  "고급 개념",
];

export const gitItems: GitItem[] = [
  // ── 시작하기 ─────────────────────────────────────────────────────────────
  {
    id: "git-init",
    category: "시작하기",
    title: "git init",
    summary: "현재 폴더를 Git 저장소로 초기화",
    easyExplanation: "Git한테 '이 폴더부터 버전관리 시작해줘'라고 알리는 첫 명령어야.",
    analogy: "빈 공책을 꺼내서 첫 페이지를 펼치는 것. 아직 아무것도 안 썼지만, 이제부터 기록할 준비가 된 거야.",
    whenToUse: "새 프로젝트를 로컬에서 처음 시작할 때.",
    whenNotToUse: "이미 GitHub에 저장소가 있으면 clone을 써. init 후 remote를 따로 연결해야 하는 번거로움이 생겨.",
    dangerLevel: "safe",
    exampleCommands: ["git init", "git init my-project"],
    terminalExample: {
      command: "git init",
      output: "Initialized empty Git repository in /Users/you/my-project/.git/",
      interpretation: ".git 폴더가 생겼어. 이제 이 폴더가 Git 저장소야.",
      nextAction: "git add . → git commit -m '첫 커밋'",
    },
    relatedConcepts: ["repository", "local-repository"],
    confusingWith: ["git-clone"],
    nextRecommended: ["git-config", "git-remote-add", "git-add"],
  },
  {
    id: "git-clone",
    category: "시작하기",
    title: "git clone",
    summary: "원격 저장소를 내 컴퓨터로 복사",
    easyExplanation: "GitHub에 있는 저장소를 내 컴퓨터에 통째로 복사해오는 거야. init이 아닌 clone을 쓰면 remote 연결도 자동으로 돼.",
    analogy: "구글 드라이브에 있는 폴더를 내 컴퓨터에 '다운로드'하는 것. 다운로드하면 원본과 연결도 유지돼.",
    whenToUse: "이미 GitHub에 있는 프로젝트를 가져올 때. 팀 프로젝트에 새로 합류할 때.",
    whenNotToUse: "아무것도 없는 새 프로젝트를 시작한다면 git init 써.",
    dangerLevel: "safe",
    exampleCommands: [
      "git clone https://github.com/user/repo.git",
      "git clone https://github.com/user/repo.git 폴더명",
    ],
    terminalExample: {
      command: "git clone https://github.com/user/repo.git",
      output: "Cloning into 'repo'...\nremote: Enumerating objects: 42, done.\nReceiving objects: 100% (42/42), done.",
      interpretation: "저장소 전체가 내 컴퓨터에 복사됐어. origin도 자동으로 연결돼.",
      nextAction: "cd repo → 작업 시작",
    },
    relatedConcepts: ["remote-repository", "origin"],
    confusingWith: ["git-init"],
    nextRecommended: ["git-pull", "git-branch", "git-status"],
  },
  {
    id: "git-config",
    category: "시작하기",
    title: "git config",
    summary: "Git 사용자 이름, 이메일 등 설정",
    easyExplanation: "Git이 '이 커밋은 누가 했어요?'라고 기록할 때 쓸 내 이름과 이메일을 등록하는 거야.",
    analogy: "처음 회사 들어가서 사원증 만드는 것. 이름이랑 이메일이 없으면 출입을 못 해.",
    whenToUse: "새 컴퓨터에서 처음 Git 쓸 때. 회사용/개인용 계정을 나눠쓸 때.",
    dangerLevel: "safe",
    exampleCommands: [
      "git config --global user.name '홍길동'",
      "git config --global user.email 'hong@example.com'",
      "git config --list",
    ],
    relatedConcepts: ["commit", "repository"],
    nextRecommended: ["git-init", "git-clone"],
  },
  {
    id: "git-remote-add",
    category: "시작하기",
    title: "git remote add origin",
    summary: "로컬 저장소에 원격 저장소 주소 연결",
    easyExplanation: "git init 으로 만든 로컬 저장소에 '이 GitHub 주소가 우리 서버야'라고 알려주는 거야.",
    analogy: "핸드폰에 친구 번호를 새로 저장하는 것. 번호를 저장해야 전화(push/pull)를 걸 수 있잖아.",
    whenToUse: "git init 후 처음으로 GitHub에 연결할 때.",
    whenNotToUse: "git clone으로 받으면 자동 설정돼서 필요 없어.",
    dangerLevel: "safe",
    exampleCommands: [
      "git remote add origin https://github.com/user/repo.git",
      "git remote -v    # 연결 확인",
      "git remote set-url origin <새URL>    # 주소 변경",
    ],
    terminalExample: {
      command: "git remote -v",
      output: "origin  https://github.com/user/repo.git (fetch)\norigin  https://github.com/user/repo.git (push)",
      interpretation: "origin이 GitHub 주소를 가리키고 있어. fetch(받기)와 push(보내기) 모두 설정됐어.",
    },
    relatedConcepts: ["origin", "remote-repository"],
    confusingWith: ["git-clone"],
    nextRecommended: ["git-push", "git-pull"],
  },

  // ── 작업 저장하기 ─────────────────────────────────────────────────────────
  {
    id: "git-status",
    category: "작업 저장하기",
    title: "git status",
    summary: "현재 작업 상태 확인",
    easyExplanation: "지금 어떤 파일이 수정됐는지, add 됐는지, 아직 아무것도 안 됐는지 한눈에 보여줘.",
    analogy: "요리 중에 '지금 뭐 올려뒀지? 뭐 아직 냉장고에 있지?'를 확인하는 것.",
    whenToUse: "뭔가 하기 전에 먼저. add/commit 전에 항상!",
    dangerLevel: "safe",
    exampleCommands: ["git status", "git status -s    # 짧게 보기"],
    terminalExample: {
      command: "git status",
      output: `On branch main
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
        modified:   src/App.tsx

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        src/NewComponent.tsx`,
      interpretation: `"Changes not staged" = 수정됐지만 add 안 된 파일\n"Untracked files" = 새로 만들어서 Git이 아직 모르는 파일`,
      nextAction: "git add . 로 전체 추가, 또는 파일명 지정해서 일부만 추가",
    },
    relatedConcepts: ["staging-area", "working-directory"],
    nextRecommended: ["git-add", "git-diff", "git-log"],
  },
  {
    id: "git-add",
    category: "작업 저장하기",
    title: "git add",
    summary: "변경된 파일을 커밋 대기 공간(staging)에 올리기",
    easyExplanation: "수정한 파일을 commit 전에 '이거 저장할 거야'라고 선택하는 단계야. add 안 하면 commit에 포함 안 돼.",
    analogy: "마트에서 장바구니에 물건 담기. 담기만 한 거지 결제(commit)는 아직 안 한 거야.",
    whenToUse: "파일 수정 후 commit 전에.",
    dangerLevel: "safe",
    cautions: ["git add . 하면 .gitignore 외 모든 파일이 올라가. node_modules, .env 주의!"],
    exampleCommands: [
      "git add .             # 전체 파일",
      "git add index.js      # 특정 파일",
      "git add src/          # 특정 폴더",
    ],
    terminalExample: {
      command: "git add . && git status",
      output: `Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
        new file:   src/NewComponent.tsx
        modified:   src/App.tsx`,
      interpretation: '"Changes to be committed" = staging 완료. 이제 commit하면 이 파일들이 저장돼.',
      nextAction: "git commit -m '메시지'",
    },
    relatedConcepts: ["staging-area", "commit"],
    confusingWith: ["git-commit"],
    nextRecommended: ["git-commit", "git-status"],
  },
  {
    id: "git-commit",
    category: "작업 저장하기",
    title: "git commit",
    summary: "staging된 변경사항을 기록(스냅샷)으로 저장",
    easyExplanation: "장바구니에 담은 파일들을 '영수증 남기면서 결제'하는 거야. 이 시점으로 언제든 돌아올 수 있어.",
    analogy: "게임 세이브 포인트. commit할 때마다 하나의 세이브가 생기고, 나중에 '이 시점으로 로드'할 수 있어.",
    whenToUse: "기능 하나 완성했을 때. 하루 작업 끝났을 때.",
    whenNotToUse: "add를 안 했다면 아무것도 저장 안 돼. add 먼저!",
    dangerLevel: "safe",
    cautions: ["commit은 로컬에만 저장돼. GitHub에 올리려면 push가 별도로 필요해."],
    exampleCommands: [
      "git commit -m '로그인 기능 추가'",
      "git commit --amend -m '메시지 수정'    # 마지막 커밋 메시지 수정",
      "git commit -am '메시지'    # add + commit 동시 (추적 파일만)",
    ],
    terminalExample: {
      command: "git commit -m '로그인 기능 추가'",
      output: "[main a1b2c3d] 로그인 기능 추가\n 2 files changed, 45 insertions(+), 3 deletions(-)",
      interpretation: "커밋 성공! [main a1b2c3d]에서 a1b2c3d가 이 커밋의 고유 ID(해시)야.",
      nextAction: "git push origin main 으로 GitHub에 올리기",
    },
    relatedConcepts: ["staging-area", "HEAD", "branch"],
    confusingWith: ["git-push"],
    nextRecommended: ["git-push", "git-log", "git-status"],
  },

  // ── 원격 저장소와 주고받기 ────────────────────────────────────────────────
  {
    id: "git-push",
    category: "원격 저장소와 주고받기",
    title: "git push",
    summary: "로컬 커밋을 원격 저장소(GitHub)에 업로드",
    easyExplanation: "내 컴퓨터에만 있는 커밋을 GitHub에 올리는 거야. commit만 하면 로컬에만 있고, push해야 남들이 볼 수 있어.",
    analogy: "내 노트에 숙제를 다 적은 뒤 구글 클래스룸에 제출하는 것. commit은 노트에 적기, push는 제출하기.",
    whenToUse: "로컬 작업 완료 후 GitHub에 올릴 때.",
    whenNotToUse: "merge 충돌 상태일 때. commit이 없는 상태에서는 올릴 게 없어.",
    dangerLevel: "caution",
    cautions: [
      "--force 옵션은 팀원의 커밋을 날릴 수 있어. 혼자 쓰는 브랜치에서만!",
      "--force-with-lease 가 --force 보다 안전해.",
    ],
    exampleCommands: [
      "git push origin main",
      "git push -u origin main    # 처음 push + upstream 설정",
      "git push    # upstream 설정 후 간단히",
    ],
    terminalExample: {
      command: "git push origin main",
      output: "Enumerating objects: 5, done.\nTo https://github.com/user/repo.git\n   a1b2c3d..e4f5g6h  main -> main",
      interpretation: "push 성공! a1b2c3d에서 e4f5g6h 커밋까지 GitHub에 올라갔어.",
    },
    relatedConcepts: ["remote-repository", "origin", "commit"],
    confusingWith: ["git-commit"],
    nextRecommended: ["git-pull", "git-log"],
  },
  {
    id: "git-pull",
    category: "원격 저장소와 주고받기",
    title: "git pull",
    summary: "원격 저장소 변경사항을 가져와서 로컬에 합치기",
    easyExplanation: "GitHub에 올라온 최신 코드를 내 컴퓨터로 가져오는 거야. fetch(다운로드) + merge(합치기)를 한 번에 해줘.",
    analogy: "구글 클래스룸에서 선생님이 수정한 파일을 내 컴퓨터로 내려받아 내 파일에 반영하는 것.",
    whenToUse: "팀원이 push한 내용을 내 로컬에 반영할 때. 작업 시작 전에.",
    whenNotToUse: "수정 중인 파일이 있을 때 바로 pull하면 충돌 날 수 있어. stash 먼저.",
    dangerLevel: "caution",
    cautions: [
      "pull = fetch + merge야. 자동으로 merge가 발생할 수 있어.",
      "수정 중인 파일이 있으면 충돌이 날 수 있어.",
    ],
    exampleCommands: [
      "git pull origin main",
      "git pull    # upstream 설정 돼 있으면",
      "git pull --rebase origin main    # rebase 방식으로",
    ],
    terminalExample: {
      command: "git pull origin main",
      output: "From https://github.com/user/repo\n * branch            main       -> FETCH_HEAD\nUpdating a1b2c3d..e4f5g6h\nFast-forward\n src/App.tsx | 5 +++++\n 1 file changed, 5 insertions(+)",
      interpretation: "Fast-forward가 보이면 충돌 없이 깔끔하게 최신 코드가 반영됐어.",
      nextAction: "이제 최신 코드 상태. 작업 시작!",
    },
    relatedConcepts: ["remote-repository", "merge", "fetch"],
    confusingWith: ["git-fetch"],
    nextRecommended: ["git-push", "git-branch", "git-status"],
  },
  {
    id: "git-fetch",
    category: "원격 저장소와 주고받기",
    title: "git fetch",
    summary: "원격 변경사항을 다운로드만 하고 merge는 안 함",
    easyExplanation: "GitHub에 뭐가 올라왔는지 '확인만' 하는 거야. 내 코드엔 아직 반영 안 됨.",
    analogy: "택배가 왔는지 문 앞에서 확인하는 것. 가져오진 않고 '아 왔구나' 확인만 한 단계.",
    whenToUse: "pull 전에 어떤 변경이 있는지 먼저 확인하고 싶을 때.",
    whenNotToUse: "바로 내 코드에 반영하고 싶으면 pull을 써.",
    dangerLevel: "safe",
    exampleCommands: [
      "git fetch origin",
      "git fetch --all    # 모든 remote",
      "git log origin/main    # fetch 후 원격 상태 확인",
    ],
    terminalExample: {
      command: "git fetch origin",
      output: "From https://github.com/user/repo\n   a1b2c3d..e4f5g6h  main       -> origin/main",
      interpretation: "원격 정보를 받아왔어. 하지만 내 main 브랜치는 아직 a1b2c3d야. 반영하려면 merge가 필요해.",
      nextAction: "git log origin/main 으로 뭐가 왔는지 확인 후 git merge origin/main",
    },
    relatedConcepts: ["remote-repository", "merge", "origin"],
    confusingWith: ["git-pull"],
    nextRecommended: ["git-pull", "git-merge", "git-log"],
  },

  // ── 브랜치 다루기 ─────────────────────────────────────────────────────────
  {
    id: "git-branch",
    category: "브랜치 다루기",
    title: "git branch",
    summary: "브랜치 목록 확인, 생성, 삭제",
    easyExplanation: "지금 어떤 브랜치들이 있는지 보거나, 새 브랜치를 만들거나, 다 쓴 브랜치를 지울 때 써.",
    analogy: "책의 챕터 목록 보기. 챕터를 새로 추가하거나 필요 없는 챕터를 지울 수도 있어.",
    whenToUse: "새 기능 개발 시작 전. 브랜치 목록 확인할 때.",
    dangerLevel: "safe",
    cautions: ["-D (대문자)는 merge 안 된 브랜치도 강제 삭제해. 신중하게!"],
    exampleCommands: [
      "git branch          # 로컬 브랜치 목록",
      "git branch -a       # 원격 포함 전체",
      "git branch feature/login    # 브랜치 생성",
      "git branch -d feature/login    # 브랜치 삭제 (merge 된 것만)",
      "git branch -D feature/login    # 강제 삭제",
    ],
    terminalExample: {
      command: "git branch -a",
      output: "* main\n  feature/login\n  remotes/origin/main\n  remotes/origin/feature/login",
      interpretation: "* 표시가 현재 브랜치야. remotes/origin/... 는 원격 브랜치.",
    },
    relatedConcepts: ["branch", "HEAD", "merge"],
    confusingWith: ["git-checkout"],
    nextRecommended: ["git-checkout", "git-merge", "git-switch"],
  },
  {
    id: "git-checkout",
    category: "브랜치 다루기",
    title: "git checkout / git switch",
    summary: "브랜치 이동 또는 새 브랜치 생성 후 이동",
    easyExplanation: "다른 브랜치로 이동하는 명령어야. checkout은 오래된 방식, switch는 최신 방식이야.",
    analogy: "문서 편집 프로그램에서 다른 탭(초안)으로 전환하는 것.",
    whenToUse: "다른 브랜치로 이동할 때. 새 브랜치 만들면서 바로 이동할 때.",
    whenNotToUse: "수정 중인 파일이 있으면 먼저 stash 또는 commit해야 해.",
    dangerLevel: "caution",
    cautions: ["수정 중인 파일이 있을 때 이동하면 변경사항이 사라질 수 있어."],
    exampleCommands: [
      "git switch main           # main으로 이동",
      "git switch -c feature/login    # 생성 + 이동",
      "git checkout main         # 구버전 방식",
      "git checkout -b feature/login  # 구버전 생성+이동",
    ],
    terminalExample: {
      command: "git switch -c feature/login",
      output: "Switched to a new branch 'feature/login'",
      interpretation: "새 브랜치 feature/login이 만들어지고, 지금 거기에 있어.",
      nextAction: "이제 이 브랜치에서 작업하면 main에 영향 없어.",
    },
    relatedConcepts: ["branch", "HEAD"],
    confusingWith: ["git-branch"],
    nextRecommended: ["git-add", "git-commit", "git-merge"],
  },
  {
    id: "git-merge",
    category: "브랜치 다루기",
    title: "git merge",
    summary: "다른 브랜치를 현재 브랜치에 합치기",
    easyExplanation: "feature 브랜치에서 작업한 걸 main에 합치는 거야.",
    analogy: "따로 작업하던 두 초안을 하나의 최종본으로 합치는 것. 내용이 겹치면 '누구 거 쓸까?' 물어봐(충돌).",
    whenToUse: "feature 브랜치 작업 완료 후 main에 반영할 때.",
    dangerLevel: "caution",
    cautions: [
      "같은 파일의 같은 줄을 서로 다르게 수정했으면 충돌(conflict)이 발생해.",
      "merge 중에는 --abort 로 취소할 수 있어.",
    ],
    exampleCommands: [
      "git switch main",
      "git merge feature/login    # feature를 main에 합침",
      "git merge --abort          # 충돌 시 취소",
    ],
    terminalExample: {
      command: "git merge feature/login",
      output: "Updating a1b2c3d..e4f5g6h\nFast-forward\n src/Login.tsx | 52 +++++++++++++++++++++++++++++++\n 1 file changed, 52 insertions(+)",
      interpretation: "Fast-forward merge 성공! 충돌 없이 깔끔하게 합쳐졌어.",
      nextAction: "git push origin main 으로 GitHub에 올리기",
    },
    relatedConcepts: ["branch", "conflict", "HEAD"],
    confusingWith: ["git-rebase"],
    nextRecommended: ["git-push", "git-log", "git-branch"],
  },
  {
    id: "git-rebase",
    category: "브랜치 다루기",
    title: "git rebase",
    summary: "브랜치의 시작점을 옮겨 히스토리를 일직선으로 만들기",
    easyExplanation: "merge처럼 합치지만, 히스토리가 '분기 없이 깔끔한 일직선'으로 만들어줘.",
    analogy: "포스트잇을 차례로 붙이는 것. merge는 두 줄기가 합쳐지고, rebase는 한 줄로 쭉 이어 붙이는 거야.",
    whenToUse: "혼자 쓰는 feature 브랜치를 최신 main 기준으로 맞출 때.",
    whenNotToUse: "팀원과 공유 중인 브랜치에서 절대 사용하면 안 돼. 히스토리가 바뀌어서 팀원 것이 꼬여.",
    dangerLevel: "danger",
    cautions: [
      "공유 브랜치(main, develop)에서 rebase하면 절대 안 돼. 팀원 커밋이 꼬여.",
      "rebase 후 push하려면 --force-with-lease가 필요할 수 있어.",
      "충돌 발생 시 --abort로 취소 가능해.",
    ],
    exampleCommands: [
      "git rebase main        # main 기준으로 rebase",
      "git rebase --continue  # 충돌 해결 후 계속",
      "git rebase --abort     # 취소",
    ],
    relatedConcepts: ["branch", "merge", "commit"],
    confusingWith: ["git-merge"],
    nextRecommended: ["git-push", "git-merge", "git-log"],
  },

  // ── 되돌리기/복구하기 ──────────────────────────────────────────────────────
  {
    id: "git-reset",
    category: "되돌리기/복구하기",
    title: "git reset",
    summary: "커밋을 취소하거나 staging을 되돌리기",
    easyExplanation: "커밋을 되돌리거나, add한 걸 취소하거나, 변경사항을 완전히 없애는 명령어야. 옵션이 3가지 있어.",
    analogy: "Ctrl+Z. 단, 히스토리에서 아예 지워버리는 강력한 버전이야.",
    whenToUse: "push 전에 커밋을 취소하고 싶을 때. add한 파일을 내리고 싶을 때.",
    whenNotToUse: "이미 push된 커밋엔 쓰면 안 돼. 팀원 것이 날아갈 수 있어. push 후엔 revert를 써.",
    dangerLevel: "danger",
    cautions: [
      "--hard 옵션은 변경사항이 완전히 사라져. 복구하려면 reflog를 써야 해.",
      "push된 커밋을 reset하면 push 시 오류 발생 (force push 필요).",
      "공유 브랜치에서 --hard + force push는 팀원 커밋을 날릴 수 있어.",
    ],
    exampleCommands: [
      "git reset --soft HEAD~1    # 커밋만 취소, 변경사항 유지",
      "git reset --mixed HEAD~1   # 커밋+staging 취소 (기본값)",
      "git reset --hard HEAD~1    # 커밋+변경사항 모두 제거 ⚠️",
      "git reset HEAD 파일명      # 특정 파일만 unstage",
    ],
    terminalExample: {
      command: "git reset --soft HEAD~1",
      output: "# 아무 출력 없이 성공 (git status로 확인)\nChanges to be committed:\n        modified:   src/App.tsx",
      interpretation: "커밋은 취소됐지만 변경사항은 staging 상태로 남아 있어. 다시 commit 가능.",
    },
    relatedConcepts: ["commit", "HEAD", "staging-area"],
    confusingWith: ["git-revert"],
    nextRecommended: ["git-revert", "git-reflog", "git-status"],
  },
  {
    id: "git-revert",
    category: "되돌리기/복구하기",
    title: "git revert",
    summary: "이전 커밋을 되돌리는 새 커밋 생성 (안전)",
    easyExplanation: "실수한 커밋을 없애는 게 아니라, '이 커밋을 되돌린다'는 새 커밋을 하나 더 만들어. 히스토리를 지우지 않아서 협업에서 안전해.",
    analogy: "워드에서 Ctrl+Z 대신 '취소 내역'을 문서에 메모로 남기는 것. 뒤로 돌아갔다는 기록이 남아.",
    whenToUse: "이미 push된 커밋을 되돌려야 할 때. 팀원과 공유된 브랜치에서 실수했을 때.",
    whenNotToUse: "push 전이고 혼자 쓰는 브랜치라면 reset이 더 깔끔해.",
    dangerLevel: "safe",
    exampleCommands: [
      "git revert HEAD            # 마지막 커밋 되돌리기",
      "git revert <커밋해시>",
      "git revert -m 1 HEAD       # merge 커밋 되돌릴 때",
    ],
    relatedConcepts: ["commit", "branch", "HEAD"],
    confusingWith: ["git-reset"],
    nextRecommended: ["git-reset", "git-log", "git-push"],
  },
  {
    id: "git-stash",
    category: "되돌리기/복구하기",
    title: "git stash",
    summary: "작업 중인 변경사항을 임시 보관",
    easyExplanation: "커밋하기 애매한 작업을 '서랍에 잠깐 넣어두는' 기능이야. 나중에 꺼내서 계속 작업할 수 있어.",
    analogy: "요리 중에 전화가 오면 재료를 잠깐 냉장고에 넣어두는 것. 전화 끊고 냉장고에서 꺼내서 계속하면 돼.",
    whenToUse: "급하게 브랜치를 바꿔야 할 때. 아직 커밋하기 이른 작업을 임시 보관할 때.",
    dangerLevel: "safe",
    cautions: ["stash가 너무 많이 쌓이면 관리가 어려워져. stash list로 주기적으로 확인해."],
    exampleCommands: [
      "git stash              # 보관",
      "git stash pop          # 가장 최근 꺼내기 + 목록 삭제",
      "git stash apply        # 꺼내기 (목록 유지)",
      "git stash list         # 보관 목록 확인",
    ],
    terminalExample: {
      command: "git stash",
      output: "Saved working directory and index state WIP on main: a1b2c3d 이전 커밋 메시지",
      interpretation: "변경사항이 stash에 저장됐어. 이제 브랜치를 자유롭게 바꿀 수 있어.",
      nextAction: "git switch 다른브랜치 → 작업 후 → git switch 원래브랜치 → git stash pop",
    },
    relatedConcepts: ["branch", "staging-area"],
    nextRecommended: ["git-checkout", "git-branch"],
  },
  {
    id: "git-restore",
    category: "되돌리기/복구하기",
    title: "git restore",
    summary: "파일 변경사항 되돌리기 / unstage",
    easyExplanation: "수정한 파일을 마지막 커밋 시점으로 되돌리거나, staging에서 내릴 때 써.",
    analogy: "문서 편집 중 '변경 내용 취소'를 누르는 것. 저장 전 상태로 돌아가.",
    whenToUse: "수정한 파일을 버리고 싶을 때. add한 파일을 staging에서 내리고 싶을 때.",
    whenNotToUse: "restore 하면 수정한 내용이 사라져. 필요하면 stash를 써.",
    dangerLevel: "caution",
    cautions: ["git restore 파일명은 변경사항이 완전히 사라져. 복구 불가!"],
    exampleCommands: [
      "git restore 파일명            # 변경사항 취소",
      "git restore --staged 파일명   # staging에서 내리기",
      "git restore --staged .        # 전체 unstage",
    ],
    relatedConcepts: ["staging-area", "commit"],
    confusingWith: ["git-reset"],
    nextRecommended: ["git-status", "git-add"],
  },

  // ── 상태 확인/기록 보기 ───────────────────────────────────────────────────
  {
    id: "git-log",
    category: "상태 확인/기록 보기",
    title: "git log",
    summary: "커밋 히스토리 확인",
    easyExplanation: "지금까지 어떤 커밋들이 있었는지 기록을 보여줘. 누가, 언제, 무엇을 했는지 다 나와.",
    analogy: "일기장 목록 보기. 날짜별로 언제 뭘 했는지 볼 수 있어.",
    whenToUse: "커밋 히스토리 확인할 때. 특정 커밋 해시 찾을 때.",
    dangerLevel: "safe",
    exampleCommands: [
      "git log",
      "git log --oneline           # 한 줄씩 간단하게",
      "git log --oneline --graph --all   # 브랜치 그래프 포함",
      "git log -5                  # 최근 5개만",
    ],
    terminalExample: {
      command: "git log --oneline -4",
      output: "e4f5g6h (HEAD -> main, origin/main) 로그인 기능 추가\na1b2c3d 스타일 수정\n9z8y7x6 초기 세팅\n5w4v3u2 first commit",
      interpretation: "(HEAD -> main) 이 보이는 커밋이 현재 위치. (origin/main)은 원격과 같은 커밋이라는 뜻.",
    },
    relatedConcepts: ["commit", "HEAD", "branch"],
    nextRecommended: ["git-diff", "git-show", "git-reflog"],
  },
  {
    id: "git-diff",
    category: "상태 확인/기록 보기",
    title: "git diff",
    summary: "변경된 내용 비교",
    easyExplanation: "어떤 내용이 바뀌었는지 줄 단위로 보여줘. 빨간 줄 = 삭제, 초록 줄 = 추가.",
    analogy: "두 버전의 문서를 '변경 내용 추적'으로 비교하는 것.",
    whenToUse: "commit 전에 뭐가 바뀌었는지 확인할 때. 두 브랜치 차이를 볼 때.",
    dangerLevel: "safe",
    exampleCommands: [
      "git diff                    # 수정됐지만 add 안 된 변경사항",
      "git diff --staged           # add된 변경사항",
      "git diff main feature/login # 브랜치 비교",
    ],
    terminalExample: {
      command: "git diff",
      output: "diff --git a/src/App.tsx b/src/App.tsx\n--- a/src/App.tsx\n+++ b/src/App.tsx\n@@ -1,5 +1,6 @@\n import React from 'react';\n+import Login from './Login';\n",
      interpretation: "- 로 시작하는 줄 = 삭제됨 (빨강), + 로 시작하는 줄 = 추가됨 (초록)",
    },
    relatedConcepts: ["staging-area", "commit", "branch"],
    nextRecommended: ["git-add", "git-commit", "git-status"],
  },
  {
    id: "git-reflog",
    category: "상태 확인/기록 보기",
    title: "git reflog",
    summary: "HEAD 이동 기록 전체 (복구의 최후 수단)",
    easyExplanation: "reset --hard로 날린 커밋도 여기엔 기록돼. '나 실수로 코드 다 날렸어요' 할 때 여기서 살릴 수 있어.",
    analogy: "CCTV 기록. 눈에 보이는 히스토리에선 사라졌어도, CCTV에는 다 찍혀 있어.",
    whenToUse: "reset --hard 후 코드가 사라졌을 때. 삭제한 브랜치를 복구할 때.",
    dangerLevel: "safe",
    exampleCommands: [
      "git reflog",
      "git reset --hard HEAD@{2}   # 특정 시점으로 복구",
      "git checkout -b 복구 <해시>  # 브랜치로 복구",
    ],
    terminalExample: {
      command: "git reflog",
      output: "e4f5g6h (HEAD -> main) HEAD@{0}: commit: 로그인 기능 추가\na1b2c3d HEAD@{1}: reset: moving to HEAD~1\n9z8y7x6 HEAD@{2}: commit: 스타일 수정",
      interpretation: "HEAD@{숫자}가 이동 기록이야. reset으로 날렸어도 여기서 해시를 찾아 복구할 수 있어.",
      nextAction: "git reset --hard HEAD@{N} 으로 복구",
    },
    relatedConcepts: ["HEAD", "commit", "reset"],
    nextRecommended: ["git-reset", "git-log"],
  },

  // ── 고급 개념 ──────────────────────────────────────────────────────────────
  {
    id: "git-cherry-pick",
    category: "고급 개념",
    title: "git cherry-pick",
    summary: "특정 커밋 하나만 골라서 현재 브랜치에 가져오기",
    easyExplanation: "다른 브랜치의 커밋 전체가 필요한 게 아니라, 딱 하나만 내 브랜치로 복사하고 싶을 때 써.",
    analogy: "뷔페에서 전체 메뉴를 다 가져오는 게 아니라 마음에 드는 요리 하나만 접시에 담는 것.",
    whenToUse: "다른 브랜치의 특정 버그 수정 커밋만 가져올 때. hotfix를 여러 브랜치에 적용할 때.",
    whenNotToUse: "브랜치 전체를 합치고 싶을 때는 merge나 rebase를 써. cherry-pick을 남용하면 히스토리가 복잡해져.",
    dangerLevel: "caution",
    cautions: [
      "같은 변경사항이 두 브랜치에 중복으로 존재하게 됨",
      "나중에 merge할 때 충돌이 발생할 수 있음",
    ],
    exampleCommands: [
      "git cherry-pick <커밋해시>          # 특정 커밋 가져오기",
      "git cherry-pick a1b2c3d             # 해시로 지정",
      "git cherry-pick a1b2c3d..e4f5g6h   # 범위 지정",
      "git cherry-pick --no-commit <해시>  # 커밋 없이 파일만 가져오기",
    ],
    terminalExample: {
      command: "git cherry-pick a1b2c3d",
      output: "[main 9z8y7x6] 로그인 버그 수정\n Date: Thu Apr 17 12:00:00 2025\n 1 file changed, 3 insertions(+), 1 deletion(-)",
      interpretation: "커밋 a1b2c3d의 변경 내용이 현재 브랜치에 새 커밋으로 추가됐어.",
      nextAction: "git log --oneline 으로 커밋 확인",
    },
    relatedConcepts: ["git-merge", "git-rebase", "git-commit"],
    confusingWith: ["git-merge", "git-rebase"],
    nextRecommended: ["git-rebase", "git-merge"],
  },
  {
    id: "concept-detached-head",
    category: "고급 개념",
    title: "Detached HEAD",
    summary: "브랜치가 아닌 특정 커밋에 직접 올라가 있는 상태",
    easyExplanation: "보통은 HEAD가 브랜치를 통해 커밋을 가리켜. Detached HEAD는 브랜치 없이 커밋에 직접 붙어있는 상태야. 여기서 커밋하면 브랜치에 저장이 안 돼.",
    analogy: "지도에서 정해진 도로(브랜치)를 벗어나 빈 들판에 핀을 꽂은 것. 혼자 있는 위치라 나중에 찾기 어려워.",
    whenToUse: "과거 커밋 상태를 잠깐 둘러볼 때. 이 상태로 작업하고 싶으면 새 브랜치를 만들어야 해.",
    whenNotToUse: "계속 작업할 거라면 반드시 브랜치를 만들고 작업해.",
    dangerLevel: "caution",
    cautions: [
      "이 상태에서 커밋하면 브랜치 이동 시 커밋이 사라질 수 있음",
      "작업하고 싶으면 git checkout -b <새브랜치> 로 브랜치 먼저 만들기",
    ],
    exampleCommands: [
      "git checkout <커밋해시>    # detached HEAD 진입",
      "git checkout -b 새브랜치  # 브랜치 만들어서 탈출",
      "git switch main           # 원래 브랜치로 돌아가기",
    ],
    terminalExample: {
      command: "git checkout a1b2c3d",
      output: "Note: switching to 'a1b2c3d'.\n\nYou are in 'detached HEAD' state. You can look around, make experimental\nchanges and commit them, and you can discard any commits you make in this\nstate without impacting any branches by switching back to a branch.",
      interpretation: "경고 메시지야. 브랜치 없이 커밋에 직접 올라탄 상태. 둘러보는 건 괜찮지만 커밋은 조심해.",
      nextAction: "git checkout -b 새브랜치명 으로 브랜치 만들거나, git switch main 으로 복귀",
    },
    relatedConcepts: ["concept-head", "git-checkout", "git-branch"],
    confusingWith: ["concept-head"],
    nextRecommended: ["git-branch", "git-checkout", "git-reflog"],
  },
  {
    id: "concept-force-push",
    category: "고급 개념",
    title: "force push (git push --force)",
    summary: "원격 저장소 히스토리를 강제로 덮어쓰기",
    easyExplanation: "일반 push는 원격에 없는 커밋만 추가해. force push는 원격 히스토리 자체를 내 로컬로 덮어써. 팀원 작업이 사라질 수 있어.",
    analogy: "공유 문서에서 '내 버전으로 전체 덮어쓰기'를 누르는 것. 다른 사람 편집 내용이 다 날아가.",
    whenToUse: "혼자 쓰는 브랜치에서 커밋 히스토리를 정리한 뒤. rebase 후 동기화할 때.",
    whenNotToUse: "팀원과 공유하는 브랜치(main, develop)에는 절대 금지. 팀원 커밋이 사라짐.",
    dangerLevel: "danger",
    cautions: [
      "팀원이 이미 pull 받은 히스토리가 꼬여버림",
      "--force-with-lease 를 써서 실수 가능성을 줄일 수 있음",
      "main/develop 브랜치에는 절대 사용 금지",
    ],
    exampleCommands: [
      "git push --force                  # 위험! 강제 덮어쓰기",
      "git push --force-with-lease       # 상대적으로 안전한 버전",
      "git push origin main --force      # main에 force push (팀 프로젝트 절대 금지)",
    ],
    relatedConcepts: ["git-push", "git-rebase", "git-reset"],
    confusingWith: ["git-push", "git-revert"],
    nextRecommended: ["git-revert", "git-reflog"],
  },

  // ── 개념 사전 ──────────────────────────────────────────────────────────────
  {
    id: "concept-working-directory",
    category: "개념 사전",
    title: "working directory",
    summary: "실제로 파일을 수정하는 작업 공간",
    easyExplanation: "지금 내가 코드 에디터에서 수정하고 있는 그 폴더가 working directory야.",
    analogy: "요리하는 조리대. 여기서 재료를 손질하고, 마음에 들면 접시에 담아(staging) 완성하는 거야.",
    whenToUse: "개념 이해용",
    dangerLevel: "safe",
    exampleCommands: ["git status    # 변경사항 확인"],
    relatedConcepts: ["staging-area", "commit"],
    nextRecommended: ["concept-staging-area", "git-add"],
  },
  {
    id: "concept-staging-area",
    category: "개념 사전",
    title: "staging area",
    summary: "커밋 전 파일을 모아두는 임시 공간",
    easyExplanation: "git add 하면 여기에 쌓여. 여기 있는 파일들만 commit할 때 저장돼.",
    analogy: "마트 계산대에 올려둔 물건들. 다 올려두고 나서 한 번에 결제(commit)하는 거야.",
    whenToUse: "개념 이해용",
    dangerLevel: "safe",
    exampleCommands: ["git add .", "git status"],
    relatedConcepts: ["working-directory", "commit"],
    nextRecommended: ["git-add", "git-commit"],
  },
  {
    id: "concept-head",
    category: "개념 사전",
    title: "HEAD",
    summary: "현재 내가 위치한 커밋을 가리키는 포인터",
    easyExplanation: "HEAD는 '나 지금 여기 있어요'를 표시하는 표시자야. 브랜치를 바꾸거나 커밋하면 HEAD도 따라 움직여.",
    analogy: "지도의 '현재 위치' 핀. 이동하면 핀도 따라가.",
    whenToUse: "개념 이해용",
    dangerLevel: "safe",
    exampleCommands: ["git log --oneline    # HEAD 위치 확인", "git reset HEAD~1"],
    relatedConcepts: ["commit", "branch"],
    nextRecommended: ["git-reset", "git-log", "git-checkout"],
  },
  {
    id: "concept-origin",
    category: "개념 사전",
    title: "origin",
    summary: "원격 저장소(GitHub)의 기본 별명",
    easyExplanation: "git clone 할 때 자동으로 생기는 원격 저장소의 이름이야.",
    analogy: "연락처에 저장한 별명. 실제로는 긴 GitHub URL이지만, 'origin'이라는 단어로 불러.",
    whenToUse: "개념 이해용",
    dangerLevel: "safe",
    exampleCommands: ["git remote -v    # origin 주소 확인", "git push origin main"],
    relatedConcepts: ["remote-repository", "branch"],
    nextRecommended: ["git-remote-add", "git-push", "git-pull"],
  },
  {
    id: "concept-upstream",
    category: "개념 사전",
    title: "upstream",
    summary: "내 브랜치가 추적하는 원격 브랜치",
    easyExplanation: "git push, git pull 할 때 '어느 원격 브랜치 기준이야?'를 알려주는 설정이야.",
    analogy: "편지 받을 집 주소 설정. 주소 한 번 등록해두면 다음엔 그냥 보내기만 하면 돼.",
    whenToUse: "개념 이해용",
    dangerLevel: "safe",
    exampleCommands: ["git push -u origin main    # upstream 설정", "git branch -vv    # upstream 확인"],
    relatedConcepts: ["origin", "remote-repository", "branch"],
    confusingWith: ["concept-origin"],
    nextRecommended: ["git-push", "git-pull"],
  },
];
