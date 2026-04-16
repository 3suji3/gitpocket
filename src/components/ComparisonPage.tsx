import { useState } from "react";
import { comparisons } from "../data/comparisons";

interface ComparisonPageProps {
  onNavigate: (id: string) => void;
}

export function ComparisonPage({ onNavigate }: ComparisonPageProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="comparison-section">
      <h2 className="templates-heading">🔄 헷갈리는 짝꿍 비교</h2>
      <p className="templates-sub">비슷해 보이지만 다른 명령어들을 나란히 비교해봐</p>

      <div className="comparison-list">
        {comparisons.map((pair) => {
          const isOpen = openId === pair.id;
          return (
            <div key={pair.id} className={`comparison-card ${isOpen ? "comparison-open" : ""}`}>
              {/* 헤더 */}
              <button
                className="comparison-header"
                onClick={() => setOpenId(isOpen ? null : pair.id)}
              >
                <div className="comparison-titles">
                  <span className="cmp-title left-title">{pair.leftTitle}</span>
                  <span className="cmp-vs">vs</span>
                  <span className="cmp-title right-title">{pair.rightTitle}</span>
                </div>
                <p className="cmp-summary">{pair.summary}</p>
                <span className="template-arrow">{isOpen ? "▲" : "▼"}</span>
              </button>

              {/* 상세 비교 */}
              {isOpen && (
                <div className="comparison-body">
                  {/* 기억법 */}
                  <div className="memory-tip">
                    <span>💡 한 줄 기억법:</span>
                    <strong>{pair.memoryTip}</strong>
                  </div>

                  {/* 표 비교 */}
                  <div className="cmp-table">
                    <div className="cmp-table-head">
                      <span className="cmp-aspect-col"></span>
                      <span className="cmp-left-col">{pair.leftTitle}</span>
                      <span className="cmp-right-col">{pair.rightTitle}</span>
                    </div>
                    {pair.points.map((point, i) => (
                      <div key={i} className="cmp-row">
                        <span className="cmp-aspect">{point.aspect}</span>
                        <span className="cmp-left">{point.left}</span>
                        <span className="cmp-right">{point.right}</span>
                      </div>
                    ))}
                  </div>

                  {/* 언제 쓰냐 */}
                  <div className="cmp-when">
                    <div className="cmp-when-box left-when">
                      <span className="cmp-when-label">{pair.leftTitle} 쓸 때</span>
                      <p>{pair.whenLeft}</p>
                    </div>
                    <div className="cmp-when-box right-when">
                      <span className="cmp-when-label">{pair.rightTitle} 쓸 때</span>
                      <p>{pair.whenRight}</p>
                    </div>
                  </div>

                  {/* 상세 보기 링크 */}
                  <div className="cmp-links">
                    <button className="cmp-link-btn" onClick={() => onNavigate(pair.leftId)}>
                      {pair.leftTitle} 자세히 보기 →
                    </button>
                    <button className="cmp-link-btn" onClick={() => onNavigate(pair.rightId)}>
                      {pair.rightTitle} 자세히 보기 →
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
