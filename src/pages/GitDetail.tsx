import { gitItems, DangerLevel } from "../data/gitItems";
import { CodeBlock } from "../components/CodeBlock";
import { TextWithTooltip } from "../components/TextWithTooltip";

interface GitDetailProps {
  id: string;
  onBack: () => void;
  onNavigate: (id: string) => void;
}

function DangerBadge({ level }: { level: DangerLevel }) {
  if (level === "safe")
    return <span className="danger-badge safe-badge">🟢 안전</span>;
  if (level === "caution")
    return <span className="danger-badge caution-badge">🟡 주의</span>;
  return <span className="danger-badge danger-badge-red">🔴 위험</span>;
}

export function GitDetail({ id, onBack, onNavigate }: GitDetailProps) {
  const item = gitItems.find((g) => g.id === id);

  if (!item)
    return (
      <div className="detail-page">
        <button className="back-btn" onClick={onBack}>← 뒤로</button>
        <p>항목을 찾을 수 없어요.</p>
      </div>
    );

  const related = gitItems.filter((g) => item.relatedConcepts.includes(g.id));
  const confusing = gitItems.filter((g) => item.confusingWith?.includes(g.id));
  const next = gitItems.filter((g) => item.nextRecommended?.includes(g.id));

  return (
    <div className="detail-page">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <button className="bc-item" onClick={onBack}>홈</button>
        <span className="bc-sep">›</span>
        <span className="bc-item bc-current">{item.category}</span>
        <span className="bc-sep">›</span>
        <span className="bc-item bc-current">{item.title}</span>
      </div>

      {/* 헤더 */}
      <div className="detail-header-row">
        <span className="card-tag git-tag">{item.category}</span>
        <DangerBadge level={item.dangerLevel} />
      </div>
      <h1 className="detail-title">{item.title}</h1>
      <p className="detail-short">{item.summary}</p>

      {/* 주의사항 — 위험/주의 등급이면 상단에 표시 */}
      {item.cautions && item.cautions.length > 0 && (
        <div className={`caution-banner ${item.dangerLevel === "danger" ? "danger-banner" : ""}`}>
          <span className="caution-banner-icon">{item.dangerLevel === "danger" ? "🔴" : "⚠️"}</span>
          <div>
            <strong>{item.dangerLevel === "danger" ? "위험 — 신중하게!" : "주의사항"}</strong>
            <ul className="caution-banner-list">
              {item.cautions.map((c, i) => <li key={i}>{c}</li>)}
            </ul>
          </div>
        </div>
      )}

      {/* 3단 설명 */}
      <div className="explain-grid">
        <div className="explain-box">
          <span className="explain-label">📖 쉬운 설명</span>
          <p><TextWithTooltip text={item.easyExplanation} excludeId={item.id} /></p>
        </div>
        <div className="explain-box analogy-box">
          <span className="explain-label">💡 비유로 이해하기</span>
          <p><TextWithTooltip text={item.analogy} excludeId={item.id} /></p>
        </div>
        <div className="explain-box">
          <span className="explain-label">⏰ 언제 써?</span>
          <p><TextWithTooltip text={item.whenToUse} excludeId={item.id} /></p>
        </div>
        {item.whenNotToUse && (
          <div className="explain-box when-not-box">
            <span className="explain-label">🚫 쓰면 안 될 때</span>
            <p><TextWithTooltip text={item.whenNotToUse} excludeId={item.id} /></p>
          </div>
        )}
      </div>

      {/* 예시 명령어 */}
      <div className="detail-section">
        <h2 className="section-title">💻 예시 명령어</h2>
        <CodeBlock lines={item.exampleCommands} />
      </div>

      {/* 터미널 출력 예시 */}
      {item.terminalExample && (
        <div className="detail-section">
          <h2 className="section-title">🖥 터미널 출력 예시</h2>
          <div className="terminal-example">
            <div className="terminal-cmd-row">
              <span className="terminal-prompt">$</span>
              <code className="terminal-cmd">{item.terminalExample.command}</code>
            </div>
            <pre className="terminal-output">{item.terminalExample.output}</pre>
            <div className="terminal-interpretation">
              <span className="terminal-interp-label">🔍 이게 뭔 뜻이야?</span>
              <p>{item.terminalExample.interpretation}</p>
            </div>
            {item.terminalExample.nextAction && (
              <div className="terminal-next">
                <span className="terminal-next-label">👉 다음 행동</span>
                <code>{item.terminalExample.nextAction}</code>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 헷갈리기 쉬운 것 */}
      {confusing.length > 0 && (
        <div className="detail-section">
          <h2 className="section-title">⚠️ 헷갈리기 쉬운 것</h2>
          <div className="related-list">
            {confusing.map((g) => (
              <button key={g.id} className="related-chip warn-chip" onClick={() => onNavigate(g.id)}>
                {g.title}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 관련 개념 */}
      {related.length > 0 && (
        <div className="detail-section">
          <h2 className="section-title">📘 관련 개념</h2>
          <div className="related-list">
            {related.map((g) => (
              <button key={g.id} className="related-chip git-chip" onClick={() => onNavigate(g.id)}>
                {g.title}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 다음에 많이 보는 것 */}
      {next.length > 0 && (
        <div className="detail-section next-section">
          <h2 className="section-title">➡️ 다음에 많이 보는 것</h2>
          <div className="next-cards">
            {next.map((g) => (
              <button key={g.id} className="next-card" onClick={() => onNavigate(g.id)}>
                <div className="next-card-top">
                  <span className="card-tag git-tag" style={{ fontSize: "0.65rem" }}>{g.category}</span>
                  <DangerBadge level={g.dangerLevel} />
                </div>
                <span className="next-card-title">{g.title}</span>
                <span className="next-card-summary">{g.summary}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
