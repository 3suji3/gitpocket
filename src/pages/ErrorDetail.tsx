import { errors } from "../data/errors";
import { gitItems } from "../data/gitItems";
import { CodeBlock } from "../components/CodeBlock";
import { TextWithTooltip } from "../components/TextWithTooltip";

interface ErrorDetailProps {
  id: string;
  onBack: () => void;
  onNavigateGit: (id: string) => void;
}

export function ErrorDetail({ id, onBack, onNavigateGit }: ErrorDetailProps) {
  const error = errors.find((e) => e.id === id);

  if (!error)
    return (
      <div className="detail-page">
        <button className="back-btn" onClick={onBack}>← 뒤로</button>
        <p>에러를 찾을 수 없어요.</p>
      </div>
    );

  const relatedGit = gitItems.filter((g) => error.relatedConcepts.includes(g.id));

  return (
    <div className="detail-page">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <button className="bc-item" onClick={onBack}>홈</button>
        <span className="bc-sep">›</span>
        <span className="bc-item bc-current">{error.category}</span>
        <span className="bc-sep">›</span>
        <span className="bc-item bc-current">{error.title}</span>
      </div>

      <div className="detail-header">
        <span className="card-tag error-tag">{error.category}</span>
      </div>
      <h1 className="detail-title">{error.title}</h1>

      {/* 에러 메시지 */}
      {error.message && (
        <div className="detail-section" style={{ marginTop: 16 }}>
          <h2 className="section-title">🖥 실제 에러 메시지</h2>
          <CodeBlock lines={error.message.split("\n")} />
        </div>
      )}

      {/* 자주 발생 상황 */}
      {error.commonSituations.length > 0 && (
        <div className="detail-section">
          <h2 className="section-title">📍 자주 발생하는 상황</h2>
          <ul className="situation-list">
            {error.commonSituations.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </div>
      )}

      {/* 원인 */}
      <div className="detail-section">
        <h2 className="section-title">📌 원인</h2>
        <p className="detail-desc"><TextWithTooltip text={error.cause} /></p>
      </div>

      {/* 비유 */}
      <div className="analogy-callout">
        <span className="analogy-icon">💡</span>
        <p><TextWithTooltip text={error.analogy} /></p>
      </div>

      {/* 해결 방법 */}
      <div className="detail-section">
        <h2 className="section-title">🛠 해결 방법</h2>
        <div className="solutions-list">
          {error.solutions.map((sol, i) => (
            <div key={i} className="solution-item">
              <div className="solution-situation">
                <span className="solution-num">{i + 1}</span>
                <span>{sol.situation}</span>
              </div>
              <CodeBlock lines={sol.steps} />
            </div>
          ))}
        </div>
      </div>

      {/* 주의사항 */}
      {error.cautions && error.cautions.length > 0 && (
        <div className="detail-section">
          <h2 className="section-title">⚠️ 주의할 점</h2>
          <ul className="caution-list">
            {error.cautions.map((c, i) => <li key={i}>{c}</li>)}
          </ul>
        </div>
      )}

      {/* 관련 개념 */}
      {relatedGit.length > 0 && (
        <div className="detail-section">
          <h2 className="section-title">📘 관련 개념 / 명령어</h2>
          <div className="related-list">
            {relatedGit.map((g) => (
              <button key={g.id} className="related-chip git-chip" onClick={() => onNavigateGit(g.id)}>
                {g.title}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 다음에 많이 보는 것 */}
      {relatedGit.length > 0 && (
        <div className="detail-section next-section">
          <h2 className="section-title">➡️ 같이 보면 좋은 것</h2>
          <div className="next-cards">
            {relatedGit.slice(0, 3).map((g) => (
              <button key={g.id} className="next-card" onClick={() => onNavigateGit(g.id)}>
                <div className="next-card-top">
                  <span className="card-tag git-tag" style={{ fontSize: "0.65rem" }}>{g.category}</span>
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
