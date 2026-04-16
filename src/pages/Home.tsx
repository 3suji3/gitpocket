import { useState } from "react";
import { gitItems, gitCategories, GitCategory } from "../data/gitItems";
import { errors, errorCategories, ErrorCategory } from "../data/errors";
import { GitCard } from "../components/GitCard";
import { ErrorCard } from "../components/ErrorCard";
import { SearchBar } from "../components/SearchBar";
import { Diagnosis } from "../components/Diagnosis";
import { Templates } from "../components/Templates";
import { ComparisonPage } from "../components/ComparisonPage";
import { RecentItem } from "../hooks/useRecent";

type MainTab = "git" | "errors" | "templates" | "compare";

interface HomeProps {
  onSelectGit: (id: string) => void;
  onSelectError: (id: string) => void;
  recent: RecentItem[];
  onClearRecent: () => void;
}

export function Home({ onSelectGit, onSelectError, recent, onClearRecent }: HomeProps) {
  const [tab, setTab] = useState<MainTab>("git");
  const [query, setQuery] = useState("");
  const [gitCat, setGitCat] = useState<GitCategory | "전체">("전체");
  const [errCat, setErrCat] = useState<ErrorCategory | "전체">("전체");
  const [showDiag, setShowDiag] = useState(false);

  const q = query.toLowerCase();
  const isSearching = q.length > 0;

  const filteredGit = gitItems.filter((g) => {
    const matchSearch =
      !isSearching ||
      g.title.toLowerCase().includes(q) ||
      g.summary.toLowerCase().includes(q) ||
      g.easyExplanation.toLowerCase().includes(q) ||
      g.analogy.toLowerCase().includes(q) ||
      g.exampleCommands.some((c) => c.toLowerCase().includes(q));
    const matchCat = gitCat === "전체" || g.category === gitCat;
    return matchSearch && matchCat;
  });

  const filteredErrors = errors.filter((e) => {
    const matchSearch =
      !isSearching ||
      e.title.toLowerCase().includes(q) ||
      e.message.toLowerCase().includes(q) ||
      e.cause.toLowerCase().includes(q) ||
      e.analogy.toLowerCase().includes(q) ||
      e.commonSituations.some((s) => s.toLowerCase().includes(q)) ||
      e.commands.some((c) => c.toLowerCase().includes(q));
    const matchCat = errCat === "전체" || e.category === errCat;
    return matchSearch && matchCat;
  });

  return (
    <div className="home">
      {/* 진단 버튼 */}
      <button className="diag-trigger" onClick={() => setShowDiag(true)}>
        <span>🧭</span>
        <span>지금 어떤 상태인가요? — 상황 진단</span>
        <span className="diag-trigger-arrow">→</span>
      </button>

      <SearchBar value={query} onChange={setQuery} />

      {/* 최근 본 항목 */}
      {!isSearching && recent.length > 0 && (
        <div className="recent-section">
          <div className="recent-header">
            <span className="recent-title">🕐 최근 본 항목</span>
            <button className="recent-clear" onClick={onClearRecent}>지우기</button>
          </div>
          <div className="recent-chips">
            {recent.map((r) => (
              <button
                key={`${r.type}-${r.id}`}
                className={`recent-chip ${r.type === "error" ? "recent-error" : "recent-git"}`}
                onClick={() => r.type === "git" ? onSelectGit(r.id) : onSelectError(r.id)}
              >
                {r.type === "error" ? "❗" : "⎇"} {r.title}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 4개 탭 */}
      <div className="tabs tabs-4">
        <button className={`tab-btn ${tab === "git" ? "tab-active" : ""}`} onClick={() => setTab("git")}>
          ⎇ 명령어/개념
        </button>
        <button className={`tab-btn ${tab === "errors" ? "tab-active" : ""}`} onClick={() => setTab("errors")}>
          ❗ 에러 해결
        </button>
        <button className={`tab-btn ${tab === "templates" ? "tab-active" : ""}`} onClick={() => setTab("templates")}>
          ⚡ 템플릿
        </button>
        <button className={`tab-btn ${tab === "compare" ? "tab-active" : ""}`} onClick={() => setTab("compare")}>
          🔄 비교
        </button>
      </div>

      {/* 하위 카테고리 */}
      {tab === "git" && !isSearching && (
        <div className="category-scroll">
          {(["전체", ...gitCategories] as (GitCategory | "전체")[]).map((cat) => (
            <button
              key={cat}
              className={`category-chip ${gitCat === cat ? "category-active git-active" : ""}`}
              onClick={() => setGitCat(cat)}
            >{cat}</button>
          ))}
        </div>
      )}

      {tab === "errors" && !isSearching && (
        <div className="category-scroll">
          {(["전체", ...errorCategories] as (ErrorCategory | "전체")[]).map((cat) => (
            <button
              key={cat}
              className={`category-chip ${errCat === cat ? "category-active" : ""}`}
              onClick={() => setErrCat(cat)}
            >{cat}</button>
          ))}
        </div>
      )}

      {/* 검색 통합 결과 */}
      {isSearching ? (
        <div className="search-results">
          {filteredGit.length > 0 && (
            <div>
              <h3 className="result-section-title">⎇ Git ({filteredGit.length})</h3>
              <div className="card-grid">
                {filteredGit.map((g) => (
                  <GitCard key={g.id} item={g} onClick={() => onSelectGit(g.id)} />
                ))}
              </div>
            </div>
          )}
          {filteredErrors.length > 0 && (
            <div>
              <h3 className="result-section-title">❗ 에러 ({filteredErrors.length})</h3>
              <div className="card-grid">
                {filteredErrors.map((e) => (
                  <ErrorCard key={e.id} error={e} onClick={() => onSelectError(e.id)} />
                ))}
              </div>
            </div>
          )}
          {filteredGit.length === 0 && filteredErrors.length === 0 && (
            <div className="empty-state"><span>🔍</span><p>'{query}'에 대한 결과가 없어요</p></div>
          )}
        </div>
      ) : tab === "git" ? (
        <>
          <p className="list-count">{filteredGit.length}개</p>
          <div className="card-grid">
            {filteredGit.map((g) => (
              <GitCard key={g.id} item={g} onClick={() => onSelectGit(g.id)} />
            ))}
          </div>
        </>
      ) : tab === "errors" ? (
        <>
          <p className="list-count">{filteredErrors.length}개</p>
          <div className="card-grid">
            {filteredErrors.map((e) => (
              <ErrorCard key={e.id} error={e} onClick={() => onSelectError(e.id)} />
            ))}
          </div>
        </>
      ) : tab === "templates" ? (
        <Templates />
      ) : (
        <ComparisonPage onNavigate={onSelectGit} />
      )}

      {showDiag && (
        <Diagnosis onSelectError={onSelectError} onSelectGit={onSelectGit} onClose={() => setShowDiag(false)} />
      )}
    </div>
  );
}
