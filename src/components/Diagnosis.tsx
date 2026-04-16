import { useState, useEffect } from "react";
import { diagnosisOptions, DiagnosisOption } from "../data/diagnosis";
import { errors } from "../data/errors";
import { gitItems } from "../data/gitItems";
import { templates } from "../data/templates";
import { ErrorCard } from "./ErrorCard";
import { GitCard } from "./GitCard";

interface DiagnosisProps {
  onSelectError: (id: string) => void;
  onSelectGit: (id: string) => void;
  onClose: () => void;
}

export function Diagnosis({ onSelectError, onSelectGit, onClose }: DiagnosisProps) {
  const [selected, setSelected] = useState<DiagnosisOption | null>(null);

  // 모달 열리면 body 스크롤 잠금
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // 오버레이 클릭 시 닫기
  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  const handleSelect = (opt: DiagnosisOption) => {
    setSelected(opt);
    setTimeout(() => {
      document.getElementById("diag-result")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  const relatedErrors = selected
    ? errors.filter((e) => selected.errorIds.includes(e.id))
    : [];
  const relatedGit = selected
    ? gitItems.filter((g) => selected.gitIds.includes(g.id))
    : [];
  const recommendedTemplate = selected?.templateId
    ? templates.find((t) => t.id === selected.templateId)
    : null;

  return (
    <div className="diag-overlay" onClick={handleOverlayClick}>
      <div className="diag-panel">
        {/* 헤더 — 고정 */}
        <div className="diag-panel-header">
          <div>
            <h2 className="diag-title">🧭 지금 어떤 상태인가요?</h2>
            <p className="diag-sub">상황을 선택하면 관련 해결법을 바로 모아드려요</p>
          </div>
          <button className="diag-close" onClick={onClose}>✕</button>
        </div>

        {/* 스크롤 영역 */}
        <div className="diag-scroll-body">
          {/* 선택지 2×4 그리드 */}
          <div className="diag-options">
            {diagnosisOptions.map((opt) => (
              <button
                key={opt.id}
                className={`diag-option ${selected?.id === opt.id ? "diag-option-active" : ""}`}
                onClick={() => handleSelect(opt)}
              >
                <span className="diag-emoji">{opt.emoji}</span>
                <div className="diag-option-text">
                  <span className="diag-option-label">{opt.label}</span>
                  <span className="diag-option-desc">{opt.description}</span>
                </div>
                {selected?.id === opt.id && <span className="diag-check">✓</span>}
              </button>
            ))}
          </div>

          {/* 결과 */}
          {selected && (
            <div id="diag-result" className="diag-result">
              <div className="diag-result-header">
                <span className="diag-result-emoji">{selected.emoji}</span>
                <h3 className="diag-result-title">{selected.nextMessage}</h3>
              </div>

              {/* 추천 템플릿 */}
              {recommendedTemplate && (
                <div className="diag-template">
                  <span className="diag-section-label">⚡ 추천 명령어 흐름</span>
                  <span className="template-mini-title">
                    {recommendedTemplate.emoji} {recommendedTemplate.title}
                  </span>
                  <div className="template-mini-steps">
                    {recommendedTemplate.steps
                      .filter((s) => !s.command.startsWith("#"))
                      .map((s, i) => (
                        <code key={i} className="template-mini-cmd">{s.command}</code>
                      ))}
                  </div>
                </div>
              )}

              {/* 관련 에러 */}
              {relatedErrors.length > 0 && (
                <div className="diag-section">
                  <span className="diag-section-label">❗ 관련 에러 해결법</span>
                  <div className="diag-cards">
                    {relatedErrors.map((e) => (
                      <ErrorCard
                        key={e.id}
                        error={e}
                        onClick={() => { onSelectError(e.id); onClose(); }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* 관련 Git */}
              {relatedGit.length > 0 && (
                <div className="diag-section">
                  <span className="diag-section-label">📘 관련 명령어 / 개념</span>
                  <div className="diag-cards">
                    {relatedGit.map((g) => (
                      <GitCard
                        key={g.id}
                        item={g}
                        onClick={() => { onSelectGit(g.id); onClose(); }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
