export interface ErrorSolution {
  situation: string;
  steps: string[];
}

export interface GitError {
  id: string;
  category: ErrorCategory;
  title: string;
  message: string;
  commonSituations: string[];
  cause: string;
  solutions: ErrorSolution[];
  commands: string[];
  relatedConcepts: string[];
  analogy: string;
  cautions?: string[];
}

export type ErrorCategory =
  | "push/pull 문제"
  | "브랜치 문제"
  | "원격 저장소 연결 문제"
  | "commit/add 문제"
  | "되돌리기/복구 문제"
  | "merge/rebase 충돌"
  | "꼬인 상태"
  | "이상한 상황";

export const errorCategories: ErrorCategory[] = [
  "push/pull 문제",
  "브랜치 문제",
  "원격 저장소 연결 문제",
  "commit/add 문제",
  "되돌리기/복구 문제",
  "merge/rebase 충돌",
  "꼬인 상태",
  "이상한 상황",
];

export const errors: GitError[] = [
  // ── push/pull 문제 ────────────────────────────────────────────────────────
  {
    id: "push-failed-refs",
    category: "push/pull 문제",
    title: "push가 안됨 — failed to push some refs",
    message: "error: failed to push some refs to 'origin'",
    commonSituations: ["팀원이 먼저 push한 경우", "GitHub에 이미 변경사항이 있는 경우"],
    cause: "원격 저장소가 로컬보다 최신 상태야. 덮어쓰면 팀원 커밋이 날아갈 수 있어서 Git이 막은 거야.",
    solutions: [
      {
        situation: "일반적인 경우 (팀원 push 후)",
        steps: [
          "git pull origin main   # 원격 변경사항 먼저 가져오기",
          "# 충돌 있으면 파일 열어서 해결",
          "git add .",
          "git commit -m 'merge: 충돌 해결'",
          "git push origin main",
        ],
      },
      {
        situation: "확인 후 merge하고 싶을 때",
        steps: [
          "git fetch origin       # 다운로드만",
          "git log origin/main    # 원격 변경사항 확인",
          "git merge origin/main  # 합치기",
          "git push origin main",
        ],
      },
    ],
    commands: ["git pull", "git push", "git fetch", "git merge"],
    relatedConcepts: ["remote-repository", "merge", "origin"],
    analogy: "내 숙제를 제출하려는데 선생님이 이미 수정본을 올려뒀어. 먼저 그걸 받아보고 내 거랑 합쳐서 제출해야 해.",
    cautions: ["절대 --force 로 그냥 밀어넣으면 안 돼. 팀원 커밋이 날아가.", "--force-with-lease 는 그나마 안전한 강제 push야."],
  },
  {
    id: "push-non-fast-forward",
    category: "push/pull 문제",
    title: "non-fast-forward 오류",
    message: "! [rejected] main -> main (non-fast-forward)",
    commonSituations: ["rebase 후 push 시도", "amend 후 push 시도"],
    cause: "내 커밋 히스토리가 원격과 달라져서 '그냥 앞으로 당기기'가 불가능한 상태야.",
    solutions: [
      {
        situation: "rebase/amend 후 혼자 쓰는 브랜치에서",
        steps: [
          "git push --force-with-lease origin 브랜치명",
          "# --force-with-lease = 남의 커밋은 보호하는 안전한 강제 push",
        ],
      },
      {
        situation: "pull로 해결하고 싶을 때",
        steps: [
          "git pull --rebase origin main",
          "git push origin main",
        ],
      },
    ],
    commands: ["git push", "git pull", "git rebase"],
    relatedConcepts: ["remote-repository", "branch", "commit"],
    analogy: "책 5장까지 있는데 내가 4장을 지우고 새 4장을 넣었어. '그냥 이어붙이기'가 안 되는 거야.",
    cautions: ["팀원과 공유된 브랜치에서 --force 는 위험해."],
  },
  {
    id: "push-no-upstream",
    category: "push/pull 문제",
    title: "upstream 브랜치 설정 안됨",
    message: "fatal: The current branch feature/login has no upstream branch.",
    commonSituations: ["로컬에서 새로 만든 브랜치를 처음 push할 때"],
    cause: "로컬에서 새로 만든 브랜치라 원격에 아직 없어. 어디로 push할지 Git이 몰라.",
    solutions: [
      {
        situation: "처음 push할 때",
        steps: [
          "git push -u origin feature/login",
          "# -u = --set-upstream, 이후부터 git push 만 써도 됨",
        ],
      },
    ],
    commands: ["git push"],
    relatedConcepts: ["branch", "origin", "remote-repository"],
    analogy: "택배 보낼 때 주소 없이 보내면 어디로 가야 할지 몰라. -u 로 주소 한 번 등록하면 이후엔 그냥 보내면 돼.",
  },
  {
    id: "pull-local-changes-overwritten",
    category: "push/pull 문제",
    title: "pull 하면 내 작업이 날아갈 것 같아",
    message: "error: Your local changes to the following files would be overwritten by merge",
    commonSituations: ["수정 중인 파일이 원격에서도 바뀐 경우", "commit 안 하고 pull 시도"],
    cause: "내 미저장 변경사항이 있는데 pull하면 덮어씌워질 수 있어. Git이 보호해주는 거야.",
    solutions: [
      {
        situation: "임시 저장 후 pull",
        steps: [
          "git stash              # 변경사항 임시 보관",
          "git pull origin main",
          "git stash pop          # 다시 꺼내기",
          "# 충돌 있으면 해결",
        ],
      },
      {
        situation: "커밋하고 pull",
        steps: [
          "git add .",
          "git commit -m 'WIP: 작업 중'",
          "git pull origin main",
        ],
      },
    ],
    commands: ["git stash", "git pull", "git add", "git commit"],
    relatedConcepts: ["staging-area", "stash", "merge"],
    analogy: "내 노트에 뭔가 적고 있는데, 다른 사람 내용을 받으면 내 게 지워질 수 있잖아. 먼저 잠깐 어딘가에 메모해두고 받는 거야.",
  },
  {
    id: "fetch-no-change",
    category: "push/pull 문제",
    title: "fetch 했는데 코드가 안 바뀌어요",
    message: "",
    commonSituations: ["git fetch 후 코드를 기대했는데 변화 없음"],
    cause: "fetch는 '다운로드만' 해. 내 브랜치에 반영하려면 merge가 추가로 필요해. pull = fetch + merge야.",
    solutions: [
      {
        situation: "fetch 후 확인하고 합치기",
        steps: [
          "git fetch origin",
          "git log origin/main    # 뭐가 왔는지 확인",
          "git merge origin/main  # 내 브랜치에 반영",
        ],
      },
      {
        situation: "그냥 한 번에 하고 싶으면",
        steps: ["git pull origin main   # fetch + merge 한 번에"],
      },
    ],
    commands: ["git fetch", "git merge", "git pull"],
    relatedConcepts: ["remote-repository", "merge", "branch"],
    analogy: "문 앞에 택배가 왔는지 확인(fetch)했는데, 아직 집 안에 들여놓지(merge) 않은 거야.",
  },

  // ── 브랜치 문제 ───────────────────────────────────────────────────────────
  {
    id: "detached-head",
    category: "브랜치 문제",
    title: "detached HEAD 상태",
    message: "HEAD detached at a1b2c3d",
    commonSituations: ["git checkout <커밋해시> 로 특정 커밋으로 이동", "git log 보다가 실수로 이동"],
    cause: "브랜치가 아닌 특정 커밋에 위치한 상태야. 여기서 커밋하면 브랜치에 연결이 안 돼서 나중에 사라질 수 있어.",
    solutions: [
      {
        situation: "그냥 브랜치로 돌아가기",
        steps: ["git switch main    # 또는 git checkout main"],
      },
      {
        situation: "현재 상태에서 새 브랜치 만들어 보존",
        steps: [
          "git switch -c 새브랜치이름",
          "# 현재 커밋이 새 브랜치에 연결돼",
        ],
      },
    ],
    commands: ["git switch", "git checkout", "git branch"],
    relatedConcepts: ["HEAD", "branch", "commit"],
    analogy: "길을 걷다가 지도에서 벗어난 곳에 있는 상태. 지금 여기서 뭔가 해도 지도에는 안 기록돼. 빨리 지도 위 길로 돌아가야 해.",
  },
  {
    id: "wrong-branch-commit",
    category: "브랜치 문제",
    title: "브랜치 안 바꾸고 main에서 작업해버림",
    message: "",
    commonSituations: ["feature 브랜치 만드는 걸 깜빡하고 main에서 코딩", "push 전에 발견"],
    cause: "실수로 main에서 작업한 상황. push 전이면 충분히 살릴 수 있어.",
    solutions: [
      {
        situation: "push 전에 발견했을 때",
        steps: [
          "git switch -c feature/my-work   # 현재 변경사항째로 새 브랜치 만들기",
          "git switch main",
          "git reset --hard origin/main    # main은 원래대로 되돌리기",
          "# feature 브랜치에는 내 작업이 살아 있어",
        ],
      },
    ],
    commands: ["git switch", "git reset", "git branch"],
    relatedConcepts: ["branch", "commit", "HEAD"],
    analogy: "회사 공용 문서에 내 초안을 써버린 상황. 내 내용을 복사해서 내 문서로 옮기고, 공용 문서는 원래대로 되돌리는 거야.",
  },
  {
    id: "branch-not-found",
    category: "브랜치 문제",
    title: "브랜치를 찾을 수 없음",
    message: "error: pathspec 'feature/login' did not match any file(s) known to git",
    commonSituations: ["오타", "원격에만 있고 로컬엔 없는 브랜치로 이동 시도"],
    cause: "없는 브랜치로 이동하려 했거나, 원격에만 있고 로컬엔 아직 없는 브랜치야.",
    solutions: [
      {
        situation: "브랜치 목록 먼저 확인",
        steps: [
          "git branch -a              # 로컬+원격 전체 확인",
          "git fetch                  # 원격 정보 갱신",
        ],
      },
      {
        situation: "원격에 있는 브랜치 가져오기",
        steps: ["git switch -c feature/login origin/feature/login"],
      },
    ],
    commands: ["git branch", "git fetch", "git switch"],
    relatedConcepts: ["branch", "remote-repository", "origin"],
    analogy: "없는 층을 엘리베이터에서 누른 것. 먼저 층 목록을 확인하거나, 새로 만들어야 해.",
  },
  {
    id: "stash-checkout-conflict",
    category: "브랜치 문제",
    title: "브랜치 바꾸려는데 변경사항 충돌",
    message: "error: Your local changes to the following files would be overwritten by checkout",
    commonSituations: ["수정 중인 파일이 있는데 브랜치 전환 시도"],
    cause: "수정 중인 파일이 있어서 그냥 브랜치를 바꾸면 날아갈 수 있어. Git이 막아준 거야.",
    solutions: [
      {
        situation: "임시 저장 후 이동 (권장)",
        steps: [
          "git stash",
          "git switch 다른브랜치",
          "git stash pop    # 돌아왔을 때 복구",
        ],
      },
      {
        situation: "커밋하고 이동",
        steps: [
          "git add .",
          "git commit -m 'WIP'",
          "git switch 다른브랜치",
        ],
      },
    ],
    commands: ["git stash", "git switch", "git add", "git commit"],
    relatedConcepts: ["stash", "branch", "staging-area"],
    analogy: "요리 중에 다른 방 가려는데 가스불이 켜져 있어서 못 가는 것. 불 끄고(stash) 가야 해.",
  },

  // ── 원격 저장소 연결 문제 ─────────────────────────────────────────────────
  {
    id: "remote-not-found",
    category: "원격 저장소 연결 문제",
    title: "origin이 없어서 push 안 됨",
    message: "fatal: 'origin' does not appear to be a git repository",
    commonSituations: ["git init 후 remote 연결을 안 한 경우"],
    cause: "로컬에서 git init 했는데 GitHub 저장소 주소를 연결 안 한 거야.",
    solutions: [
      {
        situation: "GitHub 저장소 새로 연결",
        steps: [
          "# GitHub에서 새 저장소 생성 (README 없이)",
          "git remote add origin https://github.com/유저명/저장소명.git",
          "git branch -M main",
          "git push -u origin main",
        ],
      },
    ],
    commands: ["git remote", "git push"],
    relatedConcepts: ["origin", "remote-repository", "repository"],
    analogy: "전화를 걸려는데 전화번호를 저장 안 한 상황. 먼저 번호(원격 주소)를 저장해야 전화를 걸 수 있어.",
  },
  {
    id: "remote-url-wrong",
    category: "원격 저장소 연결 문제",
    title: "remote URL이 잘못됨",
    message: "fatal: repository 'https://github.com/...' not found",
    commonSituations: ["저장소 이름이 바뀐 경우", "오타", "저장소가 삭제된 경우"],
    cause: "등록된 원격 주소가 실제 GitHub 저장소 주소와 달라.",
    solutions: [
      {
        situation: "URL 변경하기",
        steps: [
          "git remote -v                           # 현재 주소 확인",
          "git remote set-url origin https://github.com/유저명/새저장소.git",
          "git remote -v                           # 변경 확인",
        ],
      },
    ],
    commands: ["git remote"],
    relatedConcepts: ["origin", "remote-repository"],
    analogy: "저장된 전화번호가 바뀐 번호야. 새 번호로 업데이트해야 연결돼.",
  },
  {
    id: "permission-denied-ssh",
    category: "원격 저장소 연결 문제",
    title: "권한 거부 — SSH 인증 실패",
    message: "Permission denied (publickey). fatal: Could not read from remote repository.",
    commonSituations: ["새 컴퓨터에서 처음 GitHub 연결", "SSH 키 등록 안 된 경우"],
    cause: "GitHub이 내 컴퓨터를 모르는 상태야. SSH 키를 GitHub에 등록해야 '이 컴퓨터 맞아요'가 돼.",
    solutions: [
      {
        situation: "SSH 키 생성 및 등록",
        steps: [
          "ssh-keygen -t ed25519 -C 'your@email.com'",
          "cat ~/.ssh/id_ed25519.pub    # 공개키 복사",
          "# GitHub > Settings > SSH Keys > New SSH Key 에 붙여넣기",
          "ssh -T git@github.com        # 연결 테스트",
        ],
      },
    ],
    commands: ["git remote", "git clone"],
    relatedConcepts: ["remote-repository", "origin"],
    analogy: "회사 건물 출입 카드 없이 들어가려는 상황. 카드(SSH 키)를 만들고 보안팀(GitHub)에 등록해야 들어갈 수 있어.",
  },
  {
    id: "https-auth-failed",
    category: "원격 저장소 연결 문제",
    title: "HTTPS 인증 실패 — 비밀번호 안됨",
    message: "remote: Support for password authentication was removed. fatal: Authentication failed",
    commonSituations: ["GitHub 비밀번호로 push 시도"],
    cause: "GitHub이 2021년부터 비밀번호 대신 Personal Access Token(PAT)을 요구해.",
    solutions: [
      {
        situation: "Personal Access Token 발급",
        steps: [
          "# GitHub > Settings > Developer Settings > Personal Access Tokens > Tokens (classic)",
          "# New personal access token 클릭",
          "# repo 권한 체크 후 생성",
          "git push origin main",
          "# Username: GitHub 아이디",
          "# Password: 발급받은 토큰 붙여넣기",
          "git config --global credential.helper store  # 토큰 저장",
        ],
      },
    ],
    commands: ["git push"],
    relatedConcepts: ["remote-repository", "origin"],
    analogy: "회사 시스템이 OTP 방식으로 바뀌었는데 예전 비밀번호로 로그인 시도한 상황.",
  },

  // ── commit/add 문제 ───────────────────────────────────────────────────────
  {
    id: "nothing-to-commit",
    category: "commit/add 문제",
    title: "add 안 하고 commit — 아무것도 없다고 해",
    message: "nothing to commit, working tree clean",
    commonSituations: ["git add 없이 git commit 시도", "파일 저장 안 된 채로 commit 시도"],
    cause: "staging area가 비어 있어. commit은 add한 것들만 저장해.",
    solutions: [
      {
        situation: "add 후 commit",
        steps: [
          "git status         # 현재 상태 확인",
          "git add .          # 전체 파일 staging",
          "git commit -m '메시지'",
        ],
      },
      {
        situation: "추적 중인 파일만 한 번에",
        steps: ["git commit -am '메시지'    # 새 파일(untracked)은 제외됨"],
      },
    ],
    commands: ["git add", "git commit", "git status"],
    relatedConcepts: ["staging-area", "commit"],
    analogy: "장바구니에 아무것도 안 담고 계산대 갔더니 '살 게 없는데요?' 하는 것. add로 먼저 담아야 해.",
  },
  {
    id: "commit-message-fix",
    category: "commit/add 문제",
    title: "커밋 메시지 잘못 썼어",
    message: "",
    commonSituations: ["오타", "잘못된 내용으로 커밋", "push 전 수정 원할 때"],
    cause: "이미 커밋한 메시지를 바꾸고 싶은 상황.",
    solutions: [
      {
        situation: "push 전 (로컬만 있을 때) — 권장",
        steps: ["git commit --amend -m '올바른 커밋 메시지'"],
      },
      {
        situation: "push 후 (신중하게)",
        steps: [
          "git commit --amend -m '올바른 커밋 메시지'",
          "git push --force-with-lease origin 브랜치명",
          "# 팀원 있으면 먼저 알리기!",
        ],
      },
    ],
    commands: ["git commit"],
    relatedConcepts: ["commit"],
    analogy: "영수증에 금액을 잘못 적었는데, push 전이면 그 영수증을 새로 쓸 수 있어. push 후엔 모두에게 알리고 고쳐야 해.",
    cautions: ["push 후 amend + force push는 팀원에게 영향을 줄 수 있어."],
  },
  {
    id: "gitignore-not-working",
    category: "commit/add 문제",
    title: ".gitignore 설정했는데 파일이 계속 올라가",
    message: "",
    commonSituations: ["이미 추적 중인 파일을 .gitignore에 추가", "node_modules가 계속 올라감"],
    cause: "이미 Git이 추적 중인 파일은 .gitignore를 추가해도 계속 추적해. 캐시를 지워야 해.",
    solutions: [
      {
        situation: "이미 추적된 파일 gitignore 적용",
        steps: [
          "git rm -r --cached .     # 추적 캐시 전체 제거",
          "git add .",
          "git commit -m 'chore: gitignore 재적용'",
        ],
      },
      {
        situation: "특정 파일만",
        steps: [
          "git rm --cached node_modules -r",
          "git add .",
          "git commit -m 'chore: node_modules 추적 제거'",
        ],
      },
    ],
    commands: ["git rm", "git add", "git commit"],
    relatedConcepts: ["staging-area", "commit", "repository"],
    analogy: "이미 연락처에 저장된 사람을 차단 목록에 추가해도 기존 연락은 남아 있어. 연락 기록을 먼저 지워야 완전히 차단돼.",
  },
  {
    id: "unstage-file",
    category: "commit/add 문제",
    title: "add한 파일 취소하고 싶어",
    message: "",
    commonSituations: ["git add . 했는데 올리기 싫은 파일이 포함됨"],
    cause: "staging area에 파일이 있는데 내리고 싶은 상황.",
    solutions: [
      {
        situation: "특정 파일만 내리기",
        steps: ["git restore --staged 파일명"],
      },
      {
        situation: "전체 unstage",
        steps: ["git restore --staged ."],
      },
      {
        situation: "구버전 방식",
        steps: ["git reset HEAD 파일명"],
      },
    ],
    commands: ["git restore", "git reset", "git status"],
    relatedConcepts: ["staging-area"],
    analogy: "장바구니에 넣었다가 '이건 안 사야겠다' 하고 다시 꺼내는 것.",
  },

  // ── 되돌리기/복구 문제 ────────────────────────────────────────────────────
  {
    id: "undo-last-commit",
    category: "되돌리기/복구 문제",
    title: "마지막 커밋 취소하고 싶어",
    message: "",
    commonSituations: ["잘못된 파일이 포함된 커밋", "메시지 외에 내용도 바꾸고 싶을 때"],
    cause: "마지막 커밋을 없애거나 수정하고 싶은 상황.",
    solutions: [
      {
        situation: "커밋만 취소, 변경사항 유지 (push 전)",
        steps: [
          "git reset --soft HEAD~1",
          "# 파일들은 staging 상태로 남아 있어",
        ],
      },
      {
        situation: "커밋 + staging 취소, 파일 유지",
        steps: ["git reset HEAD~1    # mixed가 기본값"],
      },
      {
        situation: "커밋 + 변경사항 모두 제거",
        steps: [
          "git reset --hard HEAD~1",
          "# 주의: 변경사항도 사라져!",
        ],
      },
    ],
    commands: ["git reset"],
    relatedConcepts: ["commit", "HEAD", "staging-area"],
    analogy: "세이브 포인트 하나 전으로 로드하는 것. soft는 아이템만 남기고, hard는 아이템도 다 사라져.",
    cautions: ["push한 커밋을 reset하면 push 시 오류 발생. 그 경우엔 revert를 써."],
  },
  {
    id: "undo-pushed-commit",
    category: "되돌리기/복구 문제",
    title: "이미 push된 커밋 되돌리기",
    message: "",
    commonSituations: ["main에 잘못된 코드를 push한 경우", "팀원이 이미 pull 해간 경우"],
    cause: "push된 커밋은 다른 사람도 가지고 있을 수 있어서 reset으로 지우면 안 돼. revert로 안전하게.",
    solutions: [
      {
        situation: "안전하게 되돌리기 (권장)",
        steps: [
          "git revert HEAD            # 마지막 커밋 되돌리는 새 커밋 생성",
          "git push origin main",
        ],
      },
      {
        situation: "여러 커밋 되돌리기",
        steps: [
          "git revert HEAD~3..HEAD    # 최근 3개 커밋 되돌리기",
          "git push origin main",
        ],
      },
    ],
    commands: ["git revert", "git push"],
    relatedConcepts: ["commit", "revert", "remote-repository"],
    analogy: "이미 제출한 숙제에 오류가 있어서, 정정 제출하는 것. 기존 제출 기록을 지우는 게 아니라 '정정본'을 따로 내는 거야.",
    cautions: ["reset --hard + force push 는 팀원 커밋을 날릴 수 있어."],
  },
  {
    id: "recover-lost-code",
    category: "되돌리기/복구 문제",
    title: "reset --hard 로 코드 날려버림",
    message: "",
    commonSituations: ["git reset --hard 후 코드가 사라짐"],
    cause: "reset --hard는 변경사항을 완전히 지우지만, Git reflog에는 기록이 남아 있어.",
    solutions: [
      {
        situation: "reflog로 복구",
        steps: [
          "git reflog                 # HEAD 이동 기록 확인",
          "# HEAD@{N} 에서 복구할 시점 찾기",
          "git reset --hard HEAD@{2}  # 해당 시점으로 복구",
        ],
      },
      {
        situation: "브랜치로 복구",
        steps: [
          "git reflog",
          "git checkout -b 복구브랜치 <커밋해시>",
        ],
      },
    ],
    commands: ["git reflog", "git reset", "git checkout"],
    relatedConcepts: ["reflog", "HEAD", "commit"],
    analogy: "파일을 휴지통에 버렸는데 거기서 복구하는 것. reflog가 Git의 휴지통 역할이야.",
  },
  {
    id: "merge-abort",
    category: "되돌리기/복구 문제",
    title: "merge / rebase 중간에 취소하고 싶어",
    message: "",
    commonSituations: ["merge 충돌이 너무 많아서 포기", "rebase 중 꼬인 상황"],
    cause: "merge나 rebase 진행 중인데 너무 복잡해서 원래 상태로 돌아가고 싶은 상황.",
    solutions: [
      {
        situation: "merge 취소",
        steps: ["git merge --abort"],
      },
      {
        situation: "rebase 취소",
        steps: ["git rebase --abort"],
      },
    ],
    commands: ["git merge", "git rebase"],
    relatedConcepts: ["merge", "rebase", "conflict"],
    analogy: "퍼즐 맞추다가 너무 복잡해서 다 뒤엎고 원래대로 돌려놓는 것. --abort면 깔끔하게 원상복구야.",
  },

  // ── merge/rebase 충돌 ────────────────────────────────────────────────────
  {
    id: "merge-conflict-content",
    category: "merge/rebase 충돌",
    title: "같은 파일을 둘 다 수정해서 충돌 발생",
    message: "CONFLICT (content): Merge conflict in src/App.tsx\nAutomatic merge failed; fix conflicts and then commit the result.",
    commonSituations: ["두 브랜치에서 같은 파일의 같은 줄 수정", "pull 후 충돌 발생"],
    cause: "Git이 어느 쪽 내용이 맞는지 판단할 수 없어. 직접 선택해줘야 해.",
    solutions: [
      {
        situation: "충돌 해결 후 커밋",
        steps: [
          "git status                 # 충돌 파일 확인",
          "# 에디터에서 파일 열기",
          "# <<<<<<< HEAD  ~ >>>>>>> 사이 직접 편집",
          "# 원하는 내용만 남기고 마커 모두 삭제",
          "git add <해결한 파일>",
          "git commit -m 'resolve: 충돌 해결'",
        ],
      },
    ],
    commands: ["git status", "git add", "git commit"],
    relatedConcepts: ["conflict", "merge", "branch"],
    analogy: "두 사람이 같은 발표 슬라이드 3번 문장을 서로 다르게 수정했어. Git이 '둘 다 다른데, 어느 거 써?'라고 물어보는 상태야. 직접 골라줘야 해.",
    cautions: [
      "<<<<<<< HEAD, =======, >>>>>>> 마커를 파일에 남긴 채 커밋하면 안 돼.",
      "VSCode는 충돌을 시각적으로 보여주고 버튼으로 선택할 수 있어.",
    ],
  },
  {
    id: "merge-conflict-delete-vs-modify",
    category: "merge/rebase 충돌",
    title: "한 쪽은 파일을 삭제하고 한 쪽은 수정함",
    message: "CONFLICT (modify/delete): 파일명 deleted in HEAD and modified in branch",
    commonSituations: ["내가 파일 삭제, 팀원이 같은 파일 수정", "반대 상황"],
    cause: "한 쪽은 지우고 싶고, 한 쪽은 수정해서 남기고 싶은 상황. 뭘 할지 결정해야 해.",
    solutions: [
      {
        situation: "파일을 살리고 싶을 때",
        steps: [
          "git checkout HEAD -- 파일명   # 수정본 살리기",
          "git add 파일명",
          "git commit -m 'resolve: 파일 유지 결정'",
        ],
      },
      {
        situation: "파일을 삭제 유지하고 싶을 때",
        steps: [
          "git rm 파일명",
          "git commit -m 'resolve: 파일 삭제 유지'",
        ],
      },
    ],
    commands: ["git checkout", "git rm", "git add", "git commit"],
    relatedConcepts: ["conflict", "merge"],
    analogy: "팀원이 수정한 문서를 내가 이미 버렸어. '그 문서 살릴래, 버릴래?' 결정해야 하는 것.",
  },
  {
    id: "rebase-conflict",
    category: "merge/rebase 충돌",
    title: "rebase 중 충돌 발생",
    message: "CONFLICT (content): Merge conflict in 파일명\nerror: could not apply <커밋해시>...",
    commonSituations: ["git rebase main 실행 중 충돌"],
    cause: "rebase는 커밋을 하나씩 다시 얹는 과정이라, 각 커밋마다 충돌이 날 수 있어.",
    solutions: [
      {
        situation: "충돌 해결 후 계속",
        steps: [
          "# 파일 열어서 충돌 해결",
          "git add <해결한 파일>",
          "git rebase --continue   # 다음 커밋으로",
          "# 또 충돌 나면 반복",
        ],
      },
      {
        situation: "너무 복잡하면 취소",
        steps: ["git rebase --abort    # 원래 상태로 되돌아가기"],
      },
    ],
    commands: ["git rebase", "git add"],
    relatedConcepts: ["rebase", "conflict", "commit"],
    analogy: "책 챕터를 하나씩 새 책에 옮겨 쓰는데, 각 챕터마다 원본이랑 내용이 달라서 하나씩 확인하고 고쳐야 하는 상황.",
    cautions: ["merge 충돌이랑 다르게 rebase는 --continue로 이어가는 구조야.", "포기하면 --abort 로 완전히 취소 가능."],
  },

  // ── 꼬인 상태 ─────────────────────────────────────────────────────────────
  {
    id: "nothing-shows-on-github",
    category: "꼬인 상태",
    title: "commit 했는데 GitHub에 아무것도 안 올라와",
    message: "",
    commonSituations: ["commit만 하고 push 안 한 경우"],
    cause: "commit은 로컬에만 저장돼. GitHub에 올리려면 push가 따로 필요해.",
    solutions: [
      {
        situation: "push 하기",
        steps: [
          "git push origin main",
          "# 처음이면",
          "git push -u origin main",
        ],
      },
    ],
    commands: ["git push"],
    relatedConcepts: ["commit", "remote-repository", "local-repository"],
    analogy: "노트에 숙제를 다 했는데 구글 클래스룸에 제출을 안 한 거야. commit = 노트에 적기, push = 제출하기.",
  },
  // ── 이상한 상황 ──────────────────────────────────────────────────────────
  {
    id: "force-push-overwrote-team",
    category: "이상한 상황",
    title: "push 했는데 팀원 커밋이 사라짐",
    message: "hint: Updates were rejected because the tip of your current branch is behind",
    commonSituations: [
      "rebase 후 force push 했을 때",
      "--force 옵션을 무심코 사용했을 때",
      "팀 공유 브랜치에 force push 했을 때",
    ],
    cause: "git push --force 는 원격 저장소의 히스토리를 내 로컬로 완전히 덮어써. 팀원이 쌓아둔 커밋이 지워질 수 있어.",
    solutions: [
      {
        situation: "팀원 커밋을 복구해야 할 때",
        steps: [
          "git reflog                          # 덮어쓰기 전 해시 찾기",
          "git checkout -b 복구브랜치 <해시>   # 사라진 커밋으로 브랜치 만들기",
          "git push origin 복구브랜치          # 팀원에게 복구 내용 공유",
        ],
      },
      {
        situation: "앞으로 예방하려면",
        steps: [
          "git push --force-with-lease  # 원격에 변경이 있으면 거절됨 (안전)",
          "# main/develop 브랜치엔 force push 절대 금지",
        ],
      },
    ],
    commands: ["git reflog", "git push --force-with-lease"],
    relatedConcepts: ["concept-force-push", "git-reflog", "git-push"],
    analogy: "공유 구글 문서에서 '이전 버전으로 복원'을 누르면 다른 사람 편집 내용이 사라지는 것과 같아.",
    cautions: ["팀 브랜치에 force push하면 복구가 매우 어려움", "--force-with-lease 사용 습관화"],
  },
  {
    id: "checkout-files-disappeared",
    category: "이상한 상황",
    title: "브랜치 바꿨는데 파일이 사라짐",
    message: "",
    commonSituations: [
      "feature 브랜치에서 main으로 바꿨을 때",
      "새 파일을 만들었는데 브랜치 이동 후 안 보임",
    ],
    cause: "브랜치마다 파일 상태가 달라. main에 없는 파일은 feature 브랜치에서만 존재해. 브랜치를 바꾸면 그 브랜치의 스냅샷으로 파일이 바뀌는 거야.",
    solutions: [
      {
        situation: "사라진 파일을 다시 보고 싶을 때",
        steps: [
          "git branch -a                # 브랜치 목록 확인",
          "git checkout feature브랜치  # 파일이 있던 브랜치로 돌아가기",
          "git log --oneline            # 파일이 있었는지 확인",
        ],
      },
      {
        situation: "main에도 그 파일을 반영하고 싶을 때",
        steps: [
          "git checkout main",
          "git merge feature브랜치   # feature 브랜치를 main에 합치기",
        ],
      },
    ],
    commands: ["git branch", "git checkout", "git merge"],
    relatedConcepts: ["git-branch", "git-checkout", "git-merge"],
    analogy: "서랍마다 다른 물건이 들어있어. A 서랍(main)엔 없는 물건이 B 서랍(feature)엔 있는 거야. 서랍을 바꾼 거지 물건이 사라진 게 아니야.",
  },
  {
    id: "pull-auto-merged-weird",
    category: "이상한 상황",
    title: "pull 했는데 코드가 이상하게 섞임",
    message: "Auto-merging src/App.tsx\nMerge made by the 'ort' strategy.",
    commonSituations: [
      "팀원이 같은 파일을 수정한 상태에서 pull 했을 때",
      "pull 했는데 갑자기 merge commit이 생겼을 때",
    ],
    cause: "git pull = git fetch + git merge야. 원격에 새 커밋이 있으면 자동으로 merge를 시도해. 코드가 겹치면 자동 merge가 되고, 히스토리에 merge commit이 생겨.",
    solutions: [
      {
        situation: "merge commit 없이 깔끔하게 pull 하고 싶을 때",
        steps: [
          "git pull --rebase            # merge 대신 rebase로 pull",
          "# 또는 기본값 설정",
          "git config --global pull.rebase true",
        ],
      },
      {
        situation: "자동 merge된 내용 확인하기",
        steps: [
          "git log --oneline --graph -5  # merge 히스토리 확인",
          "git diff HEAD~1               # 무엇이 합쳐졌는지 확인",
        ],
      },
    ],
    commands: ["git pull", "git pull --rebase", "git fetch", "git merge"],
    relatedConcepts: ["git-pull", "git-fetch", "git-merge", "git-rebase"],
    analogy: "혼자 쓰던 공유 문서를 열었는데 팀원 수정 내용이 자동으로 합쳐진 것. git이 알아서 합쳐줬는데 결과가 어색할 수 있어.",
  },
  {
    id: "pushed-wrong-branch",
    category: "이상한 상황",
    title: "push 했는데 GitHub에 반영이 안 됨",
    message: "",
    commonSituations: [
      "다른 브랜치에 push 했을 때",
      "main 말고 feature 브랜치에 올렸을 때",
      "upstream 설정이 안 됐을 때",
    ],
    cause: "push는 현재 브랜치 기준으로 올라가. main을 보고 있는데 실제로는 feature 브랜치에 push 했거나, GitHub에서 다른 브랜치를 보고 있을 수 있어.",
    solutions: [
      {
        situation: "현재 어느 브랜치에 push 됐는지 확인",
        steps: [
          "git branch -vv               # 로컬 브랜치 + 연결된 원격 브랜치 확인",
          "git log --oneline origin/main  # 원격 main 상태 확인",
          "git push origin main           # main에 명시적으로 push",
        ],
      },
      {
        situation: "잘못된 브랜치에 push했고 main으로 옮기고 싶을 때",
        steps: [
          "git checkout main",
          "git merge feature브랜치",
          "git push origin main",
        ],
      },
    ],
    commands: ["git branch -vv", "git push origin main", "git log"],
    relatedConcepts: ["git-push", "git-branch", "concept-upstream", "concept-origin"],
    analogy: "택배를 보냈는데 주소를 잘못 적은 것. 보내긴 했는데 엉뚱한 곳(브랜치)에 도착한 거야.",
  },
  {
    id: "stash-forgotten",
    category: "이상한 상황",
    title: "stash 해놓고 잊어버림",
    message: "",
    commonSituations: [
      "급하게 stash 후 다른 작업을 한 경우",
      "stash가 여러 개 쌓인 경우",
      "stash pop을 안 한 채 브랜치를 바꾼 경우",
    ],
    cause: "git stash는 임시 보관소인데, 꺼내는 것(pop/apply)을 잊으면 작업 내용이 stash 스택에 그대로 남아있어.",
    solutions: [
      {
        situation: "stash 목록 확인 및 꺼내기",
        steps: [
          "git stash list                        # 쌓인 stash 목록 보기",
          "git stash show stash@{0}              # 가장 최근 stash 내용 확인",
          "git stash pop                         # 꺼내고 목록에서 삭제",
          "git stash apply stash@{1}             # 특정 번호 꺼내기 (목록 유지)",
        ],
      },
      {
        situation: "stash 정리하기",
        steps: [
          "git stash drop stash@{0}   # 특정 stash 삭제",
          "git stash clear            # 전체 삭제 (주의!)",
        ],
      },
    ],
    commands: ["git stash list", "git stash pop", "git stash apply", "git stash drop"],
    relatedConcepts: ["git-stash", "git-branch"],
    analogy: "서랍에 급하게 넣어둔 메모. 나중에 서랍을 열어봐야 있는지 알 수 있어. git stash list가 서랍 열어보기야.",
    cautions: ["git stash clear는 모든 stash를 삭제하니 주의"],
  },

  {
    id: "status-confusing",
    category: "꼬인 상태",
    title: "git status가 이해 안 돼",
    message: "",
    commonSituations: ["처음 git을 배우는 상황", "상태 메시지가 뭔 뜻인지 모름"],
    cause: "git status는 3가지 영역의 상태를 동시에 보여줘서 처음엔 헷갈려.",
    solutions: [
      {
        situation: "상태 해석하기",
        steps: [
          "git status",
          "",
          "# Changes to be committed:    → add 된 파일 (staging)",
          "# Changes not staged:         → 수정됐지만 add 안 된 파일",
          "# Untracked files:            → Git이 모르는 새 파일",
        ],
      },
    ],
    commands: ["git status"],
    relatedConcepts: ["staging-area", "working-directory", "commit"],
    analogy: "요리 상태 확인: '재료 준비됨(staging)', '재료 손질 중(수정됨)', '냉장고에 있는 재료(untracked)' 이렇게 3가지야.",
  },
  {
    id: "log-hard-to-read",
    category: "꼬인 상태",
    title: "git log가 너무 복잡해",
    message: "",
    commonSituations: ["git log 기본 출력이 너무 많은 정보"],
    cause: "기본 git log는 정보가 많아서 한눈에 파악이 어려워.",
    solutions: [
      {
        situation: "간결하게 보기",
        steps: [
          "git log --oneline             # 한 줄씩",
          "git log --oneline --graph --all  # 브랜치 그래프 포함",
          "git log --oneline -5          # 최근 5개만",
        ],
      },
    ],
    commands: ["git log"],
    relatedConcepts: ["commit", "branch", "HEAD"],
    analogy: "일기장을 전체 다 펼치는 대신 목차만 보는 것. --oneline이 목차야.",
  },
  {
    id: "everything-broken",
    category: "꼬인 상태",
    title: "뭔가 꼬여서 아무것도 못 하겠어",
    message: "",
    commonSituations: ["여러 작업이 뒤섞인 상태", "뭐가 문제인지 파악 안 됨"],
    cause: "여러 변경사항이 뒤섞이거나 작업 흐름을 놓친 상태야. 먼저 지금 상태를 파악하는 게 중요해.",
    solutions: [
      {
        situation: "현재 상태 파악부터",
        steps: [
          "git status                 # 지금 어떤 상태?",
          "git log --oneline -5       # 최근 커밋 흐름",
          "git branch -a              # 어느 브랜치?",
          "git stash list             # 임시 저장된 게 있나?",
        ],
      },
      {
        situation: "정말 다 초기화하고 싶으면",
        steps: [
          "git stash                  # 변경사항 일단 보관",
          "git checkout main",
          "git reset --hard origin/main  # 원격 기준으로 초기화",
        ],
      },
    ],
    commands: ["git status", "git log", "git branch", "git stash"],
    relatedConcepts: ["staging-area", "HEAD", "branch"],
    analogy: "방이 너무 어질러져서 어디서부터 치워야 할지 모르는 상황. 일단 방 전체 상태를 파악(status)하는 게 먼저야.",
  },
];
