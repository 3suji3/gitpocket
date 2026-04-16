import { useState } from "react";
import { templates } from "../data/templates";
import { CodeBlock } from "./CodeBlock";

export function Templates() {
  const [openId, setOpenId] = useState<string | null>(null);

  const allTags = Array.from(new Set(templates.flatMap((t) => t.tags)));
  const [activeTag, setActiveTag] = useState<string>("전체");

  const filtered = templates.filter(
    (t) => activeTag === "전체" || t.tags.includes(activeTag)
  );

  return (
    <div className="templates-section">
      <h2 className="templates-heading">⚡ 명령어 조합 템플릿</h2>
      <p className="templates-sub">자주 쓰는 Git 작업 흐름을 한 번에 복사해가세요</p>

      {/* 태그 필터 */}
      <div className="category-scroll" style={{ marginBottom: 20 }}>
        {["전체", ...allTags].map((tag) => (
          <button
            key={tag}
            className={`category-chip ${activeTag === tag ? "category-active git-active" : ""}`}
            onClick={() => setActiveTag(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="template-list">
        {filtered.map((tpl) => {
          const isOpen = openId === tpl.id;
          return (
            <div key={tpl.id} className={`template-card ${isOpen ? "template-open" : ""}`}>
              <button
                className="template-header"
                onClick={() => setOpenId(isOpen ? null : tpl.id)}
              >
                <span className="template-emoji">{tpl.emoji}</span>
                <div className="template-info">
                  <span className="template-title">{tpl.title}</span>
                  <span className="template-desc">{tpl.description}</span>
                </div>
                <span className="template-tags">
                  {tpl.tags.map((tag) => (
                    <span key={tag} className="tpl-tag">{tag}</span>
                  ))}
                </span>
                <span className="template-arrow">{isOpen ? "▲" : "▼"}</span>
              </button>

              {isOpen && (
                <div className="template-body">
                  {/* 미리보기 흐름 */}
                  <div className="template-flow">
                    {tpl.steps.filter(s => !s.command.startsWith("#")).map((step, i, arr) => (
                      <div key={i} className="flow-step">
                        <code className="flow-cmd">{step.command}</code>
                        {step.explanation && (
                          <span className="flow-explain">← {step.explanation}</span>
                        )}
                        {i < arr.length - 1 && <span className="flow-arrow">↓</span>}
                      </div>
                    ))}
                  </div>

                  {/* 복사용 코드 블록 */}
                  <CodeBlock
                    lines={tpl.steps.map(s =>
                      s.command.startsWith("#") ? s.command : s.command
                    )}
                    label="전체 복사"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
