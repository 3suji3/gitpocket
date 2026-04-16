import { useState } from "react";
import { Home } from "./pages/Home";
import { GitDetail } from "./pages/GitDetail";
import { ErrorDetail } from "./pages/ErrorDetail";
import { useRecent } from "./hooks/useRecent";
import { gitItems } from "./data/gitItems";
import { errors } from "./data/errors";
import "./index.css";

type Page =
  | { type: "home"; tab?: string }
  | { type: "git"; id: string }
  | { type: "error"; id: string };

const NAV_ITEMS = [
  { tab: "git",       icon: "⎇", label: "명령어" },
  { tab: "errors",    icon: "❗", label: "에러" },
  { tab: "templates", icon: "⚡", label: "템플릿" },
  { tab: "compare",   icon: "🔄", label: "비교" },
];

export default function App() {
  const [page, setPage] = useState<Page>({ type: "home" });
  const [mobileTab, setMobileTab] = useState("git");
  const { recent, addRecent, clearRecent } = useRecent();

  const goHome = () => setPage({ type: "home" });

  const goToGit = (id: string) => {
    const item = gitItems.find((g) => g.id === id);
    if (item) addRecent({ type: "git", id, title: item.title });
    setPage({ type: "git", id });
  };

  const goToError = (id: string) => {
    const item = errors.find((e) => e.id === id);
    if (item) addRecent({ type: "error", id, title: item.title });
    setPage({ type: "error", id });
  };

  const handleMobileNav = (tab: string) => {
    setMobileTab(tab);
    setPage({ type: "home", tab });
  };

  return (
    <div className="app">
      <header className="app-header">
        <button className="logo" onClick={goHome}>
          <span className="logo-icon">⎇</span>
          <span className="logo-text">GitPocket</span>
        </button>
        <span className="header-sub">명령어 · 개념 · 에러해결 한 눈에</span>
      </header>

      <main className="app-main">
        {page.type === "home" && (
          <Home
            onSelectGit={goToGit}
            onSelectError={goToError}
            recent={recent}
            onClearRecent={clearRecent}
          />
        )}
        {page.type === "git" && (
          <GitDetail id={page.id} onBack={goHome} onNavigate={goToGit} />
        )}
        {page.type === "error" && (
          <ErrorDetail id={page.id} onBack={goHome} onNavigateGit={goToGit} />
        )}
      </main>

      {/* 모바일 하단 탭 */}
      <nav className="bottom-nav">
        {NAV_ITEMS.map((nav) => (
          <button
            key={nav.tab}
            className={`bottom-nav-btn ${mobileTab === nav.tab && page.type === "home" ? "bottom-nav-active" : ""}`}
            onClick={() => handleMobileNav(nav.tab)}
          >
            <span className="nav-icon">{nav.icon}</span>
            <span>{nav.label}</span>
          </button>
        ))}
      </nav>

      <footer className="app-footer">
        <span>GitPocket · 개인용 Git 네비게이션</span>
      </footer>
    </div>
  );
}
